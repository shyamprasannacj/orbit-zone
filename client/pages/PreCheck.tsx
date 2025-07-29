import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Monitor,
  Play,
  RotateCcw,
  Clock,
  Database,
  HardDrive,
  Network,
  FolderOpen,
  ArrowLeft,
  Download,
  Archive,
  Power,
  X,
  ChevronRight,
  Shield,
  FileText,
  Server,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";

interface CheckResult {
  id: string;
  name: string;
  description: string;
  status: "pending" | "checking" | "success" | "warning" | "error";
  details?: string;
  icon: React.ReactNode;
}

interface ServerFormData {
  primaryServerIP: string;
  secondaryServerIP: string;
  primaryFQDN: string;
  secondaryFQDN: string;
  virtualIP: string;
}

const CheckItem: React.FC<{
  check: CheckResult;
  onRunCheck: (id: string) => void;
}> = ({ check, onRunCheck }) => {
  const getStatusIcon = () => {
    switch (check.status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-tool-success" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-tool-warning" />;
      case "error":
        return <XCircle className="w-5 h-5 text-tool-error" />;
      case "checking":
        return (
          <div className="w-5 h-5 border-2 border-tool-blue border-t-transparent rounded-full animate-spin" />
        );
      default:
        return (
          <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
        );
    }
  };

  const getStatusColor = () => {
    switch (check.status) {
      case "success":
        return "border-tool-success bg-green-50";
      case "warning":
        return "border-tool-warning bg-orange-50";
      case "error":
        return "border-tool-error bg-red-50";
      case "checking":
        return "border-tool-blue bg-blue-50";
      default:
        return "border-gray-300 bg-gray-50";
    }
  };

  return (
    <div
      className={`bg-white border-2 ${getStatusColor()} rounded-xl p-6 transition-all duration-300 hover:shadow-lg group`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4 flex-1">
          <div
            className={`p-3 rounded-xl transition-all duration-200 ${
              check.status === "success"
                ? "bg-green-100 text-green-600"
                : check.status === "checking"
                  ? "bg-blue-100 text-blue-600"
                  : check.status === "error"
                    ? "bg-red-100 text-red-600"
                    : check.status === "warning"
                      ? "bg-orange-100 text-orange-600"
                      : "bg-gray-100 text-gray-600"
            }`}
          >
            {check.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900 text-lg">
                {check.name}
              </h3>
              {getStatusIcon()}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {check.description}
            </p>

            {/* Status badge */}
            <div className="mt-2">
              {check.status === "success" && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  ✓ Passed
                </span>
              )}
              {check.status === "checking" && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  🔄 Checking...
                </span>
              )}
              {check.status === "error" && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  ✗ Failed
                </span>
              )}
              {check.status === "warning" && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  ⚠ Warning
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar for checking status */}
      {check.status === "checking" && (
        <div className="mb-4">
          <div className="w-full bg-blue-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full animate-pulse"
              style={{ width: "60%" }}
            ></div>
          </div>
        </div>
      )}

      {/* Details section */}
      {check.details && (
        <div
          className={`text-sm p-4 rounded-lg border-l-4 ${
            check.status === "success"
              ? "bg-green-50 border-green-400 text-green-800"
              : check.status === "error"
                ? "bg-red-50 border-red-400 text-red-800"
                : check.status === "warning"
                  ? "bg-orange-50 border-orange-400 text-orange-800"
                  : "bg-gray-50 border-gray-400 text-gray-800"
          }`}
        >
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{check.details}</span>
          </div>
        </div>
      )}
    </div>
  );
};

interface SetupStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "running" | "completed" | "error";
  icon: React.ReactNode;
  details?: string;
  progress?: number;
}

