import { Link } from "react-router-dom";
import { Brain, Lock, Shield, Users, Database, Globe, ArrowLeft, CheckCircle, Clock, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const Training = () => {
  const modules = [
    {
      id: 1,
      title: "Phishing Awareness",
      description: "Learn to identify and avoid phishing attacks, fake emails, and suspicious links",
      icon: Shield,
      progress: 100,
      duration: "30 min",
      level: "Beginner",
      status: "completed",
      topics: ["Email Security", "Link Verification", "Social Engineering"]
    },
    {
      id: 2,
      title: "Password Security",
      description: "Best practices for creating strong passwords and managing credentials securely",
      icon: Lock,
      progress: 100,
      duration: "25 min",
      level: "Beginner",
      status: "completed",
      topics: ["Strong Passwords", "2FA", "Password Managers"]
    },
    {
      id: 3,
      title: "Social Engineering",
      description: "Understanding manipulation tactics used by attackers to gain unauthorized access",
      icon: Users,
      progress: 60,
      duration: "40 min",
      level: "Intermediate",
      status: "in-progress",
      topics: ["Pretexting", "Baiting", "Quid Pro Quo"]
    },
    {
      id: 4,
      title: "Data Protection",
      description: "Protecting sensitive information and understanding data privacy principles",
      icon: Database,
      progress: 0,
      duration: "35 min",
      level: "Intermediate",
      status: "locked",
      topics: ["Data Classification", "Encryption", "Privacy Laws"]
    },
    {
      id: 5,
      title: "Network Security",
      description: "Secure network practices, VPNs, and protecting your online connections",
      icon: Globe,
      progress: 0,
      duration: "45 min",
      level: "Advanced",
      status: "locked",
      topics: ["VPN Usage", "Firewalls", "Secure Protocols"]
    },
    {
      id: 6,
      title: "Advanced Threat Detection",
      description: "Identifying sophisticated attacks, zero-day exploits, and APTs",
      icon: Brain,
      progress: 0,
      duration: "50 min",
      level: "Advanced",
      status: "locked",
      topics: ["APTs", "Zero-day", "Incident Response"]
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-accent" />;
      default:
        return <LockKeyhole className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-500/20 text-green-700";
      case "Intermediate":
        return "bg-yellow-500/20 text-yellow-700";
      case "Advanced":
        return "bg-destructive/20 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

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
              <div className="w-10 h-10 rounded-full bg-cyber-gradient flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Training Modules</h1>
                <p className="text-sm text-muted-foreground">Cybersecurity awareness education</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Overview */}
        <Card className="mb-8 border-2 border-primary/20">
          <CardHeader>
            <CardTitle>Your Learning Journey</CardTitle>
            <CardDescription>Complete modules to enhance your cybersecurity awareness</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-2xl font-bold text-primary">43%</span>
              </div>
              <Progress value={43} className="h-3" />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">2</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">1</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-muted-foreground">3</div>
                  <div className="text-sm text-muted-foreground">Remaining</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Training Modules Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((module, index) => {
            const Icon = module.icon;
            const isLocked = module.status === "locked";
            
            return (
              <Card 
                key={module.id} 
                className={`border-2 transition-all duration-300 ${
                  isLocked 
                    ? "opacity-60" 
                    : "hover:shadow-xl hover:border-primary/50"
                } animate-slide-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      isLocked ? "bg-muted" : "bg-cyber-gradient"
                    }`}>
                      <Icon className={`w-6 h-6 ${isLocked ? "text-muted-foreground" : "text-white"}`} />
                    </div>
                    {getStatusIcon(module.status)}
                  </div>
                  <CardTitle className="flex items-center gap-2">
                    {module.title}
                  </CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Module Info */}
                    <div className="flex items-center gap-4 text-sm">
                      <Badge className={getLevelColor(module.level)}>
                        {module.level}
                      </Badge>
                      <span className="text-muted-foreground">{module.duration}</span>
                    </div>

                    {/* Topics */}
                    <div>
                      <div className="text-sm font-semibold mb-2">Topics Covered:</div>
                      <div className="flex flex-wrap gap-2">
                        {module.topics.map((topic) => (
                          <Badge key={topic} variant="outline" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Progress */}
                    {!isLocked && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold">{module.progress}%</span>
                        </div>
                        <Progress value={module.progress} />
                      </div>
                    )}

                    {/* Action Button */}
                    <Button 
                      className={`w-full ${
                        isLocked 
                          ? "" 
                          : module.status === "completed" 
                            ? "bg-success-gradient" 
                            : "bg-cyber-gradient"
                      } hover:opacity-90`}
                      disabled={isLocked}
                    >
                      {isLocked && <LockKeyhole className="w-4 h-4 mr-2" />}
                      {module.status === "completed" ? "Review Module" : 
                       module.status === "in-progress" ? "Continue Learning" : 
                       "Start Module"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Resources */}
        <Card className="mt-8 border-2 border-accent/20">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
            <CardDescription>Additional resources and support</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto py-4 flex-col">
                <Shield className="w-6 h-6 mb-2 text-primary" />
                <span className="font-semibold">Study Guides</span>
                <span className="text-xs text-muted-foreground">Downloadable PDFs</span>
              </Button>
              <Link to="/quiz" className="block">
                <Button variant="outline" className="w-full h-auto py-4 flex-col">
                  <Brain className="w-6 h-6 mb-2 text-accent" />
                  <span className="font-semibold">Practice Quiz</span>
                  <span className="text-xs text-muted-foreground">Test your knowledge</span>
                </Button>
              </Link>
              <Button variant="outline" className="h-auto py-4 flex-col">
                <Users className="w-6 h-6 mb-2 text-primary" />
                <span className="font-semibold">Community</span>
                <span className="text-xs text-muted-foreground">Ask questions</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Training;
