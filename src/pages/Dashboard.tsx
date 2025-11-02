import { Link } from "react-router-dom";
import { Shield, AlertTriangle, CheckCircle, Activity, Brain, Award, Bell, Settings, LogOut, Menu, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const Dashboard = () => {
  const { user, signOut, loading: authLoading } = useAuth();
  const [stats, setStats] = useState({
    threatsBlocked: 0,
    awarenessScore: 0,
    completedModules: 0,
    totalModules: 12,
  });
  const [recentThreats, setRecentThreats] = useState<any[]>([]);
  const [trainingModules, setTrainingModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      // Fetch threat logs
      const { data: threats } = await supabase
        .from('threat_logs')
        .select('*')
        .eq('user_id', user?.id)
        .order('detected_at', { ascending: false })
        .limit(3);

      // Fetch training progress
      const { data: progress } = await supabase
        .from('training_progress')
        .select('*')
        .eq('user_id', user?.id);

      // Fetch quiz attempts for awareness score
      const { data: quizzes } = await supabase
        .from('quiz_attempts')
        .select('score, total_questions')
        .eq('user_id', user?.id);

      // Calculate stats
      const completed = progress?.filter(p => p.completed).length || 0;
      const avgScore = quizzes?.length 
        ? Math.round((quizzes.reduce((acc, q) => acc + (q.score / q.total_questions) * 100, 0) / quizzes.length))
        : 0;

      setStats({
        threatsBlocked: threats?.length || 0,
        awarenessScore: avgScore,
        completedModules: completed,
        totalModules: 12,
      });

      // Format recent threats
      if (threats) {
        setRecentThreats(threats.map(t => ({
          id: t.id,
          type: t.threat_type,
          severity: t.severity,
          time: new Date(t.detected_at).toLocaleString(),
          status: t.status
        })));
      }

      // Set training modules (mix of real and sample data)
      setTrainingModules(progress || [
        { id: 1, module_name: "Phishing Awareness", progress: 0, completed: false },
        { id: 2, module_name: "Password Security", progress: 0, completed: false },
        { id: 3, module_name: "Social Engineering", progress: 0, completed: false },
        { id: 4, module_name: "Data Protection", progress: 0, completed: false },
      ]);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const NavLinks = () => (
    <>
      <Link to="/dashboard">
        <Button variant="ghost" className="w-full justify-start">
          <Activity className="w-4 h-4 mr-2" />
          Dashboard
        </Button>
      </Link>
      <Link to="/threats">
        <Button variant="ghost" className="w-full justify-start">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Threat Detection
        </Button>
      </Link>
      <Link to="/training">
        <Button variant="ghost" className="w-full justify-start">
          <Brain className="w-4 h-4 mr-2" />
          Training Modules
        </Button>
      </Link>
      <Link to="/quiz">
        <Button variant="ghost" className="w-full justify-start">
          <Award className="w-4 h-4 mr-2" />
          Quiz Center
        </Button>
      </Link>
      <Link to="/admin">
        <Button variant="ghost" className="w-full justify-start">
          <Settings className="w-4 h-4 mr-2" />
          Admin Panel
        </Button>
      </Link>
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-cyber-gradient flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">CyberSafe AI</h1>
                <p className="text-sm text-muted-foreground hidden sm:block">Security Dashboard</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={signOut}>
                <LogOut className="w-5 h-5" />
              </Button>
              
              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  <div className="flex flex-col gap-2 mt-8">
                    <NavLinks />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* Sidebar Navigation - Desktop */}
          <aside className="hidden md:block">
            <Card className="sticky top-8">
              <CardContent className="p-4 space-y-2">
                <NavLinks />
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-6">
            {/* Stats Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-2 border-primary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Threats Blocked
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.threatsBlocked}</div>
                  <div className="flex items-center gap-2 mt-2 text-sm text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span>All secured</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Awareness Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">{stats.awarenessScore}%</div>
                  <Progress value={stats.awarenessScore} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Training Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">
                    {stats.completedModules}/{stats.totalModules}
                  </div>
                  <Progress value={(stats.completedModules / stats.totalModules) * 100} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="border-2 border-green-500/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6" />
                    Protected
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Threats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  Recent Threats
                </CardTitle>
                <CardDescription>Latest security incidents detected and blocked</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentThreats.map((threat) => (
                    <div key={threat.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          threat.severity === 'critical' ? 'bg-destructive/20' :
                          threat.severity === 'high' ? 'bg-orange-500/20' : 'bg-yellow-500/20'
                        }`}>
                          <Shield className={`w-5 h-5 ${
                            threat.severity === 'critical' ? 'text-destructive' :
                            threat.severity === 'high' ? 'text-orange-500' : 'text-yellow-500'
                          }`} />
                        </div>
                        <div>
                          <div className="font-semibold">{threat.type}</div>
                          <div className="text-sm text-muted-foreground">{threat.time}</div>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-700 hover:bg-green-500/30">
                        {threat.status}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Link to="/threats">
                  <Button variant="outline" className="w-full mt-4">
                    View All Threats
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Training Modules */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-accent" />
                  Training Modules
                </CardTitle>
                <CardDescription>Continue your cybersecurity education</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trainingModules.slice(0, 4).map((module) => (
                    <div key={module.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{module.module_name}</div>
                        <Badge variant={module.completed ? 'default' : 'secondary'}>
                          {module.progress}%
                        </Badge>
                      </div>
                      <Progress value={module.progress} />
                    </div>
                  ))}
                </div>
                <Link to="/training">
                  <Button className="w-full mt-4 bg-cyber-gradient hover:opacity-90">
                    Continue Learning
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
