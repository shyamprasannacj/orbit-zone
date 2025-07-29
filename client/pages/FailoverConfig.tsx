import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  AlertCircle,
  Monitor,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Info,
  Settings,
  Play,
  Shield,
  Database,
  FolderOpen,
  Network,
  FileText,
  X,
  XCircle,
  RotateCcw,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from "../components/ui/dialog";
import { Switch } from "../components/ui/switch";

interface PrerequisiteItem {
  id: string;
  text: string;
  status: "pending" | "checking" | "success" | "error";
  details?: string;
  children?: PrerequisiteItem[];
}

export default function FailoverConfig() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    primaryServerIP: "",
    secondaryServerIP: "",
    virtualIP: "",
    virtualIP2: "",
    emailAddress: "",
    primaryFQDN: "",
    secondaryFQDN: "",
    server3IP: "",
    server3FQDN: "",
    server4IP: "",
    server4FQDN: "",
  });

  const [subnetConfiguration, setSubnetConfiguration] = useState<
    "same" | "different"
  >("same");
  const [autoSwitchMessage, setAutoSwitchMessage] = useState<string | null>(
    null,
  );
  const [usedIPs] = useState<string[]>([
    "172.24.132.104",
    "192.168.1.50",
    "10.0.0.100",
  ]); // Mock used IPs
  const [ipAvailabilityMessage, setIpAvailabilityMessage] = useState<
    string | null
  >(null);
  const [mailDialogOpen, setMailDialogOpen] = useState(false);
  const [repoDialogOpen, setRepoDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [prerequisites, setPrerequisites] = useState<PrerequisiteItem[]>([
    {
      id: "failover-license",
      text: "Failover License",
      status: "pending",
    },
    {
      id: "remote-db",
      text: "Remote MySQL/PostgreSQL Database",
      status: "pending",
    },
    {
      id: "mail-server",
      text: "Mail Server",
      status: "pending",
    },
    {
      id: "remote-repositories",
      text: "Remote Repositories",
      status: "pending",
      children: [
        {
          id: "patch-store",
          text: "Patch Store",
          status: "pending",
        },
        {
          id: "software-repository",
          text: "Software Repository",
          status: "pending",
        },
      ],
    },
    {
      id: "static-ip",
      text: "Static IP Address",
      status: "pending",
    },
  ]);

  const [prereqDraft, setPrereqDraft] = useState<PrerequisiteItem[]>([]);
  const [isCheckingAll, setIsCheckingAll] = useState(false);
  const [filePresent, setFilePresent] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [checking, setChecking] = useState(false);

  // Add state for number of servers and slide animation
  const [numServers, setNumServers] = useState(2);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState("next");

  useEffect(() => {
    setHasChecked(false);
    setPrerequisites((prev) =>
      prev.map((item) => ({
        ...item,
        status: "pending",
        details: undefined,
        children: item.children?.map((child) => ({
          ...child,
          status: "pending",
          details: undefined,
        })),
      })),
    );
  }, []);

  // When opening the edit dialog, copy prerequisites to prereqDraft
  useEffect(() => {
    if (editDialogOpen) {
      setPrereqDraft(prerequisites.map((item) => ({ ...item })));
    }
  }, [editDialogOpen]);

  // On initial load, do not show details, just pending
  // When button is clicked, fetch and show details
  const fetchPrereqStatus = () => {
    setChecking(true);
    setHasChecked(false);
    setTimeout(() => {
      setChecking(false);
      setHasChecked(true);
      // Set all prerequisites and their children to 'success' for demo/testing
      setPrerequisites((prev) =>
        prev.map((item) => ({
          ...item,
          status: "success",
          children: item.children
            ? item.children.map((child) => ({ ...child, status: "success" }))
            : undefined,
        })),
      );
    }, 3500);
  };

  const getSuccessMessage = (id: string) => {
    const messages: Record<string, string> = {
      "failover-license": "Valid Enterprise license with failover capabilities",
      "remote-db": "Database server accessible and ready for replication",
      "mail-server": "Mail server configured and reachable",
      "patch-store": "Patch repository synchronized and accessible",
      "software-repository": "Software packages repository connected",
      "static-ip": "Static IP configuration validated",
    };
    return messages[id] || "Check completed successfully";
  };

  const allCompleted = prerequisites.every(
    (item) =>
      item.status === "success" &&
      (!item.children ||
        item.children.every((child) => child.status === "success")),
  );

  const anyChecking = prerequisites.some(
    (item) =>
      item.status === "checking" ||
      (item.children &&
        item.children.some((child) => child.status === "checking")),
  );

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

      // Check if IPs are valid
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

      // Apply subnet mask to both IPs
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
    formData.primaryServerIP,
    formData.secondaryServerIP,
  );
  const hasValidIPs = formData.primaryServerIP && formData.secondaryServerIP;

  // Auto-detection and forced switching logic
  React.useEffect(() => {
    if (hasValidIPs) {
      const actuallyInSameSubnet = detectSubnet;

      if (subnetConfiguration === "different" && actuallyInSameSubnet) {
        // Force switch to same subnet
        setSubnetConfiguration("same");
        setAutoSwitchMessage(
          "Auto-switched to 'Same Subnet' - IPs are in the same subnet (192.168.1.x)",
        );
        setTimeout(() => setAutoSwitchMessage(null), 5000);
      } else if (subnetConfiguration === "same" && !actuallyInSameSubnet) {
        // Force switch to different subnet
        setSubnetConfiguration("different");
        setAutoSwitchMessage(
          "Auto-switched to 'Different Subnet' - IPs are in different subnets",
        );
        setTimeout(() => setAutoSwitchMessage(null), 5000);
        // Clear virtual IP when switching to different subnet
        setFormData((prev) => ({ ...prev, virtualIP: "" }));
      } else {
        setAutoSwitchMessage(null);
      }
    }
  }, [formData.primaryServerIP, formData.secondaryServerIP, hasValidIPs]);

  const checkIPAvailability = (ip: string) => {
    if (ip && usedIPs.includes(ip)) {
      setIpAvailabilityMessage(
        `IP ${ip} is already used. Kindly input another IP.`,
      );
      return false;
    }
    setIpAvailabilityMessage(null);
    return true;
  };

  const handleSecondaryIPChange = (value: string) => {
    setFormData({ ...formData, secondaryServerIP: value });
    // Auto-detection will be triggered by useEffect above
  };

  const handleVirtualIPChange = (value: string) => {
    setFormData({ ...formData, virtualIP: value });
    checkIPAvailability(value);
  };

  const handleSubnetConfigChange = (config: "same" | "different") => {
    // Prevent changes if both IPs are entered
    if (formData.primaryServerIP && formData.secondaryServerIP) {
      return;
    }

    setSubnetConfiguration(config);
    setAutoSwitchMessage(null);
    // Clear virtual IP when switching to different subnet
    if (config === "different") {
      setFormData((prev) => ({ ...prev, virtualIP: "" }));
      setIpAvailabilityMessage(null);
    }
  };

  const isNetworkConfigLocked = !!(
    formData.primaryServerIP && formData.secondaryServerIP
  );

  // Update steps array to place Validate Architecture before Configure Failover
  const steps = [
    { id: 1, title: "Prerequisites", icon: <Info className="w-5 h-5" /> },
    {
      id: 2,
      title: "Validate Architecture",
      icon: <Network className="w-5 h-5" />,
    },
    {
      id: 3,
      title: "Configure Failover",
      icon: <Settings className="w-5 h-5" />,
    },
    { id: 4, title: "Activate Failover", icon: <Play className="w-5 h-5" /> },
  ];

  const renderStepIndicator = () => (
    <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-8 border-b border-blue-100 shadow-sm">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex items-center relative">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold shadow-xl transition-all duration-300 ${
                      currentStep === step.id
                        ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white ring-4 ring-blue-200/50 transform scale-110 shadow-blue-300/50"
                        : currentStep > step.id
                          ? "bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-emerald-300/50"
                          : "bg-white text-gray-400 border-2 border-gray-300 shadow-gray-200/50"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <div
                        className={`flex items-center justify-center w-6 h-6 rounded-full ${
                          currentStep === step.id
                            ? "bg-white text-blue-600"
                            : ""
                        }`}
                      >
                        {step.id}
                      </div>
                    )}
                  </div>
                  <div className="mt-3 text-center">
                    <span
                      className={`text-sm font-semibold block ${
                        currentStep >= step.id
                          ? "text-gray-900"
                          : "text-gray-500"
                      }`}
                    >
                      {step.title}
                    </span>
                    {currentStep === step.id && (
                      <div className="mt-1 h-1 w-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mx-auto" />
                    )}
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 mx-8 relative">
                  <div className="absolute top-6 left-0 right-0 flex items-center">
                    <div
                      className={`h-1 rounded-full transition-all duration-500 ${
                        currentStep > step.id
                          ? "bg-gradient-to-r from-green-400 to-emerald-500 w-full"
                          : "bg-gray-300 w-full"
                      }`}
                    >
                      {currentStep > step.id && (
                        <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse" />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Description */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            {currentStep === 1 &&
              "Verify all system requirements before proceeding with failover configuration"}
            {currentStep === 2 &&
              "Review the failover architecture below to ensure your setup matches the recommended design."}
            {currentStep === 3 &&
              "Configure network settings and server parameters for failover setup"}
            {currentStep === 4 &&
              "Complete the activation process to enable failover functionality"}
          </p>
        </div>
      </div>
    </div>
  );

  const renderPrerequisitesStep = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full">
      <div className="w-full max-w-2xl">
        {" "}
        {/* Increased max width for wider cards */}
        <div className="grid gap-4 mb-6">
          {" "}
          {/* Reduced gap between cards */}
          {prerequisites.map((item) => {
            const isMailServer = item.id === "mail-server";
            const isRemoteDb = item.id === "remote-db";
            const isRemoteRepos = item.id === "remote-repositories";
            const isStaticIp = item.id === "static-ip";
            const isPatchRepo = item.id === "patch-store";
            const isSoftwareRepo = item.id === "software-repository";
            const isFailed = hasChecked && item.status === "pending";
            const isSuccess = item.status === "success";
            const isChecking = item.status === "checking";
            const isPending = !isSuccess && !isFailed && !isChecking;
            let borderColor = "border-gray-200";
            if (isSuccess) borderColor = "border-l-4 border-green-500";
            else if (isFailed) borderColor = "border-l-4 border-red-500";
            else if (isChecking) borderColor = "border-l-4 border-blue-400";
            else borderColor = "border-l-4 border-gray-300";
            if (checking) {
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-lg p-3 shadow flex items-center gap-3 border-l-4 border-blue-400 mb-2 animate-pulse min-w-[420px] max-w-full"
                >
                  <div className="w-7 h-7 rounded-full flex items-center justify-center bg-blue-100 text-blue-600">
                    <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-base text-blue-700">
                      {item.text}
                    </h4>
                    <span className="text-xs text-blue-500">Checking...</span>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={item.id}
                className={`bg-white rounded-lg p-3 shadow transition-shadow duration-200 ${borderColor} hover:shadow-md flex flex-col gap-1 min-w-[420px] max-w-full`}
                style={{ borderLeftWidth: 4 }}
              >
                <div className="flex items-center gap-3 mb-1">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-base ${
                      isSuccess
                        ? "bg-green-100 text-green-600"
                        : isChecking
                          ? "bg-blue-100 text-blue-600 animate-pulse"
                          : isFailed
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {isSuccess && <CheckCircle className="w-4 h-4" />}
                    {isChecking && (
                      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    )}
                    {isFailed && <XCircle className="w-4 h-4" />}
                    {isPending && (
                      <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4
                      className={`font-semibold text-base ${isFailed ? "text-red-700" : "text-gray-900"}`}
                    >
                      {item.text}
                    </h4>
                    {/* Only show the animated Configure Now button for any failed prerequisite, once per card */}

                    {/* Only render custom children for remote-repositories, not as separate cards */}
                    {item.id === "remote-repositories" && item.children && (
                      <div className="ml-8 mt-2 space-y-2">
                        {item.children.map((child) => {
                          const childFailed =
                            hasChecked && child.status === "pending";
                          const isPatchRepoChild = child.id === "patch-store";
                          const isSoftwareRepoChild =
                            child.id === "software-repository";
                          return (
                            <div
                              key={child.id}
                              className="flex items-center gap-2 p-2 rounded-lg border-l-2 border-gray-200 bg-gray-50"
                              style={{ borderLeftWidth: 3 }}
                            >
                              <span
                                className={`text-xs flex-1 ${childFailed ? "text-red-700 font-semibold" : "text-gray-700"}`}
                              >
                                {child.text}
                              </span>
                              {isPatchRepoChild && childFailed && (
                                <span className="text-blue-600 text-xs">
                                  Kindly show the patch repository location.
                                </span>
                              )}
                              {isSoftwareRepoChild && childFailed && (
                                <span className="text-blue-600 text-xs">
                                  Kindly show the short repository location.
                                </span>
                              )}
                              {child.status === "success" && (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {/* Custom details for failover license */}
                    {item.id === "failover-license" && isFailed && (
                      <span className="text-red-600 text-xs ml-2">
                        License is not valid for failover.
                      </span>
                    )}
                    {item.details &&
                      !isMailServer &&
                      !isRemoteDb &&
                      !isRemoteRepos &&
                      !isStaticIp &&
                      item.id !== "failover-license" && (
                        <p
                          className={`text-sm mt-0.5 ${isFailed ? "text-red-600 font-semibold" : isSuccess ? "text-green-600" : "text-gray-600"}`}
                        >
                          {item.details}
                        </p>
                      )}
                  </div>
                  {isSuccess && (
                    <div className="px-3 py-0.5 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Verified
                    </div>
                  )}
                  {isChecking && (
                    <div className="px-3 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs font-medium animate-pulse">
                      Checking...
                    </div>
                  )}
                  {isFailed && (
                    <button
                      className="group relative flex items-center overflow-hidden bg-blue-600 text-white rounded-full transition-all duration-300 h-9 w-9 hover:w-40 shadow-md"
                      onClick={() => {
                        if (item.id === "mail-server") setMailDialogOpen(true);
                        else if (item.id === "remote-repositories")
                          setRepoDialogOpen(true);
                      }}
                    >
                      <span className="flex items-center justify-center w-9 h-9">
                        <ChevronRight className="w-5 h-5" />
                      </span>
                      <span className="absolute left-10 opacity-0 group-hover:opacity-100 group-hover:relative group-hover:left-0 transition-all duration-300 whitespace-nowrap font-semibold text-sm">
                        Configure Now
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* Single Check Button and Success Banner Row */}
        <div className="flex items-center justify-end gap-2 mt-4 flex-nowrap">
          {" "}
          {/* align right, minimal gap, no wrap */}
          {allCompleted && (
            <>
              <div
                className="flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg min-w-0 font-semibold text-base"
                style={{ height: 44, width: 240 }}
              >
                <span className="flex items-center justify-center mr-3">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                </span>
                <span className="truncate">All prerequisites passed</span>
              </div>
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-all duration-200 flex items-center gap-2"
                style={{ height: 44, minWidth: 110 }}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
          {!allCompleted && (
            <button
              onClick={fetchPrereqStatus}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              style={{ height: 44, minWidth: 110 }}
              disabled={checking}
            >
              {checking && (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              )}
              <Play className="w-4 h-4" />
              Check All
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // Dynamic activation steps based on number of servers
  const getActivationSteps = () => {
    const steps = [];

    // Add multiple "Run Integration exe" steps based on server count
    if (numServers >= 3) {
      const serverIPs = [
        formData.secondaryServerIP || "192.168.1.101",
        formData.server3IP || "192.168.1.102",
        formData.server4IP || "192.168.1.103",
      ];

      for (let i = 1; i <= (numServers === 3 ? 2 : 3); i++) {
        const serverIP = serverIPs[i - 1];
        steps.push({
          id: i,
          title: `Run exe on ${serverIP}`,
          description: `Integration executable on ${i === 1 ? "secondary" : i === 2 ? "disaster recovery" : "disaster recovery 2"} server`,
          status: "pending" as
            | "pending"
            | "running"
            | "completed"
            | "pulling"
            | "success",
          icon: <Play className="w-5 h-5" />,
          serverIP: serverIP,
        });
      }
    } else {
      // For 2 servers, use secondary server IP
      const serverIP = formData.secondaryServerIP || "192.168.1.101";
      steps.push({
        id: 1,
        title: `Run exe on ${serverIP}`,
        description: "Integration executable on failover server",
        status: "pending" as
          | "pending"
          | "running"
          | "completed"
          | "pulling"
          | "success",
        icon: <Play className="w-5 h-5" />,
        serverIP: serverIP,
      });
    }

    // Add multiple "Pull server files from primary" steps based on server count
    if (numServers >= 3) {
      const serverIPs = [
        formData.secondaryServerIP || "192.168.1.101",
        formData.server3IP || "192.168.1.102",
        formData.server4IP || "192.168.1.103",
      ];

      for (let i = 1; i <= (numServers === 3 ? 2 : 3); i++) {
        const serverIP = serverIPs[i - 1];
        const pullStepId = steps.length + 1;
        steps.push({
          id: pullStepId,
          title: `Pull files by ${serverIP}`,
          description: `Downloading configuration and data files from primary server`,
          status: "pending" as
            | "pending"
            | "running"
            | "completed"
            | "pulling"
            | "success",
          icon: <FolderOpen className="w-5 h-5" />,
          serverIP: serverIP,
        });
      }
    } else {
      // For 2 servers, use secondary server IP
      const serverIP = formData.secondaryServerIP || "192.168.1.101";
      const pullStepId = steps.length + 1;
      steps.push({
        id: pullStepId,
        title: `Pull files by ${serverIP}`,
        description: "Downloading configuration and data files from primary server",
        status: "pending" as
          | "pending"
          | "running"
          | "completed"
          | "pulling"
          | "success",
        icon: <FolderOpen className="w-5 h-5" />,
        serverIP: serverIP,
      });
    }

    // Add "Secondary server status" step (common for all configurations)
    const statusStepId = steps.length + 1;
    steps.push({
      id: statusStepId,
      title: "Secondary server status",
      description:
        "Starting server and waiting for agents to update their details",
      status: "pending" as
        | "pending"
        | "running"
        | "completed"
        | "pulling"
        | "success",
      icon: <CheckCircle className="w-5 h-5" />,
    });

    return steps;
  };

  const renderConfigureStep = () => (
    <div
      className={`p-6 flex flex-col items-center justify-center min-h-[70vh] w-full transition-all duration-300 ${isSliding ? (slideDirection === "next" ? "transform translate-x-full opacity-0" : "transform -translate-x-full opacity-0") : "transform translate-x-0 opacity-100"}`}
    >
      <div className="max-w-6xl w-full">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Configure Failover
            </h2>
            <p className="text-sm text-gray-600">
              Configure server settings and virtual IPs for your failover setup.
            </p>
          </div>
          <button className="flex items-center gap-2 text-tool-blue hover:text-blue-700">
            <Info className="w-4 h-4" />
            Failover Configuration Guide
          </button>
        </div>

        {/* Architecture Diagram with Integrated Inputs */}
        <div
          className={`mb-8 ${numServers === 2 ? "flex gap-8 items-start" : ""}`}
        >
          <div
            className={`bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-blue-200 ${numServers === 2 ? "flex-1" : ""}`}
          >
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Failover Architecture Configuration
              </h3>
              <p className="text-gray-600">
                Enter IP addresses and FQDNs for each server in your{" "}
                {numServers}-server configuration
              </p>
            </div>

            {/* Dynamic diagram layout */}
            <div className="flex flex-col items-center gap-8">
              {/* Server Groups */}
              <div
                className={`flex justify-center ${subnetConfiguration === "different" ? "flex-col gap-8" : "gap-12"}`}
              >
                {subnetConfiguration === "different" ? (
                  <>
                    {/* Group 1 - Primary Server Only */}
                    <div className="relative w-full max-w-md">
                      <div className="absolute -inset-4 border-2 border-dashed border-green-300 rounded-xl bg-green-50/30">
                        <div className="absolute -top-3 left-4 bg-green-100 px-3 py-1 rounded-full text-xs font-semibold text-green-700">
                          Primary Group
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl border-2 border-green-200 p-6 shadow-lg">
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-md mb-3 relative">
                            <Monitor className="w-8 h-8 text-white" />
                            <div className="absolute top-1 right-1 w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></div>
                          </div>
                          <span className="font-bold text-sm text-center mb-3">
                            Primary Server
                          </span>
                          <div className="w-full space-y-2">
                            <input
                              type="text"
                              placeholder="IP Address"
                              value={formData.primaryServerIP}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  primaryServerIP: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <input
                              type="text"
                              placeholder="FQDN"
                              value={formData.primaryFQDN}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  primaryFQDN: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Group 2 - Secondary Server Only */}
                    <div className="relative w-full max-w-md">
                      <div className="absolute -inset-4 border-2 border-dashed border-orange-300 rounded-xl bg-orange-50/30">
                        <div className="absolute -top-3 left-4 bg-orange-100 px-3 py-1 rounded-full text-xs font-semibold text-orange-700">
                          Secondary Group
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl border-2 border-orange-200 p-6 shadow-lg">
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md mb-3">
                            <Monitor className="w-8 h-8 text-white" />
                          </div>
                          <span className="font-bold text-sm text-center mb-3">
                            Secondary Server
                          </span>
                          <div className="w-full space-y-2">
                            <input
                              type="text"
                              placeholder="IP Address"
                              value={formData.secondaryServerIP}
                              onChange={(e) =>
                                handleSecondaryIPChange(e.target.value)
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <input
                              type="text"
                              placeholder="FQDN"
                              value={formData.secondaryFQDN}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  secondaryFQDN: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Same Subnet - Single Group */
                  <div className="relative">
                    {/* Virtual IP 1 Group Box */}
                    <div className="absolute -inset-4 border-2 border-dashed border-purple-300 rounded-xl bg-purple-50/30">
                      <div className="absolute -top-3 left-4 bg-purple-100 px-3 py-1 rounded-full text-xs font-semibold text-purple-700">
                        Virtual IP 1 Group
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border-2 border-blue-200 p-6 shadow-lg min-w-[320px]">
                      <div className="space-y-6">
                        {/* Primary Server */}
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-md mb-3">
                            <Monitor className="w-8 h-8 text-white" />
                            <div className="absolute top-1 right-1 w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></div>
                          </div>
                          <span className="font-bold text-sm text-center mb-3">
                            Primary Server
                          </span>
                          <div className="w-full space-y-2">
                            <input
                              type="text"
                              placeholder="IP Address"
                              value={formData.primaryServerIP}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  primaryServerIP: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <input
                              type="text"
                              placeholder="FQDN"
                              value={formData.primaryFQDN}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  primaryFQDN: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                          </div>
                        </div>

                        {/* Secondary Server */}
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md mb-3">
                            <Monitor className="w-8 h-8 text-white" />
                          </div>
                          <span className="font-bold text-sm text-center mb-3">
                            Secondary Server
                          </span>
                          <div className="w-full space-y-2">
                            <input
                              type="text"
                              placeholder="IP Address"
                              value={formData.secondaryServerIP}
                              onChange={(e) =>
                                handleSecondaryIPChange(e.target.value)
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                            <input
                              type="text"
                              placeholder="FQDN"
                              value={formData.secondaryFQDN}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  secondaryFQDN: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Virtual IP 1 Input */}
                    {numServers >= 2 && subnetConfiguration === "same" && (
                      <div className="mt-4 bg-purple-100 border border-purple-300 rounded-lg p-3">
                        <label className="block text-xs font-medium text-purple-800 mb-1">
                          Virtual IP 1
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., 192.168.1.150"
                          value={formData.virtualIP}
                          onChange={(e) =>
                            handleVirtualIPChange(e.target.value)
                          }
                          className="w-full px-3 py-2 text-xs border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Server Group 2 - Third & Fourth (for 3+ servers) */}
                {numServers >= 3 && (
                  <div className="relative">
                    {/* Virtual IP 2 Group Box */}
                    <div className="absolute -inset-4 border-2 border-dashed border-indigo-300 rounded-xl bg-indigo-50/30">
                      <div className="absolute -top-3 left-4 bg-indigo-100 px-3 py-1 rounded-full text-xs font-semibold text-indigo-700">
                        Virtual IP 2 Group
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border-2 border-blue-200 p-6 shadow-lg min-w-[320px]">
                      <div className="space-y-6">
                        {/* Third Server */}
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-md mb-3">
                            <Monitor className="w-8 h-8 text-white" />
                          </div>
                          <span className="font-bold text-sm text-center mb-3">
                            {numServers === 3
                              ? "Disaster Recovery Server"
                              : "Disaster Recovery Server 1"}
                          </span>
                          <div className="w-full space-y-2">
                            <input
                              type="text"
                              placeholder="IP Address"
                              value={formData.server3IP}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  server3IP: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <input
                              type="text"
                              placeholder="FQDN"
                              value={formData.server3FQDN}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  server3FQDN: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>

                        {/* Fourth Server (for 4 servers) */}
                        {numServers >= 4 && (
                          <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl flex items-center justify-center shadow-md mb-3">
                              <Monitor className="w-8 h-8 text-white" />
                            </div>
                            <span className="font-bold text-sm text-center mb-3">
                              Disaster Recovery Server 2
                            </span>
                            <div className="w-full space-y-2">
                              <input
                                type="text"
                                placeholder="IP Address"
                                value={formData.server4IP}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    server4IP: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                              />
                              <input
                                type="text"
                                placeholder="FQDN"
                                value={formData.server4FQDN}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    server4FQDN: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Virtual IP 2 Input */}
                    <div className="mt-4 bg-indigo-100 border border-indigo-300 rounded-lg p-3">
                      <label className="block text-xs font-medium text-indigo-800 mb-1">
                        Virtual IP 2
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.151"
                        value={formData.virtualIP2}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            virtualIP2: e.target.value,
                          });
                          checkIPAvailability(e.target.value);
                        }}
                        className="w-full px-3 py-2 text-xs border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Connection indicators to database and repository */}
              <div className="flex flex-col items-center gap-4">
                <div className="flex gap-4">
                  <div className="w-16 h-0.5 bg-purple-400"></div>
                  <div className="w-16 h-0.5 bg-orange-400"></div>
                </div>
                <div className="text-xs text-gray-600">
                  Connected to shared resources
                </div>

                {/* Database and Repository */}
                <div className="flex gap-8">
                  <div className="w-24 h-16 bg-gradient-to-br from-purple-100 to-purple-200 border border-purple-300 rounded-lg flex flex-col items-center justify-center shadow-sm">
                    <Database className="w-4 h-4 text-purple-600 mb-1" />
                    <span className="text-xs font-medium text-purple-800">
                      Database
                    </span>
                  </div>
                  <div className="w-24 h-16 bg-gradient-to-br from-orange-100 to-orange-200 border border-orange-300 rounded-lg flex flex-col items-center justify-center shadow-sm">
                    <FolderOpen className="w-4 h-4 text-orange-600 mb-1" />
                    <span className="text-xs font-medium text-orange-800">
                      Repository
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Network Configuration - Right side for 2 servers */}
          {numServers === 2 && (
            <div className="w-96 space-y-6">
              {/* Server Count Display */}
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {numServers} Server Configuration
                    </h3>
                    <p className="text-sm text-gray-600">
                      Basic failover setup with primary and secondary servers
                    </p>
                  </div>
                </div>
              </div>

              {/* Subnet Configuration Selector */}
              <div
                className={`border rounded-xl p-6 transition-all duration-300 ${
                  isNetworkConfigLocked
                    ? "bg-gray-50 border-gray-300"
                    : "bg-blue-50 border-blue-200"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3
                    className={`text-lg font-semibold flex items-center gap-2 ${
                      isNetworkConfigLocked ? "text-gray-500" : "text-gray-900"
                    }`}
                  >
                    <Network
                      className={`w-5 h-5 ${
                        isNetworkConfigLocked
                          ? "text-gray-400"
                          : "text-blue-600"
                      }`}
                    />
                    Network Configuration
                  </h3>
                  {isNetworkConfigLocked && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <AlertCircle className="w-4 h-4" />
                      Locked
                    </div>
                  )}
                </div>

                {isNetworkConfigLocked && (
                  <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Info className="w-4 h-4 text-blue-600" />
                      <span className="text-blue-800 text-sm font-medium">
                        Auto-determined based on IP addresses
                      </span>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <button
                    onClick={() => handleSubnetConfigChange("same")}
                    disabled={isNetworkConfigLocked}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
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
                      Both servers in same network. Requires Virtual IP.
                    </p>
                  </button>

                  <button
                    onClick={() => handleSubnetConfigChange("different")}
                    disabled={isNetworkConfigLocked}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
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
              </div>

              {/* Auto-switch notification - compact version for sidebar */}
              {autoSwitchMessage && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 animate-pulse">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    <span className="text-yellow-800 font-medium text-sm">
                      Auto-Detection
                    </span>
                  </div>
                  <p className="text-yellow-700 text-xs">{autoSwitchMessage}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex justify-center gap-8 items-start w-full">
          <div className="flex-1">
            <div className="space-y-6">
              {/* Server Count Display - only show for 3+ servers */}
              {numServers >= 3 && (
                <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Monitor className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {numServers} Server Configuration
                      </h3>
                      <p className="text-sm text-gray-600">
                        {numServers === 3 &&
                          "Enhanced setup with one disaster recovery server"}
                        {numServers === 4 &&
                          "Enterprise-grade setup with two disaster recovery servers"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Info box for 3+ servers */}
              {numServers >= 3 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-green-600" />
                    <span className="text-green-800 font-medium">
                      Multi-Server Configuration
                    </span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">
                    {numServers === 3 &&
                      "With 3 servers, you'll need 2 virtual IPs for load balancing and failover management."}
                    {numServers === 4 &&
                      "With 4 servers, you'll need 2 virtual IPs for advanced load balancing and disaster recovery."}
                  </p>
                </div>
              )}

              {/* Dynamic server input fields based on selected server count */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Primary Server */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Server IP *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 192.168.1.100"
                    value={formData.primaryServerIP}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        primaryServerIP: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Server FQDN *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., primary.company.com"
                    value={formData.primaryFQDN}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryFQDN: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                  />
                </div>

                {/* Secondary Server */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secondary Server IP *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 192.168.1.101"
                    value={formData.secondaryServerIP}
                    onChange={(e) => handleSecondaryIPChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secondary Server FQDN *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., secondary.company.com"
                    value={formData.secondaryFQDN}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        secondaryFQDN: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                  />
                </div>

                {/* Third Server (for 3+ servers) */}
                {numServers >= 3 && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Third Server IP *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.102"
                        value={formData.server3IP}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            server3IP: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Third Server FQDN *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., third.company.com"
                        value={formData.server3FQDN}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            server3FQDN: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                      />
                    </div>
                  </>
                )}

                {/* Fourth Server (for 4 servers) */}
                {numServers >= 4 && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fourth Server IP *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.103"
                        value={formData.server4IP}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            server4IP: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fourth Server FQDN *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., fourth.company.com"
                        value={formData.server4FQDN}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            server4FQDN: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                      />
                    </div>
                  </>
                )}

                {/* Virtual IP fields */}
                {numServers === 2 && subnetConfiguration === "same" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Virtual IP *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.150"
                        value={formData.virtualIP}
                        onChange={(e) => handleVirtualIPChange(e.target.value)}
                        className={`w-full px-3 py-2 pr-8 border rounded-md focus:outline-none focus:ring-2 focus:border-transparent ${
                          ipAvailabilityMessage
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:ring-tool-blue"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, virtualIP: "" });
                          setIpAvailabilityMessage(null);
                        }}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    {ipAvailabilityMessage && (
                      <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-red-500" />
                          <span className="text-red-700 text-sm font-medium">
                            {ipAvailabilityMessage}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Two Virtual IPs for 3+ servers */}
                {numServers >= 3 && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Virtual IP 1 *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.150"
                        value={formData.virtualIP}
                        onChange={(e) => handleVirtualIPChange(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Virtual IP 2 *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 192.168.1.151"
                        value={formData.virtualIP2}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            virtualIP2: e.target.value,
                          });
                          checkIPAvailability(e.target.value);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                      />
                    </div>
                  </>
                )}

                {/* Email Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="admin@company.com"
                    value={formData.emailAddress}
                    onChange={(e) =>
                      setFormData({ ...formData, emailAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const [activationSteps, setActivationSteps] = useState(getActivationSteps());

  // Update activation steps when number of servers changes
  React.useEffect(() => {
    setActivationSteps(getActivationSteps());
  }, [numServers]);

  const [integrationMessage, setIntegrationMessage] = useState<string>("");
  const [showActionRequired, setShowActionRequired] = useState(false);
  const [actionCompleted, setActionCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPulling, setShowPulling] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [pullProgressMap, setPullProgressMap] = useState<Record<number, number>>({});
  const [agentUpdateProgress, setAgentUpdateProgress] = useState(0);
  const [totalAgents] = useState(245);
  const [updatedAgents, setUpdatedAgents] = useState(0);
  const [zombieAgents, setZombieAgents] = useState(12);
  const [showIgnoreZombies, setShowIgnoreZombies] = useState(false);
  const [showContinueConfirm, setShowContinueConfirm] = useState(false);
  const [serverPhase, setServerPhase] = useState<
    "starting" | "waiting-agents" | "completed"
  >("starting");

  const [activationStarted, setActivationStarted] = useState(false);
  const [runExeStarted, setRunExeStarted] = useState(false);

  const handleIgnoreZombieAgents = () => {
    setShowIgnoreZombies(false);
    const steps = getActivationSteps();
    const firstIntegrationStep = steps.find((step) =>
      step.title.includes("Run Integration exe"),
    );
    if (firstIntegrationStep) {
      setActivationSteps((prev) =>
        prev.map((step) =>
          step.id === firstIntegrationStep.id
            ? { ...step, status: "completed" }
            : step,
        ),
      );
    }
  };

  const handleContinueConfirm = () => {
    setShowContinueConfirm(false);
    setServerPhase("completed");
    const steps = getActivationSteps();
    const statusStep = steps.find((step) =>
      step.title.includes("Secondary server status"),
    );
    if (statusStep) {
      setActivationSteps((prev) =>
        prev.map((step) =>
          step.id === statusStep.id ? { ...step, status: "completed" } : step,
        ),
      );
    }
    setShowDashboard(true);
  };

  const startRunExeSequence = async () => {
    setRunExeStarted(true);
    const steps = getActivationSteps();
    const integrationSteps = steps.filter((step) =>
      step.title.includes("Run exe on"),
    );

    // After 2 seconds, change all to running
    setTimeout(() => {
      setActivationSteps((prev) =>
        prev.map((step) =>
          integrationSteps.some((intStep) => intStep.id === step.id)
            ? { ...step, status: "running" }
            : step,
        ),
      );
    }, 2000);

    // After 4 seconds total, change all to completed
    setTimeout(() => {
      setActivationSteps((prev) =>
        prev.map((step) =>
          integrationSteps.some((intStep) => intStep.id === step.id)
            ? { ...step, status: "completed" }
            : step,
        ),
      );
    }, 4000);
  };

  const startActivationProcess = async () => {
    setActivationStarted(true);
    const steps = getActivationSteps();
    const integrationSteps = steps.filter((step) =>
      step.title.includes("Run Integration exe"),
    );
    const pullSteps = steps.filter((step) =>
      step.title.includes("Pull files by"),
    );
    const statusStep = steps.find((step) =>
      step.title.includes("Secondary server status"),
    );

    // Start all Run Integration exe steps in parallel
    if (integrationSteps.length > 0) {
      // Start all integration steps at once
      setActivationSteps((prev) =>
        prev.map((step) =>
          integrationSteps.some((intStep) => intStep.id === step.id)
            ? { ...step, status: "running" }
            : step,
        ),
      );

      // Show action required for first integration step only
      setShowActionRequired(true);

      // Wait for integration process
      await new Promise((resolve) => setTimeout(resolve, 8000));

      setActionCompleted(true);

      // Complete all integration steps at once
      setActivationSteps((prev) =>
        prev.map((step) =>
          integrationSteps.some((intStep) => intStep.id === step.id)
            ? { ...step, status: "completed" }
            : step,
        ),
      );
    }

    // Pull server files from primary steps - Sequential start with delays
    if (pullSteps.length > 0) {
      // Start pull steps sequentially with delays
      const pullDelays = [2000, 5000, 7000]; // 2s, 5s, 7s delays

      pullSteps.forEach((pullStep, index) => {
        setTimeout(() => {
          // Start this specific pull step
          setActivationSteps((prev) =>
            prev.map((step) =>
              step.id === pullStep.id ? { ...step, status: "running" } : step,
            ),
          );

          // Animate individual progress for this pull step
          setPullProgressMap((prev) => ({ ...prev, [pullStep.id]: 0 }));
          const individualProgressInterval = setInterval(() => {
            setPullProgressMap((prev) => {
              const currentProgress = prev[pullStep.id] || 0;
              if (currentProgress >= 100) {
                clearInterval(individualProgressInterval);
                return prev;
              }
              return { ...prev, [pullStep.id]: currentProgress + 2.5 };
            });
          }, 100); // Updates every 100ms to reach 100% in 4 seconds

          // Complete this pull step after 4 seconds
          setTimeout(() => {
            setPullProgressMap((prev) => ({ ...prev, [pullStep.id]: 100 }));
            setActivationSteps((prev) =>
              prev.map((step) =>
                step.id === pullStep.id ? { ...step, status: "completed" } : step,
              ),
            );
            clearInterval(individualProgressInterval);
          }, 4000);
        }, pullDelays[index] || (index + 1) * 2000); // Use predefined delays or fallback
      });

      // Animate progress bar from 0% to 100%
      setProgressPercentage(0);
      const progressInterval = setInterval(() => {
        setProgressPercentage((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 1;
        });
      }, 100); // Slower progress to accommodate sequential timing

      // Wait for all pull operations to complete (max delay + 4s execution time)
      const maxDelay = Math.max(...pullDelays.slice(0, pullSteps.length));
      await new Promise((resolve) => setTimeout(resolve, maxDelay + 4000));
    }

    // Secondary server status step
    if (statusStep) {
      setActivationSteps((prev) =>
        prev.map((step) =>
          step.id === statusStep.id ? { ...step, status: "running" } : step,
        ),
      );
      setServerPhase("starting");

      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Now wait for agents to update
      setServerPhase("waiting-agents");

      // Simulate agent updates over time
      setAgentUpdateProgress(0);
      setUpdatedAgents(0);
      const agentUpdateInterval = setInterval(() => {
        setUpdatedAgents((prev) => {
          const increment = Math.floor(Math.random() * 8) + 2; // 2-9 agents per update
          const newCount = Math.min(
            prev + increment,
            totalAgents - zombieAgents,
          );
          const progressPercent =
            (newCount / (totalAgents - zombieAgents)) * 100;
          setAgentUpdateProgress(progressPercent);

          if (newCount >= totalAgents - zombieAgents) {
            clearInterval(agentUpdateInterval);
            setShowIgnoreZombies(true);
          }
          return newCount;
        });
      }, 800);

      await new Promise((resolve) => setTimeout(resolve, 12000));
      clearInterval(agentUpdateInterval);

      // Complete the step and show dashboard
      setServerPhase("completed");
      setActivationSteps((prev) =>
        prev.map((step) =>
          step.id === statusStep.id ? { ...step, status: "completed" } : step,
        ),
      );
      setShowDashboard(true);
    }

    setIntegrationMessage(
      "Failover activation completed successfully! Dashboard access granted.",
    );
  };

  React.useEffect(() => {
    if (currentStep === 4 && !activationStarted) {
      startActivationProcess();
    }
    if (currentStep === 4 && !runExeStarted) {
      startRunExeSequence();
    }
  }, [currentStep]);

  const renderActivateStep = () => (
    <div className="p-6 flex flex-col items-center justify-center min-h-[70vh] w-full">
      <div className="max-w-4xl w-full">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Activate Failover
            </h2>
            <p className="text-gray-600">
              Complete the failover activation process in three steps
            </p>
          </div>
          <button className="flex items-center gap-2 text-tool-blue hover:text-blue-700">
            <Info className="w-4 h-4" />
            Failover Configuration Guide
          </button>
        </div>

        <div className="space-y-4">
          {/* Group Run Integration exe steps horizontally */}
          {(() => {
            const integrationSteps = activationSteps.filter((step) =>
              step.title.includes("Run exe on"),
            );
            const pullSteps = activationSteps.filter((step) =>
              step.title.includes("Pull files by"),
            );
            const otherSteps = activationSteps.filter(
              (step) => !step.title.includes("Run exe on") && !step.title.includes("Pull files by"),
            );

            return (
              <>
                {/* Integration exe steps grouped horizontally */}
                {integrationSteps.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Run Integration exe
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Execute integration processes on all failover servers
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {integrationSteps.map((step, index) => (
                        <div
                          key={step.id}
                          className={`border-2 rounded-lg p-4 transition-all duration-300 ${
                            step.status === "completed"
                              ? "border-green-300 bg-green-50"
                              : step.status === "running"
                                ? "border-blue-300 bg-blue-50"
                                : "border-gray-300 bg-gray-50"
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Server IP and Icon */}
                            <div className="flex items-center gap-2">
                              <div className="scale-75 text-blue-600">
                                {step.icon}
                              </div>
                              <h4 className="text-sm font-semibold text-gray-900">
                                {step.title}
                              </h4>
                            </div>

                            {/* Status Indicator */}
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3 h-3 rounded-full ${
                                  step.status === "completed"
                                    ? "bg-green-500"
                                    : step.status === "running"
                                      ? "bg-blue-500 animate-pulse"
                                      : "bg-gray-400"
                                }`}
                              ></div>
                              <span
                                className={`text-xs font-medium ${
                                  step.status === "completed"
                                    ? "text-green-700"
                                    : step.status === "running"
                                      ? "text-blue-700"
                                      : "text-gray-600"
                                }`}
                              >
                                {step.status === "completed"
                                  ? "Completed"
                                  : step.status === "running"
                                    ? "Running..."
                                    : "Yet to run"}
                              </span>
                            </div>

                            {/* Progress Indicator */}
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-500 ${
                                  step.status === "completed"
                                    ? "bg-green-500 w-full"
                                    : step.status === "running"
                                      ? "bg-blue-500 w-1/2"
                                      : "bg-gray-400 w-0"
                                }`}
                              ></div>
                            </div>

                            <p className="text-gray-600 text-xs">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action Completed section */}
                    {integrationSteps.length > 0 && (
                      <div className="mt-4 border rounded-lg p-4 bg-green-50 border-green-200">
                        <div className="flex items-center gap-2 mb-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="font-medium text-green-800">
                            Action Completed
                          </span>
                        </div>
                        <p className="text-green-800 mb-3">
                          Download the integration exe and executed in each machines:
                        </p>
                        <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-sm">
                          .\IntegrateNode.exe
                        </div>
                      </div>
                    )}

                    {/* Action Required for Integration exe steps */}
                    {integrationSteps.some((step) => step.id === 1) &&
                      showActionRequired && (
                        <div
                          className={`mt-4 border rounded-lg p-4 transition-all duration-300 ${
                            actionCompleted
                              ? "bg-green-50 border-green-200"
                              : "bg-yellow-50 border-yellow-200"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-3">
                            {actionCompleted ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <AlertCircle className="w-5 h-5 text-yellow-600" />
                            )}
                            <span
                              className={`font-medium ${
                                actionCompleted
                                  ? "text-green-800"
                                  : "text-yellow-800"
                              }`}
                            >
                              {actionCompleted
                                ? "Action Completed"
                                : "Action Required"}
                            </span>
                          </div>
                          <p
                            className={`mb-3 ${
                              actionCompleted
                                ? "text-green-800"
                                : "text-yellow-800"
                            }`}
                          >
                            Please run the following command on{" "}
                            {numServers >= 3
                              ? "all failover servers"
                              : "your failover server"}
                            :
                          </p>
                          <div
                            className={`bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-sm ${
                              actionCompleted ? "opacity-60" : ""
                            }`}
                          >
                            .\IntegrateNode.exe
                          </div>
                          <p
                            className={`text-sm mt-2 ${
                              actionCompleted
                                ? "text-green-700"
                                : "text-yellow-700"
                            }`}
                          >
                            Execute this command from{" "}
                            {numServers >= 3
                              ? "each failover server's"
                              : "the failover server's"}{" "}
                            installation directory{" "}
                            {numServers >= 3 ? "simultaneously" : ""}
                          </p>
                        </div>
                      )}
                  </div>
                )}

                {/* Pull steps grouped horizontally */}
                {pullSteps.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Pull server files from primary
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Download configuration and data files from primary server to each failover server
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {pullSteps.map((step, index) => (
                        <div
                          key={step.id}
                          className={`border-2 rounded-lg p-4 transition-all duration-300 ${
                            step.status === "completed"
                              ? "border-green-300 bg-green-50"
                              : step.status === "running"
                                ? "border-blue-300 bg-blue-50"
                                : "border-gray-300 bg-gray-50"
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Server IP and Icon */}
                            <div className="flex items-center gap-2">
                              <div className="scale-75 text-purple-600">
                                {step.icon}
                              </div>
                              <h4 className="text-sm font-semibold text-gray-900">
                                {step.title}
                              </h4>
                            </div>

                            {/* Status Indicator */}
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3 h-3 rounded-full ${
                                  step.status === "completed"
                                    ? "bg-green-500"
                                    : step.status === "running"
                                      ? "bg-blue-500 animate-pulse"
                                      : "bg-gray-400"
                                }`}
                              ></div>
                              <span
                                className={`text-xs font-medium ${
                                  step.status === "completed"
                                    ? "text-green-700"
                                    : step.status === "running"
                                      ? "text-blue-700"
                                      : "text-gray-600"
                                }`}
                              >
                                {step.status === "completed"
                                  ? "Completed"
                                  : step.status === "running"
                                    ? "Pulling..."
                                    : "Pending"}
                              </span>
                            </div>

                            {/* Progress Indicator */}
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-300 ${
                                  step.status === "completed"
                                    ? "bg-green-500"
                                    : step.status === "running"
                                      ? "bg-blue-500"
                                      : "bg-gray-400"
                                }`}
                                style={{
                                  width: `${
                                    step.status === "completed"
                                      ? 100
                                      : step.status === "running"
                                        ? pullProgressMap[step.id] || 0
                                        : 0
                                  }%`,
                                }}
                              ></div>
                            </div>

                            {/* Progress Percentage */}
                            {step.status === "running" && (
                              <div className="text-xs text-blue-600 font-medium">
                                {Math.round(pullProgressMap[step.id] || 0)}% pulled
                              </div>
                            )}

                            <p className="text-gray-600 text-xs">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Other steps (Secondary server status) */}
                {otherSteps.map((step, index) => (
                  <div
                    key={step.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      {/* Step Number Circle */}
                      <div className="flex-shrink-0">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            step.status === "completed"
                              ? "bg-green-100 text-green-600"
                              : step.status === "running"
                                ? "bg-blue-100 text-blue-600"
                                : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {step.status === "running" ? (
                            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            step.id
                          )}
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <div className="scale-90 text-blue-600">
                            {step.icon}
                          </div>
                          <h3 className="text-base font-semibold text-gray-900">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 text-sm">
                          {step.description}
                        </p>

                        {/* Progress Bar for Pull server files step */}
                        {step.title.includes("Pull server files") &&
                          (step.status === "running" ||
                            step.status === "completed") && (
                            <div
                              className={`mt-3 rounded-lg p-4 ${
                                step.status === "completed"
                                  ? "bg-green-50 border border-green-200"
                                  : "bg-blue-50 border border-blue-200"
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-3">
                                {step.status === "running" ? (
                                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                )}
                                <span
                                  className={`font-medium ${
                                    step.status === "completed"
                                      ? "text-green-800"
                                      : "text-blue-800"
                                  }`}
                                >
                                  files are getting pulled by the secondary
                                </span>
                              </div>
                              <div className="mb-2">
                                <div
                                  className={`flex justify-between text-sm mb-1 ${
                                    step.status === "completed"
                                      ? "text-green-700"
                                      : "text-blue-700"
                                  }`}
                                >
                                  <span>Progress</span>
                                  <span>
                                    {step.status === "completed"
                                      ? "100"
                                      : progressPercentage}
                                    %
                                  </span>
                                </div>
                                <div
                                  className={`w-full rounded-full h-3 ${
                                    step.status === "completed"
                                      ? "bg-green-200"
                                      : "bg-blue-200"
                                  }`}
                                >
                                  <div
                                    className={`h-3 rounded-full transition-all duration-300 ease-out ${
                                      step.status === "completed"
                                        ? "bg-green-600"
                                        : "bg-blue-600"
                                    }`}
                                    style={{
                                      width: `${step.status === "completed" ? "100" : progressPercentage}%`,
                                    }}
                                  ></div>
                                </div>
                              </div>
                              <p
                                className={`text-sm ${
                                  step.status === "completed"
                                    ? "text-green-700"
                                    : "text-blue-700"
                                }`}
                              >
                                Transferring configuration files and data from
                                192.168.1.10
                              </p>
                            </div>
                          )}

                        {/* Server Status and Agent Update for Secondary server status step */}
                        {step.title.includes("Secondary server status") &&
                          (step.status === "running" ||
                            step.status === "completed") && (
                            <div
                              className={`mt-3 rounded-lg p-4 ${
                                step.status === "completed"
                                  ? "bg-green-50 border border-green-200"
                                  : "bg-blue-50 border border-blue-200"
                              }`}
                            >
                              {/* Server Starting Phase */}
                              {serverPhase === "starting" && (
                                <>
                                  <div className="flex items-center gap-2 mb-3">
                                    <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                                    <span className="font-medium text-blue-800">
                                      Starting secondary server...
                                    </span>
                                  </div>
                                  <p className="text-sm text-blue-700">
                                    Initializing secondary server services and
                                    configurations.
                                  </p>
                                </>
                              )}

                              {/* Agent Update Phase */}
                              {serverPhase === "waiting-agents" && (
                                <>
                                  <div className="flex items-center gap-2 mb-3">
                                    <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                                    <span className="font-medium text-blue-800">
                                      Waiting for agents to update server
                                      details
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="text-center p-3 bg-white rounded-lg border">
                                      <div className="text-2xl font-bold text-blue-600">
                                        {totalAgents}
                                      </div>
                                      <div className="text-xs text-gray-600">
                                        Total Agents
                                      </div>
                                    </div>
                                    <div className="text-center p-3 bg-white rounded-lg border">
                                      <div className="text-2xl font-bold text-green-600">
                                        {updatedAgents}
                                      </div>
                                      <div className="text-xs text-gray-600">
                                        Updated
                                      </div>
                                    </div>
                                  </div>

                                  <div className="mb-3">
                                    <div className="flex justify-between text-sm mb-1 text-blue-700">
                                      <span>Agent Update Progress</span>
                                      <span>
                                        {Math.round(agentUpdateProgress)}%
                                      </span>
                                    </div>
                                    <div className="w-full rounded-full h-3 bg-blue-200">
                                      <div
                                        className="h-3 rounded-full transition-all duration-300 ease-out bg-blue-600"
                                        style={{
                                          width: `${agentUpdateProgress}%`,
                                        }}
                                      ></div>
                                    </div>
                                  </div>

                                  <div className="mb-3">
                                    <p className="text-sm text-blue-700">
                                      Agents contact server every 90 minutes to
                                      update their configuration
                                    </p>
                                  </div>

                                  {/* Continue Button */}
                                  <div className="mt-3 pt-3 border-t border-gray-200 text-center">
                                    <button
                                      onClick={() =>
                                        setShowContinueConfirm(true)
                                      }
                                      className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium transition-colors flex items-center gap-2 mx-auto"
                                    >
                                      <ChevronRight className="w-4 h-4" />
                                      Continue
                                    </button>
                                  </div>
                                </>
                              )}

                              {/* Completed Phase */}
                              {serverPhase === "completed" && (
                                <>
                                  <div className="flex items-center gap-2 mb-3">
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                    <span className="font-medium text-green-800">
                                      Server started and agents updated
                                      successfully
                                    </span>
                                  </div>
                                  <p className="text-sm text-green-700">
                                    Secondary server is now operational and
                                    agents have updated their configurations.
                                  </p>

                                  {/* Dashboard Access */}
                                  {showDashboard && (
                                    <div className="mt-3 pt-3 border-t border-green-200">
                                      <button
                                        onClick={() =>
                                          (window.location.href = "/dashboard")
                                        }
                                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center gap-2"
                                      >
                                        <Monitor className="w-4 h-4" />
                                        Access Dashboard
                                      </button>
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          )}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            );
          })()}
        </div>
      </div>

      {/* Continue Confirmation Dialog */}
      {showContinueConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Agent Update Incomplete
                </h3>
              </div>
              <p className="text-gray-600 mb-6">
                The agent upgrade progress is not fully completed. Some agents
                may still be updating their server details. Are you sure you
                want to continue with the failover activation process?
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowContinueConfirm(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleContinueConfirm}
                  className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                >
                  OK, Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Add renderValidateArchitectureStep function
  const renderValidateArchitectureStep = () => (
    <div className="min-h-[70vh] bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-5xl w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-12 flex flex-col items-center border border-white/20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-4 shadow-lg">
            <Network className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Failover Architecture
          </h2>
          <p className="text-gray-600 text-lg">
            Configure your server topology for optimal performance
          </p>
        </div>
        {/* Server count selection styled like Network Configuration */}
        <div className="w-full bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 shadow">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-5 h-5 bg-blue-600 rounded-lg flex items-center justify-center">
              <Database className="w-3 h-3 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-gray-800">
              Number of Servers
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNumServers(n)}
                className={`flex items-center gap-2 p-2 rounded-lg border-2 transition-all duration-200 font-medium text-sm ${
                  numServers === n
                    ? "border-blue-500 bg-blue-100 text-blue-800 shadow-md"
                    : "border-gray-300 bg-white text-gray-700 hover:border-blue-300"
                }`}
              >
                <Monitor
                  className={`w-4 h-4 ${
                    numServers === n ? "text-blue-600" : "text-gray-500"
                  }`}
                />
                <span>
                  {n} Server{n > 1 ? "s" : ""}
                </span>
              </button>
            ))}
          </div>
        </div>
        {/* Dynamic architecture diagram with server boxes */}
        <div className="w-full flex items-center justify-center mb-8 gap-12">
          {/* Compute server info */}
          {(() => {
            const serverData = [
              { img: "/images/green.png", label: "Primary Server" },
              { img: "/images/yellow.png", label: "Secondary Server" },
              {
                img: "/images/yellow.png",
                label: "Disaster Recovery Server 1",
              },
              {
                img: "/images/yellow.png",
                label: "Disaster Recovery Server 2",
              },
            ];
            const boxes = [];
            let idx = 0;
            while (idx < numServers) {
              const serversInBox = Math.min(2, numServers - idx);
              boxes.push(
                <div
                  key={idx}
                  className="group w-[280px] h-[320px] bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200 rounded-2xl flex flex-col items-center justify-center text-gray-700 mx-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  {[...Array(serversInBox)].map((_, i) => {
                    const serverColors = [
                      "from-green-400 to-green-600",
                      "from-yellow-400 to-orange-500",
                      "from-blue-400 to-blue-600",
                      "from-gray-400 to-gray-600",
                    ];
                    return (
                      <div
                        key={i}
                        className="flex flex-col items-center mb-6 last:mb-0"
                      >
                        <div
                          className={`w-20 h-20 bg-gradient-to-br ${serverColors[idx + i]} rounded-xl flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Monitor className="w-10 h-10 text-white" />
                          <div
                            className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                              idx + i === 0
                                ? "bg-emerald-300 animate-pulse"
                                : "bg-gray-300"
                            }`}
                          ></div>
                        </div>
                        <span className="font-bold text-base text-center px-2 leading-tight">
                          {serverData[idx + i].label}
                        </span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full mt-1 ${
                            idx + i === 0
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {idx + i === 0 ? "Active" : "Standby"}
                        </span>
                      </div>
                    );
                  })}
                </div>,
              );
              idx += serversInBox;
            }
            return boxes;
          })()}
        </div>

        {/* Database and Repository components with connections */}
        <div className="w-full flex flex-col items-center gap-6 mb-6">
          {/* Connection indicators */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-sm font-medium text-gray-600 mb-2">
              All servers connect to:
            </div>
            <div className="flex gap-4">
              <div className="w-16 h-0.5 bg-purple-400"></div>
              <div className="w-16 h-0.5 bg-orange-400"></div>
            </div>
          </div>

          {/* Database and Repository */}
          <div className="flex gap-16 justify-center">
            {/* Database */}
            <div className="w-[140px] h-[100px] bg-gradient-to-br from-purple-100 to-purple-200 border-2 border-purple-300 rounded-xl flex flex-col items-center justify-center shadow-lg">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-2">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-sm text-purple-800">
                Database
              </span>
              <span className="text-xs text-purple-600">MySQL/PostgreSQL</span>
            </div>

            {/* Remote Repository */}
            <div className="w-[140px] h-[100px] bg-gradient-to-br from-orange-100 to-orange-200 border-2 border-orange-300 rounded-xl flex flex-col items-center justify-center shadow-lg">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-2">
                <FolderOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-sm text-orange-800">
                Remote Repository
              </span>
              <span className="text-xs text-orange-600">
                Patches & Software
              </span>
            </div>
          </div>
        </div>

        <div className="text-center bg-blue-50 rounded-xl p-6 mt-6 max-w-4xl">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Info className="w-5 h-5 text-blue-600" />
            <span className="font-bold text-blue-800">
              Recommended Architecture
            </span>
          </div>
          <p className="text-gray-700 leading-relaxed">
            This diagram illustrates the recommended network and server
            arrangement for optimal failover performance. Your {numServers}
            -server configuration ensures{" "}
            {numServers === 2
              ? "basic"
              : numServers === 3
                ? "enhanced"
                : "enterprise-grade"}{" "}
            redundancy and high availability.
          </p>
        </div>

        {/* Add Next button for Validate Architecture step */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => {
              setIsSliding(true);
              setSlideDirection("next");
              setTimeout(() => {
                setCurrentStep(3);
                setIsSliding(false);
              }, 300);
            }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 flex items-center gap-2"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderPrerequisitesStep();
      case 2:
        return (
          <div
            className={`transition-all duration-300 ${
              isSliding
                ? slideDirection === "next"
                  ? "transform -translate-x-full opacity-0"
                  : "transform translate-x-full opacity-0"
                : "transform translate-x-0 opacity-100"
            }`}
          >
            {renderValidateArchitectureStep()}
          </div>
        );
      case 3:
        return renderConfigureStep();
      case 4:
        return renderActivateStep();
      default:
        return renderPrerequisitesStep();
    }
  };

  const canGoNext = () => {
    return currentStep < 3;
  };

  const canGoPrev = () => {
    return currentStep > 1;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-blue-900 text-white px-4 md:px-6 py-6 shadow-xl">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-white hover:text-blue-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 md:w-6 md:h-6" />
            <span className="text-base md:text-lg font-semibold">
              Endpoint Central 11
            </span>
          </div>
          <h1 className="text-lg md:text-xl font-bold">Failover Server</h1>
        </div>
      </div>

      {/* Step Indicator */}
      {renderStepIndicator()}

      {/* Main Content */}
      <div className="bg-transparent">{renderCurrentStep()}</div>

      {/* Footer Navigation */}
      <div className="bg-white border-t px-6 py-4">
        <div className="max-w-4xl flex items-center justify-between">
          <div>
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={currentStep === 1}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            )}
          </div>
          <div className="flex gap-2">
            {currentStep === 3 && (
              <button
                onClick={() => setCurrentStep(4)}
                className="bg-tool-blue text-white px-6 py-2 rounded text-sm hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {currentStep === 4 && (
              <button
                onClick={() => {
                  // Handle activation logic here
                  alert("Failover activated successfully!");
                }}
                className="bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                Activate
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
      <button
        className="fixed bottom-8 right-8 z-50 bg-blue-600 text-white px-5 py-2 rounded-full shadow-lg hover:bg-blue-700 transition-all font-semibold"
        onClick={() => setEditDialogOpen(true)}
      >
        Edit Prerequisites
      </button>
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Prerequisites</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {prereqDraft.map((item, idx) => (
              <div key={item.id} className="flex items-center justify-between">
                <span className="font-medium">{item.text}</span>
                <Switch
                  checked={item.status === "success"}
                  onCheckedChange={(checked) => {
                    setPrereqDraft((prev) =>
                      prev.map((p, i) =>
                        i === idx
                          ? { ...p, status: checked ? "success" : "pending" }
                          : p,
                      ),
                    );
                  }}
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <button
                type="button"
                className="bg-blue-600 text-white px-4 py-1 rounded"
                onClick={() => setPrerequisites(prereqDraft)}
              >
                Save
              </button>
            </DialogClose>
            <DialogClose asChild>
              <button type="button" className="bg-gray-200 px-4 py-1 rounded">
                Close
              </button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
