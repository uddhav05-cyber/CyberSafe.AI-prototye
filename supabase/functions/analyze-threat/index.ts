import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { input, type } = await req.json();
    
    if (!input || !type) {
      return new Response(
        JSON.stringify({ error: 'Input and type are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    // System prompts for different threat types
    const systemPrompts = {
      url: `You are a cybersecurity expert analyzing URLs for potential threats. 
      Analyze the given URL and identify:
      - Phishing attempts
      - Malware distribution sites
      - Suspicious domains
      - Social engineering attacks
      
      Respond with a JSON object containing:
      {
        "isThreat": boolean,
        "threatType": "phishing" | "malware" | "suspicious" | "social_engineering" | "safe",
        "severity": "low" | "medium" | "high" | "critical",
        "description": "Brief description of the threat",
        "details": "Detailed explanation of why this is or isn't a threat"
      }`,
      
      network: `You are a cybersecurity expert analyzing network traffic patterns.
      Analyze the given network data and identify:
      - Unusual traffic patterns
      - DDoS attacks
      - Port scanning
      - Data exfiltration attempts
      
      Respond with a JSON object containing:
      {
        "isThreat": boolean,
        "threatType": "ddos" | "port_scan" | "data_exfiltration" | "unusual_traffic" | "safe",
        "severity": "low" | "medium" | "high" | "critical",
        "description": "Brief description of the threat",
        "details": "Detailed explanation of the threat pattern"
      }`,
      
      email: `You are a cybersecurity expert analyzing emails for threats.
      Analyze the given email content and identify:
      - Phishing attempts
      - Spear phishing
      - Business email compromise
      - Malicious attachments or links
      
      Respond with a JSON object containing:
      {
        "isThreat": boolean,
        "threatType": "phishing" | "spear_phishing" | "bec" | "malicious_content" | "safe",
        "severity": "low" | "medium" | "high" | "critical",
        "description": "Brief description of the threat",
        "details": "Detailed explanation of suspicious elements"
      }`
    };

    const systemPrompt = systemPrompts[type as keyof typeof systemPrompts] || systemPrompts.url;

    // Call Lovable AI for threat analysis
    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze this ${type}: ${input}` }
        ],
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('AI Gateway error:', aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (aiResponse.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required. Please add credits to your workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const analysisText = aiData.choices?.[0]?.message?.content;

    if (!analysisText) {
      throw new Error('No response from AI');
    }

    // Parse the JSON response from AI
    let analysis;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = analysisText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : analysisText;
      analysis = JSON.parse(jsonText);
    } catch (e) {
      console.error('Failed to parse AI response:', analysisText);
      // Fallback response
      analysis = {
        isThreat: false,
        threatType: 'safe',
        severity: 'low',
        description: 'Analysis completed',
        details: analysisText
      };
    }

    // If it's a threat, store it in the database
    if (analysis.isThreat) {
      const authHeader = req.headers.get('Authorization');
      if (authHeader) {
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
        const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
        const supabase = createClient(supabaseUrl, supabaseKey);

        // Extract JWT token
        const token = authHeader.replace('Bearer ', '');
        
        // Get user from token
        const { data: { user }, error: userError } = await supabase.auth.getUser(token);
        
        if (user && !userError) {
          // Store threat log
          const { error: insertError } = await supabase
            .from('threat_logs')
            .insert({
              user_id: user.id,
              threat_type: analysis.threatType,
              severity: analysis.severity,
              description: analysis.description,
              details: {
                input,
                type,
                fullAnalysis: analysis.details
              }
            });

          if (insertError) {
            console.error('Error storing threat log:', insertError);
          }
        }
      }
    }

    return new Response(
      JSON.stringify(analysis),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in analyze-threat function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
