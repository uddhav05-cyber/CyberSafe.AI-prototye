import { Link } from "react-router-dom";
import { Settings, Users, Activity, Shield, Database, Bell, ArrowLeft, TrendingUp, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const Admin = () => {
  const systemStats = {
    totalUsers: 1247,
    activeThreats: 18,
    blockedToday: 156,
    systemHealth: 98,
  };

  const recentUsers = [
    { id: 1, name: "Uddhav Bhople", email: "uddhav@university.edu", type: "Student", status: "active", score: 85 },
    { id: 2, name: "Mayur Patil", email: "mayur@enterprise.com", type: "Enterprise", status: "active", score: 92 },
    { id: 3, name: "Om Patil", email: "om@university.edu", type: "Student", status: "inactive", score: 67 },
    { id: 4, name: "vitthal Gadekar", email: "vitthal@enterprise.com", type: "Enterprise", status: "active", score: 78 },
  ];

  const systemSettings = [
    { id: 1, name: "Real-time Threat Detection", description: "Monitor network traffic for suspicious activity", enabled: true },
    { id: 2, name: "Email Notifications", description: "Send alerts for critical threats", enabled: true },
    { id: 3, name: "Auto-Block Suspicious IPs", description: "Automatically block detected malicious sources", enabled: true },
    { id: 4, name: "Weekly Security Reports", description: "Generate and send weekly summary reports", enabled: false },
  ];

  const threatLogs = [
    { id: 1, type: "Phishing", target: "uddhav@university.edu", severity: "high", time: "10 mins ago", action: "Blocked" },
    { id: 2, type: "Malware", target: "192.168.1.45", severity: "critical", time: "25 mins ago", action: "Quarantined" },
    { id: 3, type: "Brute Force", target: "admin@system", severity: "high", time: "1 hour ago", action: "Blocked" },
    { id: 4, type: "SQL Injection", target: "api/endpoint", severity: "critical", time: "2 hours ago", action: "Blocked" },
  ];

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
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Admin Panel</h1>
                <p className="text-sm text-muted-foreground">System management and monitoring</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-700">
              System Online
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* System Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-2 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">{systemStats.totalUsers}</div>
                  <div className="text-sm text-muted-foreground">Total Users</div>
                </div>
                <Users className="w-8 h-8 text-primary opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-destructive/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-destructive">{systemStats.activeThreats}</div>
                  <div className="text-sm text-muted-foreground">Active Threats</div>
                </div>
                <AlertTriangle className="w-8 h-8 text-destructive opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-600">{systemStats.blockedToday}</div>
                  <div className="text-sm text-muted-foreground">Blocked Today</div>
                </div>
                <Shield className="w-8 h-8 text-green-600 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-accent/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-accent">{systemStats.systemHealth}%</div>
                  <div className="text-sm text-muted-foreground">System Health</div>
                </div>
                <Activity className="w-8 h-8 text-accent opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Users */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                User Management
              </CardTitle>
              <CardDescription>Recently registered users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                    <div className="flex-1">
                      <div className="font-semibold">{user.name}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{user.type}</Badge>
                        <span className="text-xs text-muted-foreground">Score: {user.score}%</span>
                      </div>
                    </div>
                    <Badge className={user.status === "active" ? "bg-green-500/20 text-green-700" : "bg-muted"}>
                      {user.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Users
              </Button>
            </CardContent>
          </Card>

          {/* System Settings */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                System Configuration
              </CardTitle>
              <CardDescription>Manage system-wide settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemSettings.map((setting) => (
                  <div key={setting.id} className="flex items-start justify-between p-3 rounded-lg bg-muted/50 border">
                    <div className="flex-1 mr-4">
                      <Label htmlFor={`setting-${setting.id}`} className="font-semibold cursor-pointer">
                        {setting.name}
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        {setting.description}
                      </p>
                    </div>
                    <Switch id={`setting-${setting.id}`} checked={setting.enabled} />
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-cyber-gradient hover:opacity-90">
                Save Configuration
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Threat Logs */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              System Threat Logs
            </CardTitle>
            <CardDescription>Real-time security event monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Threat Type</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {threatLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">{log.type}</TableCell>
                      <TableCell className="font-mono text-xs">{log.target}</TableCell>
                      <TableCell>
                        <Badge className={
                          log.severity === "critical" 
                            ? "bg-destructive/20 text-destructive" 
                            : "bg-orange-500/20 text-orange-700"
                        }>
                          {log.severity}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{log.time}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-500/20 text-green-700">
                          {log.action}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex gap-4 mt-4">
              <Button variant="outline" className="flex-1">
                Export Logs
              </Button>
              <Button variant="outline" className="flex-1">
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="pt-6 text-center">
              <Bell className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Send Alert</h3>
              <p className="text-sm text-muted-foreground">Broadcast security alert to all users</p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-accent/50 transition-colors cursor-pointer">
            <CardContent className="pt-6 text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-accent" />
              <h3 className="font-semibold mb-2">View Analytics</h3>
              <p className="text-sm text-muted-foreground">System performance metrics and trends</p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="pt-6 text-center">
              <Database className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Database Backup</h3>
              <p className="text-sm text-muted-foreground">Create system backup snapshot</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
