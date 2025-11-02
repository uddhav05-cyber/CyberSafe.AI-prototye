import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Shield, AlertTriangle, Search, Filter, ArrowLeft, Loader2, Send, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

const Threats = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [threats, setThreats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisInput, setAnalysisInput] = useState("");
  const [analysisType, setAnalysisType] = useState("url");

  useEffect(() => {
    if (user) {
      fetchThreats();
    }
  }, [user]);

  const fetchThreats = async () => {
    try {
      const { data, error } = await supabase
        .from('threat_logs')
        .select('*')
        .eq('user_id', user?.id)
        .order('detected_at', { ascending: false });

      if (error) throw error;

      setThreats(data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching threats:', error);
      toast.error('Failed to load threats');
      setLoading(false);
    }
  };

  const analyzeThreat = async () => {
    if (!analysisInput.trim()) {
      toast.error('Please enter something to analyze');
      return;
    }

    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-threat', {
        body: {
          input: analysisInput,
          type: analysisType
        }
      });

      if (error) throw error;

      if (data.isThreat) {
        toast.error(`Threat Detected: ${data.description}`);
      } else {
        toast.success('No threat detected - looks safe!');
      }

      // Refresh threats list
      await fetchThreats();
      setAnalysisInput('');
    } catch (error: any) {
      console.error('Error analyzing threat:', error);
      toast.error(error.message || 'Failed to analyze threat');
    } finally {
      setAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-destructive/20 text-destructive border-destructive/30";
      case "high":
        return "bg-orange-500/20 text-orange-700 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const filteredThreats = threats.filter((threat) => {
    const matchesSearch = (threat.threat_type?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (threat.description?.toLowerCase() || '').includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === "all" || threat.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const severityCounts = {
    critical: threats.filter(t => t.severity === 'critical').length,
    high: threats.filter(t => t.severity === 'high').length,
    medium: threats.filter(t => t.severity === 'medium').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-10 h-10 rounded-full bg-alert-gradient flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Threat Detection</h1>
                <p className="text-sm text-muted-foreground">Real-time security monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid sm:grid-cols-4 gap-4 mb-8">
          <Card className="border-2 border-destructive/20">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-destructive">{severityCounts.critical}</div>
              <div className="text-sm text-muted-foreground">Critical Threats</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-orange-500/20">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">{severityCounts.high}</div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-yellow-500/20">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">{severityCounts.medium}</div>
              <div className="text-sm text-muted-foreground">Medium Risk</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-green-500/20">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">{threats.length}</div>
              <div className="text-sm text-muted-foreground">Total Blocked</div>
            </CardContent>
          </Card>
        </div>

        {/* AI Threat Analyzer */}
        <Card className="mb-6 border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              AI Threat Analyzer
            </CardTitle>
            <CardDescription>Analyze URLs, emails, or network data for potential threats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Select value={analysisType} onValueChange={setAnalysisType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select analysis type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="url">URL Analysis</SelectItem>
                  <SelectItem value="email">Email Analysis</SelectItem>
                  <SelectItem value="network">Network Traffic</SelectItem>
                </SelectContent>
              </Select>
              <Textarea
                placeholder={`Enter ${analysisType} to analyze...`}
                value={analysisInput}
                onChange={(e) => setAnalysisInput(e.target.value)}
                rows={3}
              />
              <Button 
                onClick={analyzeThreat} 
                disabled={analyzing}
                className="w-full bg-cyber-gradient hover:opacity-90"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Analyze with AI
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search threats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Threats List */}
        <div className="space-y-4">
          {filteredThreats.length === 0 ? (
            <Card className="border-2">
              <CardContent className="pt-6 text-center">
                <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-semibold mb-2">No threats detected</p>
                <p className="text-sm text-muted-foreground">Your system is secure. Use the AI Analyzer above to check for potential threats.</p>
              </CardContent>
            </Card>
          ) : (
            filteredThreats.map((threat) => (
              <Card key={threat.id} className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary" />
                        {threat.threat_type}
                      </CardTitle>
                      <CardDescription>{threat.description}</CardDescription>
                    </div>
                    <Badge className={`${getSeverityColor(threat.severity)} border`}>
                      {threat.severity}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Detected: </span>
                        <span>{new Date(threat.detected_at).toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Status: </span>
                        <Badge className="bg-green-500/20 text-green-700">
                          {threat.status}
                        </Badge>
                      </div>
                    </div>
                    {threat.details && (
                      <div className="p-3 rounded-lg bg-muted/50 text-sm">
                        <span className="font-semibold">Details: </span>
                        {typeof threat.details === 'object' 
                          ? threat.details.fullAnalysis || JSON.stringify(threat.details)
                          : threat.details}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Threats;
