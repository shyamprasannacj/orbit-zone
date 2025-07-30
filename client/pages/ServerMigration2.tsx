import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Server,
  ArrowRight,
  Lock,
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
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

interface MigrationStep {
  id: string;
  oldIP: string;
  newIP: string;
  status: "pending" | "in-progress" | "completed" | "ready-to-switch";
  progress: number;
}

export default function ServerMigration2() {
  const [serverCount, setServerCount] = useState<number>(1);
  const [oldIPs, setOldIPs] = useState<string[]>([
    "192.168.1.100",
    "192.168.1.101",
  ]);
  const [newIPs, setNewIPs] = useState<string[]>(["1.1.1.1", "2.2.2.2"]);
  const [migrationSteps, setMigrationSteps] = useState<MigrationStep[]>([]);
  const [currentAgentIPs, setCurrentAgentIPs] = useState<string[]>([
    "192.168.1.100",
    "192.168.1.101",
  ]);
  const [migrationStarted, setMigrationStarted] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [activeStepForAuth, setActiveStepForAuth] = useState<string | null>(
    null,
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [currentNode, setCurrentNode] = useState<string>("192.168.1.100");
  const [standbyNode, setStandbyNode] = useState<string>("192.168.1.101");
  const [isSwitching, setIsSwitching] = useState(false);
  const [switchProgress, setSwitchProgress] = useState(0);
  const [showSwapping, setShowSwapping] = useState(false);
  const [exeExecutionStatus, setExeExecutionStatus] = useState<{
    [key: string]: "pending" | "setting-up" | "completed";
  }>({});

  // Auto-execute exe when migration step becomes ready-to-switch
  useEffect(() => {
    migrationSteps.forEach((step) => {
      if (step.status === "ready-to-switch" && !exeExecutionStatus[step.id]) {
        // Set as pending initially
        setExeExecutionStatus((prev) => ({ ...prev, [step.id]: "pending" }));

        // After 3 seconds, start setting up
        setTimeout(() => {
          setExeExecutionStatus((prev) => ({
            ...prev,
            [step.id]: "setting-up",
          }));
        }, 3000);

        // After 8 seconds total, show ready to switch
        setTimeout(() => {
          setExeExecutionStatus((prev) => ({
            ...prev,
            [step.id]: "completed",
          }));
        }, 8000);
      }
    });
  }, [migrationSteps, exeExecutionStatus]);

  // Handle server count change
  const handleServerCountChange = (count: string) => {
    const newCount = parseInt(count);
    setServerCount(newCount);
    // Keep dummy IPs for old servers
    const dummyOldIPs = ["192.168.1.100", "192.168.1.101"];
    setOldIPs(dummyOldIPs.slice(0, newCount));
    setNewIPs(Array(newCount).fill(""));
    setMigrationSteps([]);
    setCurrentAgentIPs(dummyOldIPs.slice(0, newCount));
    setMigrationStarted(false);
    // Reset nodes to initial state
    setCurrentNode("192.168.1.100");
    setStandbyNode("192.168.1.101");
  };

  // Handle IP input changes
  const handleOldIPChange = (index: number, value: string) => {
    const newOldIPs = [...oldIPs];
    newOldIPs[index] = value;
    setOldIPs(newOldIPs);
  };

  const handleNewIPChange = (index: number, value: string) => {
    const newNewIPs = [...newIPs];
    newNewIPs[index] = value;
    setNewIPs(newNewIPs);
  };

  // Start migration process
  const startMigration = () => {
    const steps: MigrationStep[] = [];
    for (let i = 0; i < serverCount; i++) {
      steps.push({
        id: `step-${i}`,
        oldIP: oldIPs[i],
        newIP: newIPs[i],
        status: "pending",
        progress: 0,
      });
    }

    setMigrationSteps(steps);
    setCurrentAgentIPs([...oldIPs]);
    setMigrationStarted(true);
    setExeExecutionStatus({});

    // Initialize nodes based on configured IPs
    setCurrentNode(oldIPs[0]);
    if (serverCount > 1) {
      setStandbyNode(oldIPs[1]);
    }

    // Start first migration automatically
    if (steps.length > 0) {
      startStepMigration(steps[0].id);
    }
  };

  // Start individual step migration
  const startStepMigration = (stepId: string) => {
    setMigrationSteps((prev) =>
      prev.map((step) =>
        step.id === stepId ? { ...step, status: "in-progress" as const } : step,
      ),
    );

    // Simulate migration progress
    const interval = setInterval(() => {
      setMigrationSteps((prev) => {
        const updatedSteps = prev.map((step) => {
          if (step.id === stepId && step.status === "in-progress") {
            const newProgress = Math.min(
              step.progress + Math.random() * 20 + 10,
              100,
            );
            const newStatus: MigrationStep["status"] =
              newProgress >= 100 ? "ready-to-switch" : "in-progress";
            return { ...step, progress: newProgress, status: newStatus };
          }
          return step;
        });

        // Check if current step is ready to switch
        const currentStep = updatedSteps.find((s) => s.id === stepId);
        if (currentStep?.status === "ready-to-switch") {
          clearInterval(interval);

          // Update current agent IPs immediately when migration completes
          const stepIndex = migrationSteps.findIndex((s) => s.id === stepId);
          if (stepIndex !== -1) {
            setCurrentAgentIPs((prevIPs) => {
              const updatedIPs = [...prevIPs];
              updatedIPs[stepIndex] = newIPs[stepIndex];
              return updatedIPs;
            });
          }
        }

        return updatedSteps;
      });
    }, 1000);
  };

  // Handle switch server
  const handleSwitchServer = (stepId: string) => {
    setActiveStepForAuth(stepId);
    setShowAuthDialog(true);
  };

  // Handle authentication and switch
  const handleAuthAndSwitch = () => {
    if (!activeStepForAuth) return;

    const stepIndex = migrationSteps.findIndex(
      (s) => s.id === activeStepForAuth,
    );
    if (stepIndex === -1) return;

    // Start switching process with progress bar
    setIsSwitching(true);
    setSwitchProgress(0);

    // Show swapping animation at 30% progress
    setTimeout(() => {
      setShowSwapping(true);
    }, 1200);

    // Simulate switching progress
    const progressInterval = setInterval(() => {
      setSwitchProgress((prev) => {
        const newProgress = prev + 10;
        if (newProgress >= 100) {
          clearInterval(progressInterval);

          // Complete the switch after progress reaches 100%
          setTimeout(() => {
            // Update step status to completed
            setMigrationSteps((prev) =>
              prev.map((step) =>
                step.id === activeStepForAuth
                  ? { ...step, status: "completed" as const }
                  : step,
              ),
            );

            // Update Current and Standby nodes based on switch logic
            if (stepIndex === 0) {
              // First switch: Current node -> new server IP, Standby remains old server 2
              setCurrentNode(newIPs[0]);
              if (serverCount > 1) {
                setStandbyNode(oldIPs[1]); // Keep old server 2 as standby
              }
            } else if (stepIndex === 1) {
              // Second switch: Current node -> new server 2, Standby -> new server 1
              setCurrentNode(newIPs[1]);
              setStandbyNode(newIPs[0]);
            }

            // Start next migration if available
            const nextStepIndex = stepIndex + 1;
            if (nextStepIndex < migrationSteps.length) {
              const nextStep = migrationSteps[nextStepIndex];
              if (nextStep.status === "pending") {
                setTimeout(() => startStepMigration(nextStep.id), 1000);
              }
            }

            setIsSwitching(false);
            setSwitchProgress(0);
            setShowSwapping(false);
          }, 500);
        }
        return newProgress;
      });
    }, 200);

    // Close dialog and reset form
    setShowAuthDialog(false);
    setActiveStepForAuth(null);
    setUsername("");
    setPassword("");
  };

  const canStartMigration = () => {
    return (
      oldIPs.every((ip) => ip.trim() !== "") &&
      newIPs.every((ip) => ip.trim() !== "") &&
      !migrationStarted
    );
  };

  const getStepStatusBadge = (status: MigrationStep["status"]) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline">Pending</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-600">In Progress</Badge>;
      case "ready-to-switch":
        return (
          <Badge className="bg-orange-100 text-orange-600">
            Ready to Switch
          </Badge>
        );
      case "completed":
        return <Badge className="bg-green-100 text-green-600">Completed</Badge>;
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* Current and Standby Nodes Display */}
          {serverCount > 1 && (
            <Card className="border-2 border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg py-3">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="bg-gray-100 p-1.5 rounded-lg">
                      <Server className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <span className="text-lg font-bold">
                        Server Nodes Status
                      </span>
                      <p className="text-gray-100 text-xs font-normal">
                        Current and Standby server endpoints
                      </p>
                    </div>
                  </div>
                  {isSwitching && (
                    <div className="bg-blue-100 px-2 py-1 rounded-lg flex items-center gap-2 animate-pulse">
                      <RefreshCw className="w-3 h-3 text-blue-600 animate-spin" />
                      <span className="text-blue-600 font-bold text-xs">
                        SWITCHING
                      </span>
                    </div>
                  )}
                  {!isSwitching && (
                    <button
                      onClick={() => {
                        // Start test switching process
                        setIsSwitching(true);
                        setSwitchProgress(0);
                        setShowSwapping(false);

                        // Show swapping animation at 30% progress
                        setTimeout(() => {
                          setShowSwapping(true);
                        }, 1200);

                        // Simulate switching progress
                        const progressInterval = setInterval(() => {
                          setSwitchProgress((prev) => {
                            const newProgress = prev + 10;
                            if (newProgress >= 100) {
                              clearInterval(progressInterval);

                              // Complete the switch after progress reaches 100%
                              setTimeout(() => {
                                // Swap the nodes
                                const tempNode = currentNode;
                                setCurrentNode(standbyNode);
                                setStandbyNode(tempNode);

                                setIsSwitching(false);
                                setSwitchProgress(0);
                                setShowSwapping(false);
                              }, 500);
                            }
                            return newProgress;
                          });
                        }, 200);
                      }}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      Test Switch
                    </button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {/* Switching Progress Bar */}
                  {isSwitching && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 transform transition-all duration-500">
                      <div className="space-y-3">
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden relative">
                          <div
                            className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 h-3 rounded-full transition-all duration-500 ease-out relative"
                            style={{ width: `${switchProgress}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-pulse"></div>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-20 animate-ping"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-center gap-3">
                          <div className="flex items-center gap-2">
                            {showSwapping && (
                              <div className="flex items-center gap-2 animate-pulse">
                                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-sky-400 rounded-full animate-bounce shadow-lg"></div>
                                <div className="text-2xl animate-spin">🔄</div>
                                <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full animate-bounce delay-100 shadow-lg"></div>
                              </div>
                            )}
                            <p className="text-center text-gray-700 text-sm font-semibold">
                              {showSwapping
                                ? "🔄 SWAPPING SERVERS"
                                : "⚡ Switching Configuration"}{" "}
                              {switchProgress}%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Current Node */}
                    <div
                      className={`border-2 rounded-lg shadow-md transform transition-all duration-700 ease-in-out ${
                        isSwitching
                          ? "border-blue-300 scale-105 shadow-lg animate-pulse"
                          : "border-sky-200 hover:shadow-lg"
                      } ${showSwapping ? "animate-bounce" : ""}`}
                      style={{
                        transform: showSwapping
                          ? "translateX(calc(100% + 1rem)) scale(1.05) rotateY(360deg)"
                          : isSwitching
                            ? "scale(1.05) rotateX(2deg)"
                            : "scale(1)",
                        filter: showSwapping
                          ? "drop-shadow(0 15px 25px rgba(59, 130, 246, 0.4))"
                          : "none",
                        zIndex: showSwapping ? 20 : 1,
                        transition:
                          "all 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                      }}
                    >
                      <div
                        className={`text-gray-700 rounded-t-lg p-3 transition-all duration-500 ${
                          isSwitching
                            ? "bg-gradient-to-r from-blue-500 to-blue-600"
                            : "bg-sky-100"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className={`p-1.5 rounded-lg transition-all duration-300 ${
                                isSwitching
                                  ? "bg-blue-100 scale-110"
                                  : "bg-white"
                              }`}
                            >
                              <Server
                                className={`w-4 h-4 transition-colors duration-300 ${
                                  isSwitching ? "text-blue-600" : "text-sky-600"
                                }`}
                              />
                            </div>
                            <div>
                              <span
                                className={`text-sm font-bold transition-colors duration-300 ${
                                  isSwitching ? "text-white" : "text-sky-800"
                                }`}
                              >
                                Current Node
                              </span>
                              <p
                                className={`text-xs font-normal transition-colors duration-300 ${
                                  isSwitching ? "text-blue-100" : "text-sky-600"
                                }`}
                              >
                                Active server
                              </p>
                            </div>
                          </div>
                          <div
                            className={`px-2 py-1 rounded-lg transition-all duration-300 ${
                              isSwitching
                                ? "bg-blue-100 animate-bounce"
                                : "bg-white"
                            }`}
                          >
                            <span
                              className={`font-bold text-xs transition-colors duration-300 ${
                                isSwitching ? "text-blue-600" : "text-sky-600"
                              }`}
                            >
                              {isSwitching ? "SWITCHING" : "ACTIVE"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`p-4 transition-all duration-500 ${
                          isSwitching ? "bg-blue-50" : "bg-sky-50"
                        }`}
                      >
                        <div className="text-center">
                          <div
                            className={`font-mono text-xl font-bold mb-2 transition-all duration-500 ${
                              isSwitching
                                ? "text-blue-700 animate-pulse"
                                : "text-sky-700"
                            } ${showSwapping ? "animate-ping" : ""}`}
                            style={{
                              transform: showSwapping
                                ? "scale(1.1)"
                                : "scale(1)",
                            }}
                          >
                            {currentNode}
                          </div>
                          <Badge
                            className={`transition-all duration-300 ${
                              isSwitching
                                ? "bg-blue-100 text-blue-600"
                                : "bg-sky-100 text-sky-600"
                            }`}
                          >
                            Primary Server
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Standby Node */}
                    <div
                      className={`border-2 rounded-lg shadow-md transform transition-all duration-700 ease-in-out ${
                        isSwitching
                          ? "border-blue-300 scale-105 shadow-lg animate-pulse"
                          : "border-purple-200 hover:shadow-lg"
                      } ${showSwapping ? "animate-bounce" : ""}`}
                      style={{
                        transform: showSwapping
                          ? "translateX(calc(-100% - 1rem)) scale(1.05) rotateY(-360deg)"
                          : isSwitching
                            ? "scale(1.05) rotateX(-2deg)"
                            : "scale(1)",
                        filter: showSwapping
                          ? "drop-shadow(0 15px 25px rgba(147, 51, 234, 0.4))"
                          : "none",
                        zIndex: showSwapping ? 20 : 1,
                        transition:
                          "all 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                      }}
                    >
                      <div
                        className={`text-gray-700 rounded-t-lg p-3 transition-all duration-500 ${
                          isSwitching
                            ? "bg-gradient-to-r from-blue-500 to-blue-600"
                            : "bg-purple-100"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className={`p-1.5 rounded-lg transition-all duration-300 ${
                                isSwitching
                                  ? "bg-blue-100 scale-110"
                                  : "bg-white"
                              }`}
                            >
                              <Server
                                className={`w-4 h-4 transition-colors duration-300 ${
                                  isSwitching
                                    ? "text-blue-600"
                                    : "text-purple-600"
                                }`}
                              />
                            </div>
                            <div>
                              <span
                                className={`text-sm font-bold transition-colors duration-300 ${
                                  isSwitching ? "text-white" : "text-purple-800"
                                }`}
                              >
                                Standby Node
                              </span>
                              <p
                                className={`text-xs font-normal transition-colors duration-300 ${
                                  isSwitching
                                    ? "text-blue-100"
                                    : "text-purple-600"
                                }`}
                              >
                                Backup server
                              </p>
                            </div>
                          </div>
                          <div
                            className={`px-2 py-1 rounded-lg transition-all duration-300 ${
                              isSwitching ? "bg-blue-100" : "bg-white"
                            }`}
                          >
                            <span
                              className={`font-bold text-xs transition-colors duration-300 ${
                                isSwitching
                                  ? "text-blue-600"
                                  : "text-purple-600"
                              }`}
                            >
                              STANDBY
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`p-4 transition-all duration-500 ${
                          isSwitching ? "bg-blue-50" : "bg-purple-50"
                        }`}
                      >
                        <div className="text-center">
                          <div
                            className={`font-mono text-xl font-bold mb-2 transition-all duration-500 ${
                              isSwitching
                                ? "text-blue-700 animate-pulse"
                                : "text-purple-700"
                            } ${showSwapping ? "animate-ping" : ""}`}
                            style={{
                              transform: showSwapping
                                ? "scale(1.1)"
                                : "scale(1)",
                            }}
                          >
                            {standbyNode}
                          </div>
                          <Badge
                            className={`transition-all duration-300 ${
                              isSwitching
                                ? "bg-blue-100 text-blue-600"
                                : "bg-purple-100 text-purple-600"
                            }`}
                          >
                            Backup Server
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Server Configuration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Step 1: Server Count Selection with Details */}
            <Card className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="bg-white p-2 rounded-lg">
                      <span className="w-4 h-4 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center font-semibold">
                        1
                      </span>
                    </div>
                    <div>
                      <span className="text-lg font-bold">
                        Server Configuration
                      </span>
                      <p className="text-blue-100 text-sm font-normal">
                        Migration server details
                      </p>
                    </div>
                  </div>
                  <div className="bg-blue-100 px-3 py-1 rounded-lg">
                    <span className="text-blue-600 font-bold text-sm">
                      {serverCount} Server{serverCount > 1 ? "s" : ""}
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="space-y-4">
                  {/* Server Count Selection */}
                  <div className="bg-white border-2 border-blue-300 rounded-lg p-4 shadow-md">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <h4 className="font-semibold text-blue-800 text-sm">
                        Server Count Selection
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="server-count"
                        className="text-xs text-gray-600"
                      >
                        How many servers?
                      </Label>
                      <Select
                        value={serverCount.toString()}
                        onValueChange={handleServerCountChange}
                        disabled={migrationStarted}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Select server count" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Server</SelectItem>
                          <SelectItem value="2">2 Servers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Server IP Configuration */}
                  <div className="bg-white border-2 border-blue-300 rounded-lg p-4 shadow-md">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <h4 className="font-semibold text-blue-800 text-sm">
                        Server IP Configuration ({serverCount} total)
                      </h4>
                    </div>
                    <div className="space-y-3">
                      {Array.from({ length: serverCount }, (_, index) => (
                        <div
                          key={`server-${index}`}
                          className="bg-gradient-to-r from-blue-100 to-blue-200 border-2 border-blue-300 rounded-lg p-3 shadow-sm"
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            <span className="font-semibold text-blue-900 text-sm">
                              Server {index + 1}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <Label
                                htmlFor={`old-ip-${index}`}
                                className="text-xs text-gray-600 mb-1 block"
                              >
                                Old Server IP
                              </Label>
                              <Input
                                id={`old-ip-${index}`}
                                type="text"
                                placeholder="Enter old server IP"
                                value={oldIPs[index] || ""}
                                onChange={(e) =>
                                  handleOldIPChange(index, e.target.value)
                                }
                                disabled={migrationStarted}
                                className="text-xs h-8"
                              />
                            </div>
                            <div>
                              <Label
                                htmlFor={`new-ip-${index}`}
                                className="text-xs text-gray-600 mb-1 block"
                              >
                                New Server IP
                              </Label>
                              <Input
                                id={`new-ip-${index}`}
                                type="text"
                                placeholder="Enter new server IP"
                                value={newIPs[index] || ""}
                                onChange={(e) =>
                                  handleNewIPChange(index, e.target.value)
                                }
                                disabled={migrationStarted}
                                className="text-xs h-8"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Current Agent IPs Section */}
            <Card className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="bg-white p-2 rounded-lg">
                      <Server className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <span className="text-lg font-bold">
                        Migration Server Details
                      </span>
                      <p className="text-blue-100 text-sm font-normal">
                        Active server endpoints
                      </p>
                    </div>
                  </div>
                  <div className="bg-blue-100 px-3 py-1 rounded-lg">
                    <span className="text-blue-600 font-bold text-sm">
                      {serverCount} Server{serverCount > 1 ? "s" : ""}
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="space-y-3">
                  <div className="bg-white border-2 border-blue-300 rounded-lg p-4 shadow-md">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <h4 className="font-semibold text-blue-800 text-sm">
                        Current Agent IPs ({serverCount} total)
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {currentAgentIPs
                        .slice(0, serverCount)
                        .map((ip, index) => {
                          const currentIP =
                            migrationSteps[index]?.status === "completed"
                              ? newIPs[index]
                              : ip;

                          return (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-blue-100 to-blue-200 border-2 border-blue-300 rounded-lg p-3 shadow-sm"
                            >
                              <div className="flex items-center justify-between">
                                <div className="font-mono text-blue-700 font-bold text-sm">
                                  {currentIP}
                                </div>
                                {migrationSteps[index]?.status ===
                                  "completed" && (
                                  <Badge className="bg-green-100 text-green-600 text-xs">
                                    Updated
                                  </Badge>
                                )}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Server Migration Status */}
                  <div className="bg-white border-2 border-blue-300 rounded-lg p-4 shadow-md">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <h4 className="font-semibold text-blue-800 text-sm">
                        Migration Status
                      </h4>
                    </div>
                    <div className="space-y-2">
                      {Array.from({ length: serverCount }, (_, index) => {
                        const migrationStep = migrationSteps[index];
                        const isCompleted =
                          migrationStep?.status === "completed";

                        return (
                          <div
                            key={`status-${index}`}
                            className="bg-gradient-to-r from-blue-100 to-blue-200 border-2 border-blue-300 rounded-lg p-3 shadow-sm"
                          >
                            <div className="text-xs space-y-1">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-600">
                                  Old Server {index + 1}:
                                </span>
                                <span
                                  className={`font-semibold text-xs px-2 py-0.5 rounded ${
                                    isCompleted
                                      ? "bg-green-100 text-green-600"
                                      : "bg-orange-100 text-orange-600"
                                  }`}
                                >
                                  {isCompleted ? "Migrated" : "yet to migrate"}
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-600">
                                  New Server {index + 1}:
                                </span>
                                <span
                                  className={`font-semibold text-xs px-2 py-0.5 rounded ${
                                    isCompleted
                                      ? "bg-green-100 text-green-600"
                                      : newIPs[index]?.trim()
                                        ? "bg-blue-100 text-blue-600"
                                        : "bg-gray-100 text-gray-600"
                                  }`}
                                >
                                  {isCompleted
                                    ? "Active"
                                    : newIPs[index]?.trim()
                                      ? "yet to setup"
                                      : "yet to setup"}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Remaining Sections */}
          <div className="space-y-8">
            {/* Migration Steps */}
            {migrationStarted && (
              <Card className="border-2 border-blue-200 shadow-xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-3 rounded-xl shadow-lg">
                        <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-sm flex items-center justify-center font-bold">
                          2
                        </span>
                      </div>
                      <div>
                        <span className="text-xl font-bold">
                          Migration Progress
                        </span>
                        <p className="text-blue-100 text-sm font-normal">
                          Server migration workflow status
                        </p>
                      </div>
                    </div>
                    <div className="bg-blue-100 px-4 py-2 rounded-lg">
                      <span className="text-blue-600 font-bold text-sm">
                        {
                          migrationSteps.filter(
                            (step) => step.status === "completed",
                          ).length
                        }{" "}
                        / {migrationSteps.length} Complete
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 bg-gradient-to-br from-blue-50 to-blue-100">
                  <div className="space-y-6">
                    {migrationSteps.map((step, index) => (
                      <div
                        key={step.id}
                        className={`relative overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:shadow-xl ${
                          step.status === "completed"
                            ? "bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200"
                            : step.status === "in-progress"
                              ? "bg-gradient-to-r from-blue-50 to-sky-50 border-2 border-blue-300 ring-2 ring-blue-200"
                              : step.status === "ready-to-switch"
                                ? "bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-300"
                                : "bg-gradient-to-r from-gray-50 to-slate-50 border-2 border-gray-200"
                        }`}
                      >
                        {/* Progress indicator bar on left */}
                        <div
                          className={`absolute left-0 top-0 bottom-0 w-1 ${
                            step.status === "completed"
                              ? "bg-green-500"
                              : step.status === "in-progress"
                                ? "bg-blue-500"
                                : step.status === "ready-to-switch"
                                  ? "bg-orange-500"
                                  : "bg-gray-300"
                          }`}
                        />

                        <div className="p-6 pl-8">
                          {/* Header with server info and status */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-4">
                              <div
                                className={`p-3 rounded-xl shadow-md ${
                                  step.status === "completed"
                                    ? "bg-green-100"
                                    : step.status === "in-progress"
                                      ? "bg-blue-100"
                                      : step.status === "ready-to-switch"
                                        ? "bg-orange-100"
                                        : "bg-gray-100"
                                }`}
                              >
                                <Server
                                  className={`w-6 h-6 ${
                                    step.status === "completed"
                                      ? "text-green-600"
                                      : step.status === "in-progress"
                                        ? "text-blue-600"
                                        : step.status === "ready-to-switch"
                                          ? "text-orange-600"
                                          : "text-gray-600"
                                  }`}
                                />
                              </div>
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="font-bold text-gray-800 text-lg">
                                    Server {index + 1} Migration
                                  </span>
                                  {step.status === "in-progress" && (
                                    <div className="flex items-center gap-1">
                                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-75"></div>
                                      <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse delay-150"></div>
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <span className="font-mono bg-gray-100 px-2 py-1 rounded border">
                                    {oldIPs[index]}
                                  </span>
                                  <ArrowRight className="w-4 h-4 text-gray-400" />
                                  <span className="font-mono bg-gray-100 px-2 py-1 rounded border">
                                    {newIPs[index]}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              {getStepStatusBadge(step.status)}
                            </div>
                          </div>

                          {/* Progress bar for in-progress status */}
                          {step.status === "in-progress" && (
                            <div className="mb-4">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-blue-700">
                                  Migration Progress
                                </span>
                                <span className="text-sm font-bold text-blue-700">
                                  {Math.round(step.progress)}%
                                </span>
                              </div>
                              <div className="relative">
                                <div className="w-full bg-blue-200 rounded-full h-3 shadow-inner">
                                  <div
                                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out shadow-lg relative overflow-hidden"
                                    style={{ width: `${step.progress}%` }}
                                  >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 -skew-x-12 animate-pulse"></div>
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-blue-600 mt-2 flex items-center gap-2">
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                Migrating server configuration and data...
                              </p>
                            </div>
                          )}

                          {/* Ready to switch status */}
                          {step.status === "ready-to-switch" && (
                            <div className="space-y-4">
                              {/* Action Required Section */}
                              {exeExecutionStatus[step.id] === "pending" && (
                                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 shadow-sm">
                                  <div className="text-center space-y-4">
                                    <p className="text-orange-800 text-base font-medium leading-relaxed">
                                      Download the integration.exe and copy and
                                      execute in the new machine.
                                    </p>
                                    <Button
                                      onClick={() => {
                                        // Simulate download
                                        const link =
                                          document.createElement("a");
                                        link.href =
                                          "/api/download/integration.exe";
                                        link.download = "integration.exe";
                                        link.click();
                                      }}
                                      className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                                      size="default"
                                    >
                                      <svg
                                        className="w-4 h-4 mr-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                        />
                                      </svg>
                                      Download
                                    </Button>
                                  </div>
                                </div>
                              )}

                              {/* Server Setting Up Section */}
                              {exeExecutionStatus[step.id] === "setting-up" && (
                                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 shadow-sm">
                                  <div className="text-center space-y-4">
                                    <div className="flex items-center justify-center gap-3">
                                      <RefreshCw className="w-5 h-5 text-orange-600 animate-spin" />
                                      <p className="text-orange-800 text-base font-medium">
                                        Server is setting up in the new location
                                      </p>
                                    </div>
                                    <div className="w-full bg-orange-200 rounded-full h-2">
                                      <div
                                        className="bg-orange-600 h-2 rounded-full animate-pulse"
                                        style={{ width: "75%" }}
                                      ></div>
                                    </div>
                                    <p className="text-orange-600 text-sm">
                                      Initializing services and
                                      configurations...
                                    </p>
                                  </div>
                                </div>
                              )}

                              {/* Switch Server Section (shown after exe execution) */}
                              {exeExecutionStatus[step.id] === "completed" && (
                                <div className="bg-orange-100 border border-orange-200 rounded-lg p-4">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      <div className="bg-orange-500 p-2 rounded-full">
                                        <CheckCircle className="w-5 h-5 text-white" />
                                      </div>
                                      <div>
                                        <p className="font-semibold text-orange-800">
                                          Ready to Switch Server
                                        </p>
                                        <p className="text-sm text-orange-600">
                                          Application is running on new server.
                                          Switch to activate.
                                        </p>
                                      </div>
                                    </div>
                                    <Button
                                      onClick={() =>
                                        handleSwitchServer(step.id)
                                      }
                                      className="bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                                      size="sm"
                                    >
                                      <Lock className="w-4 h-4 mr-2" />
                                      Switch Server
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Completed status */}
                          {step.status === "completed" && (
                            <div className="bg-green-100 border border-green-200 rounded-lg p-4">
                              <div className="flex items-center gap-3">
                                <div className="bg-green-500 p-2 rounded-full">
                                  <CheckCircle className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <p className="font-semibold text-green-800">
                                    Migration Successfully Completed
                                  </p>
                                  <p className="text-sm text-green-600">
                                    Server switched to{" "}
                                    <span className="font-mono bg-green-200 px-2 py-1 rounded">
                                      {newIPs[index]}
                                    </span>{" "}
                                    and is now active.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Pending status */}
                          {step.status === "pending" && (
                            <div className="bg-gray-100 border border-gray-200 rounded-lg p-4">
                              <div className="flex items-center gap-3">
                                <div className="bg-gray-400 p-2 rounded-full">
                                  <AlertCircle className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-700">
                                    Waiting to Start Migration
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    This server migration will begin after
                                    previous steps complete.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Start Migration Button */}
            {!migrationStarted && (
              <div className="flex justify-center">
                <Button
                  onClick={startMigration}
                  disabled={!canStartMigration()}
                  size="lg"
                  className="flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Start Migration
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Authentication Dialog */}
      <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Authentication Required</DialogTitle>
            <DialogDescription>
              Please enter your credentials to switch to the new server.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAuthDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAuthAndSwitch}
              disabled={!username || !password}
            >
              Authenticate & Switch
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
