import { Link } from "react-router-dom";
import { Shield, Brain, Activity, Lock, Users, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroCyber from "@/assets/hero-cyber.jpg";
import threatIcon from "@/assets/threat-icon.jpg";
import trainingIcon from "@/assets/training-icon.jpg";
import monitorIcon from "@/assets/monitor-icon.jpg";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroCyber})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.3)',
          }}
        />
        
        <div className="container relative z-10 text-center px-4 animate-slide-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Defense</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-cyber-gradient">
            CyberSafe AI
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Advanced Cybersecurity Awareness and Defense Framework for Students and Small Enterprises
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/login">
              <Button size="lg" className="bg-cyber-gradient hover:opacity-90 text-lg px-8">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-card">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Comprehensive Protection</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Combining AI-driven threat detection with personalized awareness training
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 animate-slide-in">
              <div className="mb-6">
                <img src={threatIcon} alt="AI Threat Detection" className="w-20 h-20 rounded-lg" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Threat Detection</h3>
              <p className="text-muted-foreground mb-6">
                Real-time analysis of network traffic and user behavior to detect anomalies, phishing attempts, and malware signatures using advanced machine learning.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Shield className="w-5 h-5" />
                <span>92% Detection Accuracy</span>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-accent/50 animate-slide-in" style={{ animationDelay: '0.1s' }}>
              <div className="mb-6">
                <img src={trainingIcon} alt="Awareness Training" className="w-20 h-20 rounded-lg" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Adaptive Training</h3>
              <p className="text-muted-foreground mb-6">
                Personalized cybersecurity awareness modules that adapt to your security habits, fostering an evolving culture of digital resilience.
              </p>
              <div className="flex items-center gap-2 text-accent font-semibold">
                <Brain className="w-5 h-5" />
                <span>35% Improvement Rate</span>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <div className="mb-6">
                <img src={monitorIcon} alt="Real-time Monitoring" className="w-20 h-20 rounded-lg" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Real-time Monitoring</h3>
              <p className="text-muted-foreground mb-6">
                Continuous system surveillance with instant alerts and comprehensive analytics dashboard for complete visibility of your security posture.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Activity className="w-5 h-5" />
                <span>&lt;3s Response Time</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 bg-cyber-gradient">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <Lock className="w-12 h-12 mx-auto mb-4 animate-pulse-glow" />
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-lg opacity-90">Threats Blocked</div>
            </div>
            <div className="text-white">
              <Users className="w-12 h-12 mx-auto mb-4 animate-pulse-glow" />
              <div className="text-4xl font-bold mb-2">5K+</div>
              <div className="text-lg opacity-90">Active Users</div>
            </div>
            <div className="text-white">
              <Award className="w-12 h-12 mx-auto mb-4 animate-pulse-glow" />
              <div className="text-4xl font-bold mb-2">92%</div>
              <div className="text-lg opacity-90">Detection Rate</div>
            </div>
            <div className="text-white">
              <Brain className="w-12 h-12 mx-auto mb-4 animate-pulse-glow" />
              <div className="text-4xl font-bold mb-2">35%</div>
              <div className="text-lg opacity-90">Awareness Growth</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-card">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Secure Your Digital Future?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students and enterprises protecting their digital assets with AI-powered cybersecurity.
          </p>
          <Link to="/register">
            <Button size="lg" className="bg-cyber-gradient hover:opacity-90 text-lg px-8">
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 CyberShield AI. All rights reserved.</p>
          <p className="mt-2 text-sm">AI-Enhanced Cybersecurity Awareness and Defense Framework</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