export default function PreCheck() {
  const [showSetupWizard, setShowSetupWizard] = useState(false);
  const [numServers, setNumServers] = useState(1);
  const [subnetConfiguration, setSubnetConfiguration] = useState<
    "same" | "different"
  >("same");
  const [autoSwitchMessage, setAutoSwitchMessage] = useState<string | null>(
    null,
  );
  const [serverFormData, setServerFormData] = useState<ServerFormData>({
    primaryServerIP: "",
    secondaryServerIP: "",
    primaryFQDN: "",
    secondaryFQDN: "",
    virtualIP: "",
  });
  const [setupSteps, setSetupSteps] = useState<SetupStep[]>([
    {
      id: "pull-files",
      title: "Pull Files from Primary Server",
      description: "Downloading files from primary server (192.168.1.100)",
      status: "pending",
      icon: <Download className="w-5 h-5 text-tool-blue" />,
    },
    {
      id: "extract-files",
      title: "Extract Files",
      description: "Extracting files in the current server",
      status: "pending",
      icon: <Archive className="w-5 h-5 text-tool-blue" />,
    },
    {
      id: "start-server",
      title: "Start Secondary Server",
      description: "Starting the secondary server services",
      status: "pending",
      icon: <Power className="w-5 h-5 text-tool-blue" />,
    },
  ]);
  const [isSetupRunning, setIsSetupRunning] = useState(false);
  const [checks, setChecks] = useState<CheckResult[]>([
    {
      id: "static-ip",
      name: "Static IP Configuration",
      description: "Verify server has a static IP address configured",
      status: "pending",
      icon: <Network className="w-5 h-5 text-tool-blue" />,
    },
    {
      id: "remote-db",
      name: "Remote Database Connection",
      description: "Check connectivity to remote database server",
      status: "pending",
      icon: <Database className="w-5 h-5 text-tool-blue" />,
    },
    {
      id: "remote-repository",
      name: "Remote Repository Access",
      description: "Verify access to remote patch and software repository",
      status: "pending",
      icon: <FolderOpen className="w-5 h-5 text-tool-blue" />,
    },
    {
      id: "disk-space",
      name: "Disk Space Check",
      description: "Ensure sufficient disk space is available",
      status: "pending",
      icon: <HardDrive className="w-5 h-5 text-tool-blue" />,
    },
    {
      id: "time-sync",
      name: "Time Synchronization",
      description:
        "Verify primary and secondary servers have synchronized time",
      status: "pending",
      icon: <Clock className="w-5 h-5 text-tool-blue" />,
    },
  ]);

  const [isRunningAll, setIsRunningAll] = useState(false);

  // Function to check if two IPs are in the same subnet
  const areIPsInSameSubnet = (
    ip1: string,
    ip2: string,
    subnetMask: string = "255.255.255.0",
  ) => {
    if (!ip1 || !ip2) return false;

    try {
      const ip1Parts = ip1.split(".").map(Number);
      const ip2Parts = ip2.split(".").map(Number);
      const maskParts = subnetMask.split(".").map(Number);

      if (
        ip1Parts.length !== 4 ||
        ip2Parts.length !== 4 ||
        maskParts.length !== 4
      )
        return false;
      if (
        ip1Parts.some((part) => part < 0 || part > 255) ||
        ip2Parts.some((part) => part < 0 || part > 255)
      )
        return false;

      for (let i = 0; i < 4; i++) {
        if ((ip1Parts[i] & maskParts[i]) !== (ip2Parts[i] & maskParts[i])) {
          return false;
        }
      }
      return true;
    } catch {
      return false;
    }
  };

  const detectSubnet = areIPsInSameSubnet(
    serverFormData.primaryServerIP,
    serverFormData.secondaryServerIP,
  );
  const hasValidIPs =
    serverFormData.primaryServerIP && serverFormData.secondaryServerIP;

  // Auto-detection and forced switching logic
  React.useEffect(() => {
    if (hasValidIPs) {
      const actuallyInSameSubnet = detectSubnet;

      if (subnetConfiguration === "different" && actuallyInSameSubnet) {
        setSubnetConfiguration("same");
        setAutoSwitchMessage(
          "Auto-switched to 'Same Subnet' - IPs are in the same subnet",
        );
        setTimeout(() => setAutoSwitchMessage(null), 5000);
      } else if (subnetConfiguration === "same" && !actuallyInSameSubnet) {
        setSubnetConfiguration("different");
        setAutoSwitchMessage(
          "Auto-switched to 'Different Subnet' - IPs are in different subnets",
        );
        setTimeout(() => setAutoSwitchMessage(null), 5000);
        setServerFormData((prev) => ({ ...prev, virtualIP: "" }));
      } else {
        setAutoSwitchMessage(null);
      }
    }
  }, [
    serverFormData.primaryServerIP,
    serverFormData.secondaryServerIP,
    hasValidIPs,
  ]);

  const handleSecondaryIPChange = (value: string) => {
    setServerFormData((prev) => ({ ...prev, secondaryServerIP: value }));
  };

  const handleSubnetConfigChange = (config: "same" | "different") => {
    if (serverFormData.primaryServerIP && serverFormData.secondaryServerIP) {
      return;
    }
    setSubnetConfiguration(config);
    setAutoSwitchMessage(null);
    if (config === "different") {
      setServerFormData((prev) => ({ ...prev, virtualIP: "" }));
    }
  };

  const isNetworkConfigLocked = !!(
    serverFormData.primaryServerIP && serverFormData.secondaryServerIP
  );

  const runSingleCheck = async (checkId: string) => {
    setChecks((prev) =>
      prev.map((check) =>
        check.id === checkId ? { ...check, status: "checking" } : check,
      ),
    );

    // Simulate check execution
    await new Promise((resolve) =>
      setTimeout(resolve, 2000 + Math.random() * 2000),
    );

    // Mock results for demo - all success to enable setup button
    const mockResults = {
      "static-ip": {
        status: "success" as const,
        details: "Static IP 192.168.1.100 configured correctly",
      },
      "remote-db": {
        status: "success" as const,
        details: "Connection to database server 10.0.0.50:3306 established",
      },
      "remote-repository": {
        status: "success" as const,
        details: "Repository accessible and responding within 2 seconds",
      },
      "disk-space": {
        status: "success" as const,
        details: "Sufficient disk space: 65% used (requirement: <80%)",
      },
      "time-sync": {
        status: "success" as const,
        details: "Time difference with primary server: 0.02 seconds",
      },
    };

    const result = mockResults[checkId as keyof typeof mockResults];
    setChecks((prev) =>
      prev.map((check) =>
        check.id === checkId
          ? { ...check, status: result.status, details: result.details }
          : check,
      ),
    );
  };

  const runAllChecks = async () => {
    setIsRunningAll(true);
    for (const check of checks) {
      await runSingleCheck(check.id);
    }
    setIsRunningAll(false);
  };

  const resetChecks = () => {
    setChecks((prev) =>
      prev.map((check) => ({
        ...check,
        status: "pending",
        details: undefined,
      })),
    );
  };

  const getOverallStatus = () => {
    const completed = checks.filter(
      (c) => c.status !== "pending" && c.status !== "checking",
    );
    const checking = checks.filter((c) => c.status === "checking");

    if (completed.length === 0 && checking.length === 0) return "pending";
    if (checking.length > 0) return "checking";
    if (completed.length < checks.length) return "pending";

    const hasErrors = completed.some((c) => c.status === "error");
    const hasWarnings = completed.some((c) => c.status === "warning");

    if (hasErrors) return "error";
    if (hasWarnings) return "warning";
    return "success";
  };

  const simulateFileTransfer = async (stepId: string) => {
    const phases = [
      {
        progress: 15,
        message: "Connecting to Primary Server (192.168.1.100)...",
      },
      { progress: 33, message: "Authentication Completed" },
      { progress: 55, message: "Downloading Configuration Files..." },
      { progress: 78, message: "Downloading Application Files..." },
      {
        progress: 100,
        message: "Transfer Completed - 45 files (2.3 GB) downloaded",
      },
    ];

    for (const phase of phases) {
      setSetupSteps((prev) =>
        prev.map((step) =>
          step.id === stepId
            ? {
                ...step,
                status: "running",
                details: `${phase.message} (${phase.progress}%)`,
                progress: phase.progress,
              }
            : step,
        ),
      );
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }

    // Final completion
    setSetupSteps((prev) =>
      prev.map((step) =>
        step.id === stepId
          ? {
              ...step,
              status: "completed",
              details:
                "Successfully downloaded 45 files (2.3 GB) from 192.168.1.100",
              progress: 100,
            }
          : step,
      ),
    );
  };

  const simulateFileExtraction = async (stepId: string) => {
    const phases = [
      {
        progress: 20,
        message: "Initializing extraction process...",
      },
      { progress: 40, message: "Extracting configuration files..." },
      { progress: 65, message: "Extracting application binaries..." },
      { progress: 85, message: "Setting up directory structure..." },
      {
        progress: 100,
        message: "Extraction completed - All files extracted successfully",
      },
    ];

    for (const phase of phases) {
      setSetupSteps((prev) =>
        prev.map((step) =>
          step.id === stepId
            ? {
                ...step,
                status: "running",
                details: `${phase.message} (${phase.progress}%)`,
                progress: phase.progress,
              }
            : step,
        ),
      );
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    // Final completion
    setSetupSteps((prev) =>
      prev.map((step) =>
        step.id === stepId
          ? {
              ...step,
              status: "completed",
              details:
                "Extracted all files to C:\\ManageEngine\\DesktopCentral_Server\\",
              progress: 100,
            }
          : step,
      ),
    );
  };

  const runSetupStep = async (stepId: string) => {
    setSetupSteps((prev) =>
      prev.map((step) =>
        step.id === stepId ? { ...step, status: "running" } : step,
      ),
    );

    // Special handling for steps with progress simulation
    if (stepId === "pull-files") {
      await simulateFileTransfer(stepId);
    } else if (stepId === "extract-files") {
      await simulateFileExtraction(stepId);
    } else {
      // Simulate step execution for other steps
      await new Promise((resolve) =>
        setTimeout(resolve, 3000 + Math.random() * 2000),
      );

      // Mock results for other steps
      const mockResults = {
        "start-server": {
          status: "completed" as const,
          details: "setup-completed", // Special flag to show dashboard access
        },
      };

      const result = mockResults[stepId as keyof typeof mockResults];
      if (result) {
        setSetupSteps((prev) =>
          prev.map((step) =>
            step.id === stepId
              ? { ...step, status: result.status, details: result.details }
              : step,
          ),
        );
      }
    }
  };

  const runCompleteSetup = async () => {
    setIsSetupRunning(true);
    for (const step of setupSteps) {
      await runSetupStep(step.id);
    }
    setIsSetupRunning(false);
  };

  const resetSetup = () => {
    setSetupSteps((prev) =>
      prev.map((step) => ({
        ...step,
        status: "pending",
        details: undefined,
      })),
    );
  };

  const getSetupOverallStatus = () => {
    const completed = setupSteps.filter((s) => s.status === "completed");
    const running = setupSteps.filter((s) => s.status === "running");
    const errors = setupSteps.filter((s) => s.status === "error");

    if (errors.length > 0) return "error";
    if (running.length > 0) return "running";
    if (completed.length === setupSteps.length) return "completed";
    return "pending";
  };

  const overallStatus = getOverallStatus();
  const completedChecks = checks.filter(
    (c) => c.status !== "pending" && c.status !== "checking",
  ).length;

  // Check if all pre-checks have passed successfully
  const allChecksPassed = checks.every((check) => check.status === "success");
  const allChecksCompleted = checks.every(
    (check) => check.status !== "pending" && check.status !== "checking",
  );
  const hasFailedChecks = checks.some((check) => check.status === "error");

  const retryFailedChecks = async () => {
    const failedChecks = checks.filter((check) => check.status === "error");
    for (const check of failedChecks) {
      await runSingleCheck(check.id);
    }
  };

  return (
    <div className="min-h-screen bg-tool-bg">
      {/* Header */}
      <div className="bg-tool-header text-white px-4 md:px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Monitor className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg font-semibold">
                Endpoint Central 11
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold">
              Secondary Server Pre-Check
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:gap-4">
            <button
              onClick={runAllChecks}
              disabled={isRunningAll}
              className="bg-tool-blue text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              {isRunningAll ? "Running..." : "Run All Checks"}
            </button>

            {hasFailedChecks && (
              <button
                onClick={retryFailedChecks}
                className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-600 transition-colors flex items-center gap-2 shadow-lg"
              >
                <AlertTriangle className="w-4 h-4" />
                Retry Failed
              </button>
            )}

            <button
              onClick={() => setShowSetupWizard(true)}
              disabled={!allChecksPassed}
              className={`px-4 py-2 rounded text-sm flex items-center gap-2 transition-all duration-500 transform ${
                allChecksPassed
                  ? "bg-green-600 text-white hover:bg-green-700 scale-100 opacity-100 shadow-lg"
                  : "bg-gray-400 text-gray-600 cursor-not-allowed scale-90 opacity-60"
              } ${allChecksPassed ? "animate-zoom-in animate-pulse-success" : ""}`}
              title={
                !allChecksPassed
                  ? "Complete all pre-checks successfully to enable setup"
                  : "Start secondary server setup"
              }
            >
              <Power className="w-4 h-4" />
              Setup Secondary Server
              {!allChecksPassed && (
                <span className="text-xs ml-2 bg-gray-500 text-white px-2 py-1 rounded">
                  Locked
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <div
        className={`border-l-4 px-4 md:px-6 py-4 ${
          overallStatus === "success"
            ? "bg-green-100 border-tool-success"
            : overallStatus === "warning"
              ? "bg-orange-100 border-tool-warning"
              : overallStatus === "error"
                ? "bg-red-100 border-tool-error"
                : overallStatus === "checking"
                  ? "bg-blue-100 border-tool-blue"
                  : "bg-gray-100 border-gray-400"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {overallStatus === "success" && (
              <CheckCircle className="w-5 h-5 text-tool-success" />
            )}
            {overallStatus === "warning" && (
              <AlertTriangle className="w-5 h-5 text-tool-warning" />
            )}
            {overallStatus === "error" && (
              <XCircle className="w-5 h-5 text-tool-error" />
            )}
            {overallStatus === "checking" && (
              <div className="w-5 h-5 border-2 border-tool-blue border-t-transparent rounded-full animate-spin" />
            )}
            {overallStatus === "pending" && (
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full" />
            )}
            <span className="font-medium">
              Pre-Check Status: {completedChecks}/{checks.length} completed
            </span>
          </div>
          {overallStatus === "success" && allChecksPassed && (
            <span className="text-green-800 text-sm font-medium">
              All checks passed successfully - Setup Secondary Server is now
              available!
            </span>
          )}
          {overallStatus === "success" && !allChecksPassed && (
            <span className="text-green-800 text-sm">
              Checks completed with some warnings
            </span>
          )}
          {overallStatus === "warning" && (
            <span className="text-orange-800 text-sm">
              Some checks have warnings
            </span>
          )}
          {overallStatus === "error" && (
            <span className="text-red-800 text-sm">Critical issues found</span>
          )}
        </div>
      </div>

      {/* Checks Grid */}
      <div className="p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Prerequisites Validation
            </h2>
            <p className="text-gray-600">
              Ensure all prerequisites are met before setting up the secondary
              server. Run all checks to validate all requirements.
            </p>
          </div>

          {/* Network Configuration - Only show when 2 servers selected */}
          {numServers === 2 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Network className="w-5 h-5 text-blue-600" />
                Network Configuration
              </h3>
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                {/* Server Information Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Primary Server */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      Primary Server
                    </h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        IP Address
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.100"
                        value={serverFormData.primaryServerIP}
                        onChange={(e) =>
                          setServerFormData({
                            ...serverFormData,
                            primaryServerIP: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        FQDN
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., primary.company.com"
                        value={serverFormData.primaryFQDN}
                        onChange={(e) =>
                          setServerFormData({
                            ...serverFormData,
                            primaryFQDN: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Secondary Server */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      Secondary Server
                    </h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        IP Address
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.101"
                        value={serverFormData.secondaryServerIP}
                        onChange={(e) =>
                          handleSecondaryIPChange(e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        FQDN
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., secondary.company.com"
                        value={serverFormData.secondaryFQDN}
                        onChange={(e) =>
                          setServerFormData({
                            ...serverFormData,
                            secondaryFQDN: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Subnet Configuration */}
                <div
                  className={`border rounded-xl p-6 transition-all duration-300 ${
                    isNetworkConfigLocked
                      ? "bg-gray-50 border-gray-300"
                      : "bg-blue-50 border-blue-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4
                      className={`text-base font-semibold flex items-center gap-2 ${
                        isNetworkConfigLocked
                          ? "text-gray-500"
                          : "text-gray-900"
                      }`}
                    >
                      <Network
                        className={`w-5 h-5 ${
                          isNetworkConfigLocked
                            ? "text-gray-400"
                            : "text-blue-600"
                        }`}
                      />
                      Subnet Configuration
                    </h4>
                    {isNetworkConfigLocked && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <AlertTriangle className="w-4 h-4" />
                        Configuration locked
                      </div>
                    )}
                  </div>

                  {isNetworkConfigLocked && (
                    <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Info className="w-4 h-4 text-blue-600" />
                        <span className="text-blue-800 text-sm font-medium">
                          Network configuration is automatically determined
                          based on entered IP addresses
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <button
                      onClick={() => handleSubnetConfigChange("same")}
                      disabled={isNetworkConfigLocked}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                        isNetworkConfigLocked
                          ? "border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
                          : subnetConfiguration === "same"
                            ? "border-blue-500 bg-blue-100 text-blue-800"
                            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            isNetworkConfigLocked
                              ? "border-gray-400"
                              : subnetConfiguration === "same"
                                ? "border-blue-500"
                                : "border-gray-400"
                          }`}
                        >
                          {subnetConfiguration === "same" && (
                            <div
                              className={`w-2 h-2 rounded-full ${
                                isNetworkConfigLocked
                                  ? "bg-gray-400"
                                  : "bg-blue-500"
                              }`}
                            />
                          )}
                        </div>
                        <span className="font-medium">Same Subnet</span>
                      </div>
                      <p className="text-sm">
                        Both servers in same network. Requires Virtual IP for
                        failover.
                      </p>
                    </button>

                    <button
                      onClick={() => handleSubnetConfigChange("different")}
                      disabled={isNetworkConfigLocked}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                        isNetworkConfigLocked
                          ? "border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
                          : subnetConfiguration === "different"
                            ? "border-blue-500 bg-blue-100 text-blue-800"
                            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            isNetworkConfigLocked
                              ? "border-gray-400"
                              : subnetConfiguration === "different"
                                ? "border-blue-500"
                                : "border-gray-400"
                          }`}
                        >
                          {subnetConfiguration === "different" && (
                            <div
                              className={`w-2 h-2 rounded-full ${
                                isNetworkConfigLocked
                                  ? "bg-gray-400"
                                  : "bg-blue-500"
                              }`}
                            />
                          )}
                        </div>
                        <span className="font-medium">Different Subnet</span>
                      </div>
                      <p className="text-sm">
                        Servers in separate networks. No Virtual IP needed.
                      </p>
                    </button>
                  </div>

                  {/* Virtual IP field - only show for same subnet */}
                  {subnetConfiguration === "same" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Virtual IP
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.150"
                        value={serverFormData.virtualIP}
                        onChange={(e) =>
                          setServerFormData({
                            ...serverFormData,
                            virtualIP: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>

                {/* Auto-switch notification */}
                {autoSwitchMessage && (
                  <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 animate-pulse">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      <span className="text-yellow-800 font-medium">
                        Auto-Detection
                      </span>
                    </div>
                    <p className="text-yellow-700 text-sm mt-1">
                      {autoSwitchMessage}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {checks.map((check) => (
              <CheckItem
                key={check.id}
                check={check}
                onRunCheck={runSingleCheck}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom spacing for fixed elements */}
      <div className="h-16"></div>

      {/* Setup Wizard Modal */}
      {showSetupWizard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-tool-header text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Power className="w-6 h-6" />
                <h2 className="text-xl font-bold">Setup Secondary Server</h2>
              </div>
              <button
                onClick={() => setShowSetupWizard(false)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Setup Progress */}
            <div className="px-6 py-4 border-b">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Setup Progress
                </span>
                <span className="text-sm text-gray-500">
                  {setupSteps.filter((s) => s.status === "completed").length}/
                  {setupSteps.length} completed
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      (setupSteps.filter((s) => s.status === "completed")
                        .length /
                        setupSteps.length) *
                      100
                    }%`,
                  }}
                ></div>
              </div>
            </div>

            {/* Setup Steps */}
            <div className="px-6 py-4">
              <div className="space-y-4">
                {setupSteps.map((step, index) => {
                  const getStepIcon = () => {
                    switch (step.status) {
                      case "completed":
                        return (
                          <CheckCircle className="w-6 h-6 text-tool-success" />
                        );
                      case "running":
                        return (
                          <div className="w-6 h-6 border-2 border-tool-blue border-t-transparent rounded-full animate-spin" />
                        );
                      case "error":
                        return <XCircle className="w-6 h-6 text-tool-error" />;
                      default:
                        return step.icon;
                    }
                  };

                  const getStepColor = () => {
                    switch (step.status) {
                      case "completed":
                        return "border-tool-success bg-green-50";
                      case "running":
                        return "border-tool-blue bg-blue-50";
                      case "error":
                        return "border-tool-error bg-red-50";
                      default:
                        return "border-gray-300 bg-gray-50";
                    }
                  };

                  return (
                    <div key={step.id} className="flex items-start gap-4">
                      {/* Step Number */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                            step.status === "completed"
                              ? "bg-tool-success border-tool-success text-white"
                              : step.status === "running"
                                ? "bg-tool-blue border-tool-blue text-white"
                                : "bg-gray-100 border-gray-300 text-gray-600"
                          }`}
                        >
                          <span className="text-sm font-bold">{index + 1}</span>
                        </div>
                        {index < setupSteps.length - 1 && (
                          <div className="w-0.5 h-16 bg-gray-300 mt-2"></div>
                        )}
                      </div>

                      {/* Step Content */}
                      <div className="flex-1">
                        <div
                          className={`border-2 ${getStepColor()} rounded-lg p-4`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              {getStepIcon()}
                              <h3 className="font-semibold text-tool-header">
                                {step.title}
                              </h3>
                            </div>
                            {step.status === "running" && (
                              <span className="text-sm text-tool-blue font-medium">
                                Running...
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            {step.description}
                          </p>

                          {/* Special UI for pull-files step */}
                          {step.id === "pull-files" &&
                            step.status === "running" && (
                              <div className="mt-4">
                                <div className="text-center mb-4">
                                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                    File Transfer Initiated
                                  </h4>
                                  <p className="text-sm text-gray-600">
                                    Your configurations are being moved from{" "}
                                    <span className="font-medium text-blue-600">
                                      Primary Server
                                    </span>{" "}
                                    to{" "}
                                    <span className="font-medium text-green-600">
                                      Secondary Server
                                    </span>
                                    .
                                  </p>
                                </div>

                                {/* File Transfer Visualization */}
                                <div className="flex items-center justify-center gap-8 my-6">
                                  {/* Primary Server */}
                                  <div className="text-center">
                                    <div className="w-20 h-16 bg-blue-100 border-2 border-blue-300 rounded-lg flex items-center justify-center mb-2 relative">
                                      <Monitor className="w-8 h-8 text-blue-600" />
                                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                    <span className="text-xs text-gray-600">
                                      Primary Server
                                    </span>
                                  </div>

                                  {/* Animated Files */}
                                  <div className="flex items-center gap-2">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                      <div
                                        key={i}
                                        className="w-8 h-10 bg-purple-200 border border-purple-300 rounded transform rotate-12 animate-bounce"
                                        style={{
                                          animationDelay: `${i * 200}ms`,
                                          animationDuration: "2s",
                                        }}
                                      >
                                        <FileText className="w-4 h-4 text-purple-600 mt-1 mx-auto" />
                                      </div>
                                    ))}
                                  </div>

                                  {/* Secondary Server */}
                                  <div className="text-center">
                                    <div className="w-20 h-16 bg-green-100 border-2 border-green-300 rounded-lg flex items-center justify-center mb-2 relative">
                                      <Server className="w-8 h-8 text-green-600" />
                                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                    <span className="text-xs text-gray-600">
                                      Secondary Server
                                    </span>
                                  </div>
                                </div>

                                {/* Progress */}
                                <div className="text-center mt-4">
                                  <div className="text-sm text-gray-600 mb-1">
                                    Transfer Progress
                                  </div>
                                  <div className="text-2xl font-bold text-green-600 mb-2">
                                    {step.progress || 0}%
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                                    <div
                                      className="bg-green-600 h-3 rounded-full transition-all duration-500 relative overflow-hidden"
                                      style={{
                                        width: `${step.progress || 0}%`,
                                      }}
                                    >
                                      <div className="absolute inset-0 bg-white opacity-30 transform -skew-x-12 animate-pulse"></div>
                                    </div>
                                  </div>
                                  <button className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                                    Minimize Window
                                  </button>
                                </div>
                              </div>
                            )}

                          {/* Special UI for extract-files step */}
                          {step.id === "extract-files" &&
                            step.status === "running" && (
                              <div className="mt-4">
                                <div className="text-center mb-4">
                                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                    File Extraction in Progress
                                  </h4>
                                  <p className="text-sm text-gray-600">
                                    Extracting files to{" "}
                                    <span className="font-medium text-orange-600">
                                      C:\ManageEngine\DesktopCentral_Server\
                                    </span>
                                  </p>
                                </div>

                                {/* Extraction Visualization */}
                                <div className="flex items-center justify-center gap-8 my-6">
                                  {/* Archive/ZIP Files */}
                                  <div className="text-center">
                                    <div className="w-20 h-16 bg-purple-100 border-2 border-purple-300 rounded-lg flex items-center justify-center mb-2 relative">
                                      <Archive className="w-8 h-8 text-purple-600" />
                                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                                    </div>
                                    <span className="text-xs text-gray-600">
                                      Compressed Files
                                    </span>
                                  </div>

                                  {/* Animated Extraction */}
                                  <div className="flex flex-col items-center gap-2">
                                    <ChevronRight className="w-6 h-6 text-orange-500 animate-pulse" />
                                    {[1, 2, 3].map((i) => (
                                      <div
                                        key={i}
                                        className="w-6 h-8 bg-orange-200 border border-orange-300 rounded animate-bounce"
                                        style={{
                                          animationDelay: `${i * 300}ms`,
                                          animationDuration: "1.5s",
                                        }}
                                      >
                                        <FileText className="w-3 h-3 text-orange-600 mt-1 mx-auto" />
                                      </div>
                                    ))}
                                  </div>

                                  {/* Destination Folder */}
                                  <div className="text-center">
                                    <div className="w-20 h-16 bg-green-100 border-2 border-green-300 rounded-lg flex items-center justify-center mb-2 relative">
                                      <FolderOpen className="w-8 h-8 text-green-600" />
                                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                    <span className="text-xs text-gray-600">
                                      Destination Folder
                                    </span>
                                  </div>
                                </div>

                                {/* Progress */}
                                <div className="text-center mt-4">
                                  <div className="text-sm text-gray-600 mb-1">
                                    Extraction Progress
                                  </div>
                                  <div className="text-2xl font-bold text-orange-600 mb-2">
                                    {step.progress || 0}%
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                                    <div
                                      className="bg-orange-600 h-3 rounded-full transition-all duration-500 relative overflow-hidden"
                                      style={{
                                        width: `${step.progress || 0}%`,
                                      }}
                                    >
                                      <div className="absolute inset-0 bg-white opacity-30 transform -skew-x-12 animate-pulse"></div>
                                    </div>
                                  </div>
                                  <button className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                                    Minimize Window
                                  </button>
                                </div>
                              </div>
                            )}

                          {step.details &&
                            step.details !== "setup-completed" && (
                              <div className="text-sm text-gray-700 bg-white p-2 rounded border mt-2">
                                {step.details}
                              </div>
                            )}

                          {/* Special UI for completed start-server step */}
                          {step.id === "start-server" &&
                            step.status === "completed" &&
                            step.details === "setup-completed" && (
                              <div className="mt-4 text-center">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                                  <div className="flex items-center justify-center gap-2 mb-2">
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                    <span className="text-green-800 font-medium">
                                      Secondary Server Setup Complete!
                                    </span>
                                  </div>
                                  <p className="text-green-700 text-sm">
                                    Your secondary server is now running and
                                    ready to use.
                                  </p>
                                </div>
                                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 mx-auto transition-colors shadow-lg">
                                  <Monitor className="w-5 h-5" />
                                  Access Dashboard
                                </button>
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 flex items-center justify-between">
              <button
                onClick={() => setShowSetupWizard(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Close
              </button>
              <div className="flex gap-2">
                <button
                  onClick={resetSetup}
                  className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                <button
                  onClick={runCompleteSetup}
                  disabled={isSetupRunning}
                  className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  {isSetupRunning ? "Setting up..." : "Start Setup"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
