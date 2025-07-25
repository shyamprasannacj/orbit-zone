import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  ArrowLeft,
  Play,
  CheckCircle,
  AlertCircle,
  Network,
  Settings,
  Database,
  Users,
  Clock,
  Wifi,
  RefreshCw,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";

interface ServerStatus {
  id: number;
  name: string;
  ip: string;
  fqdn: string;
  status: "idle" | "updating" | "exe-running" | "completed";
  agentsUpdated: number;
  totalAgents: number;
  progress: number;
}

export default function ServerMigration() {
  const [selectedServers, setSelectedServers] = useState(1);
  const [showMigrationInputs, setShowMigrationInputs] = useState(false);
  const [migrationStarted, setMigrationStarted] = useState(false);
  const [servers, setServers] = useState<ServerStatus[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);

  // Initialize servers when count changes
  useEffect(() => {
    const newServers: ServerStatus[] = [];
    for (let i = 1; i <= selectedServers; i++) {
      newServers.push({
        id: i,
        name: `Server ${i}`,
        ip: "",
        fqdn: "",
        status: "idle",
        agentsUpdated: 0,
        totalAgents: 100,
        progress: 0,
      });
    }
    setServers(newServers);
    setShowMigrationInputs(false);
    setMigrationStarted(false);
  }, [selectedServers]);

  const updateServerField = (
    id: number,
    field: "ip" | "fqdn",
    value: string,
  ) => {
    setServers((prev) =>
      prev.map((server) =>
        server.id === id ? { ...server, [field]: value } : server,
      ),
    );
  };

  const startMigration = () => {
    setMigrationStarted(true);
    setShowMigrationInputs(false);

    // Start migration for all servers simultaneously
    servers.forEach((server, index) => {
      setTimeout(() => {
        startServerMigration(server.id);
      }, index * 500); // Stagger start times by 500ms
    });
  };

  const startServerMigration = (serverId: number) => {
    // Update server status to updating
    setServers((prev) =>
      prev.map((server) =>
        server.id === serverId ? { ...server, status: "updating" } : server,
      ),
    );

    // Simulate agent update progress
    const interval = setInterval(() => {
      setServers((prev) =>
        prev.map((server) => {
          if (server.id === serverId && server.status === "updating") {
            const newAgentsUpdated = Math.min(
              server.agentsUpdated + Math.floor(Math.random() * 15) + 5,
              server.totalAgents,
            );
            const newProgress = (newAgentsUpdated / server.totalAgents) * 100;

            if (newAgentsUpdated >= server.totalAgents) {
              clearInterval(interval);
              // After 1 second, start EXE phase
              setTimeout(() => {
                setServers((prev2) =>
                  prev2.map((s) =>
                    s.id === serverId ? { ...s, status: "exe-running" } : s,
                  ),
                );

                // Complete EXE phase after 10 seconds
                setTimeout(() => {
                  setServers((prev3) =>
                    prev3.map((s) =>
                      s.id === serverId ? { ...s, status: "completed" } : s,
                    ),
                  );
                }, 10000);
              }, 1000);
            }

            return {
              ...server,
              agentsUpdated: newAgentsUpdated,
              progress: newProgress,
            };
          }
          return server;
        }),
      );
    }, 1000);

    // Update overall progress based on all servers
    const progressInterval = setInterval(() => {
      setServers((current) => {
        const totalAgents = current.reduce((sum, s) => sum + s.totalAgents, 0);
        const totalUpdated = current.reduce(
          (sum, s) => sum + s.agentsUpdated,
          0,
        );
        const newOverallProgress =
          totalAgents > 0 ? (totalUpdated / totalAgents) * 100 : 0;
        setOverallProgress(newOverallProgress);

        // Clear interval when all servers are completed
        if (current.every((s) => s.status === "completed")) {
          clearInterval(progressInterval);
        }

        return current;
      });
    }, 500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "idle":
        return "bg-gray-100 text-gray-600";
      case "updating":
        return "bg-blue-100 text-blue-600";
      case "exe-running":
        return "bg-orange-100 text-orange-600";
      case "completed":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusText = (server: ServerStatus) => {
    switch (server.status) {
      case "idle":
        return "Ready to migrate";
      case "updating":
        return "Updating new server IP to agents";
      case "exe-running":
        return "EXE run successful. Server switched.";
      case "completed":
        return "Migration completed";
      default:
        return "Unknown status";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    Server Migration
                  </h1>
                  <p className="text-sm text-gray-600">
                    Update agents with new server configuration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Side - Overview Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  Migration Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Server Count Selector */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    Number of Servers
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 2, 3, 4].map((count) => (
                      <Button
                        key={count}
                        variant={
                          selectedServers === count ? "default" : "outline"
                        }
                        size="sm"
                        onClick={() => setSelectedServers(count)}
                        disabled={migrationStarted}
                        className="w-full"
                      >
                        {count}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Server Status List */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Server Status</Label>
                  {servers.map((server) => (
                    <div
                      key={server.id}
                      className="p-3 border rounded-lg bg-white"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          {server.name}
                        </span>
                        <Badge
                          variant="outline"
                          className={getStatusColor(server.status)}
                        >
                          {server.status === "idle" && "Ready"}
                          {server.status === "updating" && "Updating"}
                          {server.status === "exe-running" && "EXE Running"}
                          {server.status === "completed" && "Complete"}
                        </Badge>
                      </div>
                      {server.ip && (
                        <p className="text-xs text-gray-600 mb-1">
                          IP: {server.ip}
                        </p>
                      )}
                      <p className="text-xs text-gray-500">
                        {getStatusText(server)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Migration Button */}
                {!migrationStarted && (
                  <Button
                    onClick={() => setShowMigrationInputs(true)}
                    className="w-full"
                    disabled={servers.some((s) => !s.ip || !s.fqdn)}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Migration
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Migration Workflow */}
          <div className="lg:col-span-3">
            {!showMigrationInputs && !migrationStarted && (
              <Card>
                <CardHeader>
                  <CardTitle>Server Configuration</CardTitle>
                  <p className="text-sm text-gray-600">
                    Enter the new IP and FQDN for each server you want to
                    migrate.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {servers.map((server) => (
                      <div
                        key={server.id}
                        className="space-y-4 p-4 border rounded-lg"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Monitor className="w-5 h-5 text-blue-600" />
                          </div>
                          <h3 className="font-semibold">{server.name}</h3>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <Label htmlFor={`ip-${server.id}`}>
                              New IP Address
                            </Label>
                            <Input
                              id={`ip-${server.id}`}
                              placeholder="e.g., 192.168.1.100"
                              value={server.ip}
                              onChange={(e) =>
                                updateServerField(
                                  server.id,
                                  "ip",
                                  e.target.value,
                                )
                              }
                            />
                          </div>
                          <div>
                            <Label htmlFor={`fqdn-${server.id}`}>
                              New FQDN
                            </Label>
                            <Input
                              id={`fqdn-${server.id}`}
                              placeholder="e.g., server1.company.com"
                              value={server.fqdn}
                              onChange={(e) =>
                                updateServerField(
                                  server.id,
                                  "fqdn",
                                  e.target.value,
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Migration Input Dialog */}
            {showMigrationInputs && (
              <Card>
                <CardHeader>
                  <CardTitle>Confirm Migration Details</CardTitle>
                  <p className="text-sm text-gray-600">
                    Review the server details before starting migration.
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {servers.map((server) => (
                      <div
                        key={server.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{server.name}</h4>
                          <p className="text-sm text-gray-600">
                            IP: {server.ip}
                          </p>
                          <p className="text-sm text-gray-600">
                            FQDN: {server.fqdn}
                          </p>
                        </div>
                        <Badge variant="outline">Ready</Badge>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setShowMigrationInputs(false)}
                    >
                      Back to Edit
                    </Button>
                    <Button onClick={startMigration} className="flex-1">
                      <Play className="w-4 h-4 mr-2" />
                      Confirm & Start Migration
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Migration Progress */}
            {migrationStarted && (
              <div className="space-y-6">
                {/* Overall Progress Bar */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <RefreshCw className="w-5 h-5 text-blue-600" />
                      Overall Migration Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Migration Progress</span>
                        <span>{Math.round(overallProgress)}%</span>
                      </div>
                      <Progress value={overallProgress} className="h-4" />
                      <p className="text-xs text-gray-500">
                        Updating agents across all selected servers...
                      </p>

                      {/* Agent Update Details */}
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-medium mb-3">
                          Agent Updates
                        </h4>
                        <div className="text-sm">
                          <span className="font-medium">
                            {servers.reduce(
                              (sum, s) => sum + s.agentsUpdated,
                              0,
                            )}{" "}
                            of{" "}
                            {servers.reduce((sum, s) => sum + s.totalAgents, 0)}{" "}
                            agents updated
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {servers.map((server) => (
                  <Card key={server.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Monitor className="w-5 h-5 text-blue-600" />
                          </div>
                          {server.name} Migration
                        </CardTitle>
                        <Badge className={getStatusColor(server.status)}>
                          {server.status === "idle" && "Ready"}
                          {server.status === "updating" && "Updating Agents"}
                          {server.status === "exe-running" && "Running EXE"}
                          {server.status === "completed" && "Completed"}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>
                          IP: {server.ip} | FQDN: {server.fqdn}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {server.status === "updating" && (
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                            <span className="text-sm font-medium">
                              Updating new server IP to agents
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            Agents are being updated with new server
                            configuration...
                          </p>
                        </div>
                      )}

                      {server.status === "exe-running" && (
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Settings className="w-4 h-4 text-orange-600" />
                            <span className="text-sm font-medium">
                              All agents updated
                            </span>
                          </div>
                          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                            <p className="text-sm text-orange-800 font-medium mb-2">
                              Run EXE on this server
                            </p>
                            <p className="text-xs text-orange-700">
                              Please execute the server switch command on{" "}
                              {server.name}
                            </p>
                          </div>
                        </div>
                      )}

                      {server.status === "completed" && (
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-green-800">
                              EXE run successful. Server switched.
                            </span>
                          </div>
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-sm text-green-800">
                              Migration completed successfully for {server.name}
                            </p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
