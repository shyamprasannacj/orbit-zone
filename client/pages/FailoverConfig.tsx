import React, { useState } from "react";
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
} from "lucide-react";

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
    emailAddress: "",
    primaryFQDN: "",
    secondaryFQDN: "",
  });

  const [subnetConfiguration, setSubnetConfiguration] = useState<"same" | "different">("same");
  const [autoSwitchMessage, setAutoSwitchMessage] = useState<string | null>(null);
  const [usedIPs] = useState<string[]>(["172.24.132.104", "192.168.1.50", "10.0.0.100"]); // Mock used IPs
  const [ipAvailabilityMessage, setIpAvailabilityMessage] = useState<string | null>(null);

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

  const [isCheckingAll, setIsCheckingAll] = useState(false);

  const runAllPrerequisiteChecks = async () => {
    setIsCheckingAll(true);

    // Set all to checking status
    setPrerequisites(prev =>
      prev.map(item => ({
        ...item,
        status: "checking",
        children: item.children?.map(child => ({ ...child, status: "checking" }))
      }))
    );

    // Simulate progressive checking with delays
    const items = ['failover-license', 'remote-db', 'patch-store', 'software-repository', 'static-ip'];

    for (let i = 0; i < items.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

      setPrerequisites(prev =>
        prev.map(item => {
          if (item.id === items[i]) {
            return { ...item, status: "success", details: getSuccessMessage(items[i]) };
          }
          if (item.children) {
            return {
              ...item,
              children: item.children.map(child =>
                child.id === items[i]
                  ? { ...child, status: "success", details: getSuccessMessage(items[i]) }
                  : child
              )
            };
          }
          return item;
        })
      );
    }

    // Mark parent remote-repositories as success after children
    setTimeout(() => {
      setPrerequisites(prev =>
        prev.map(item =>
          item.id === 'remote-repositories'
            ? { ...item, status: "success", details: "All repositories verified successfully" }
            : item
        )
      );
      setIsCheckingAll(false);
    }, 500);
  };

  const getSuccessMessage = (id: string) => {
    const messages: Record<string, string> = {
      'failover-license': 'Valid Enterprise license with failover capabilities',
      'remote-db': 'Database server accessible and ready for replication',
      'patch-store': 'Patch repository synchronized and accessible',
      'software-repository': 'Software packages repository connected',
      'static-ip': 'Static IP configuration validated'
    };
    return messages[id] || 'Check completed successfully';
  };

  const allCompleted = prerequisites.every(item =>
    item.status === "success" &&
    (!item.children || item.children.every(child => child.status === "success"))
  );

  const anyChecking = prerequisites.some(item =>
    item.status === "checking" ||
    (item.children && item.children.some(child => child.status === "checking"))
  );



    // Function to check if two IPs are in the same subnet
  const areIPsInSameSubnet = (ip1: string, ip2: string, subnetMask: string = "255.255.255.0") => {
    if (!ip1 || !ip2) return false;

    try {
      const ip1Parts = ip1.split('.').map(Number);
      const ip2Parts = ip2.split('.').map(Number);
      const maskParts = subnetMask.split('.').map(Number);

      // Check if IPs are valid
      if (ip1Parts.length !== 4 || ip2Parts.length !== 4 || maskParts.length !== 4) return false;
      if (ip1Parts.some(part => part < 0 || part > 255) || ip2Parts.some(part => part < 0 || part > 255)) return false;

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

  const detectSubnet = areIPsInSameSubnet(formData.primaryServerIP, formData.secondaryServerIP);
  const hasValidIPs = formData.primaryServerIP && formData.secondaryServerIP;

  // Auto-detection and forced switching logic
  React.useEffect(() => {
    if (hasValidIPs) {
      const actuallyInSameSubnet = detectSubnet;

      if (subnetConfiguration === "different" && actuallyInSameSubnet) {
        // Force switch to same subnet
        setSubnetConfiguration("same");
        setAutoSwitchMessage("Auto-switched to 'Same Subnet' - IPs are in the same subnet (192.168.1.x)");
        setTimeout(() => setAutoSwitchMessage(null), 5000);
      } else if (subnetConfiguration === "same" && !actuallyInSameSubnet) {
        // Force switch to different subnet
        setSubnetConfiguration("different");
        setAutoSwitchMessage("Auto-switched to 'Different Subnet' - IPs are in different subnets");
        setTimeout(() => setAutoSwitchMessage(null), 5000);
        // Clear virtual IP when switching to different subnet
        setFormData(prev => ({ ...prev, virtualIP: "" }));
      } else {
        setAutoSwitchMessage(null);
      }
    }
  }, [formData.primaryServerIP, formData.secondaryServerIP, hasValidIPs]);

  const checkIPAvailability = (ip: string) => {
    if (ip && usedIPs.includes(ip)) {
      setIpAvailabilityMessage(`IP ${ip} is already used. Kindly input another IP.`);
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
      setFormData(prev => ({ ...prev, virtualIP: "" }));
      setIpAvailabilityMessage(null);
    }
  };

  const isNetworkConfigLocked = formData.primaryServerIP && formData.secondaryServerIP;

  const steps = [
    { id: 1, title: "Prerequisites", icon: <Info className="w-5 h-5" /> },
    {
      id: 2,
      title: "Configure Failover",
      icon: <Settings className="w-5 h-5" />,
    },
    { id: 3, title: "Activate Failover", icon: <Play className="w-5 h-5" /> },
  ];

  const renderStepIndicator = () => (
    <div className="bg-gradient-to-r from-slate-50 to-gray-100 px-6 py-6 border-b border-gray-200">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex items-center relative">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold shadow-lg transition-all duration-300 ${
                      currentStep === step.id
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white ring-4 ring-blue-200 transform scale-110"
                        : currentStep > step.id
                          ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-green-200"
                          : "bg-white text-gray-400 border-2 border-gray-300"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <div className={`flex items-center justify-center w-6 h-6 rounded-full ${
                        currentStep === step.id ? "bg-white text-blue-600" : ""
                      }`}>
                        {step.id}
                      </div>
                    )}
                  </div>
                  <div className="mt-3 text-center">
                    <span
                      className={`text-sm font-semibold block ${
                        currentStep >= step.id ? "text-gray-900" : "text-gray-500"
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
            {currentStep === 1 && "Verify all system requirements before proceeding with failover configuration"}
            {currentStep === 2 && "Configure network settings and server parameters for failover setup"}
            {currentStep === 3 && "Complete the activation process to enable failover functionality"}
          </p>
        </div>
      </div>
    </div>
  );

    const renderPrerequisitesStep = () => (
    <div className="p-6">
      <div className="max-w-4xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Prerequisites
            </h2>
          </div>
          <button className="flex items-center gap-2 text-tool-blue hover:text-blue-700">
            <Info className="w-4 h-4" />
            Failover Configuration Guide
          </button>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-8 border border-blue-200 shadow-lg">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Failover Prerequisites</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Ensure all requirements are met before configuring failover functionality
            </p>
          </div>

          <div className="grid gap-4 mb-8">
            {prerequisites.map((item) => (
              <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    item.status === "success"
                      ? "bg-green-100 text-green-600"
                      : item.status === "checking"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-400"
                  }`}>
                    {item.status === "success" && <CheckCircle className="w-5 h-5" />}
                    {item.status === "checking" && (
                      <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    )}
                    {item.status === "pending" && <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{item.text}</h4>
                    {item.details && (
                      <p className="text-sm text-green-600 mt-1">{item.details}</p>
                    )}
                  </div>
                  {item.status === "success" && (
                    <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      Verified
                    </div>
                  )}
                  {item.status === "checking" && (
                    <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Checking...
                    </div>
                  )}
                </div>

                {item.children && (
                  <div className="ml-12 mt-3 space-y-2">
                    {item.children.map((child) => (
                      <div key={child.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          child.status === "success"
                            ? "bg-green-100 text-green-600"
                            : child.status === "checking"
                              ? "bg-blue-100 text-blue-600"
                              : "bg-gray-100 text-gray-400"
                        }`}>
                          {child.status === "success" && <CheckCircle className="w-3 h-3" />}
                          {child.status === "checking" && (
                            <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          )}
                          {child.status === "pending" && <div className="w-3 h-3 border-2 border-gray-300 rounded-full" />}
                        </div>
                        <span className="text-sm text-gray-700 flex-1">{child.text}</span>
                        {child.status === "success" && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Single Check Button */}
          <div className="text-center">
            {!allCompleted && !anyChecking && (
              <button
                onClick={runAllPrerequisiteChecks}
                disabled={isCheckingAll}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
              >
                <Play className="w-5 h-5" />
                Check All Prerequisites
              </button>
            )}

            {anyChecking && (
              <div className="bg-blue-100 text-blue-800 px-6 py-3 rounded-xl font-medium flex items-center gap-3 justify-center">
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                Checking prerequisites...
              </div>
            )}

            {allCompleted && (
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-xl shadow-lg">
                <div className="flex items-center justify-center gap-3">
                  <CheckCircle className="w-6 h-6" />
                  <span className="font-semibold text-lg">All Prerequisites Verified Successfully!</span>
                </div>
                <p className="text-green-100 text-sm mt-2">Your system is ready for failover configuration</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderConfigureStep = () => (
    <div className="p-6">
      <div className="max-w-4xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Configure Failover
            </h2>
            <p className="text-sm text-gray-600">
              Ensure that Primary, Secondary and Virtual IP are in the same
              subnet range.
            </p>
          </div>
          <button className="flex items-center gap-2 text-tool-blue hover:text-blue-700">
            <Info className="w-4 h-4" />
            Failover Configuration Guide
          </button>
        </div>

                <div className="space-y-6">
          {/* Server Visualization */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 border border-gray-200">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Failover Server Configuration
              </h3>
              <p className="text-gray-600 text-sm">
                Visual representation of your primary and secondary server setup
              </p>
            </div>

            <div className="flex items-center justify-center gap-12">
              {/* Primary Server (Green) */}
              <div className="text-center">
                <div className="bg-green-500 rounded-2xl p-6 shadow-lg mb-4 relative">
                  <div className="space-y-3">
                    {/* Server rack representation */}
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
                      <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                      <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-white rounded"></div>
                        <div className="h-2 bg-white rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
                      <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                      <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-white rounded"></div>
                        <div className="h-2 bg-white rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
                      <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                      <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-white rounded"></div>
                        <div className="h-2 bg-white rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                  {/* Server base */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-green-600 rounded-full"></div>
                  {/* Status indicator */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-green-700 mb-1">Primary Server</h4>
                  <p className="text-sm text-gray-600">
                    {formData.primaryServerIP || "Not configured"}
                  </p>
                  <p className="text-xs text-green-600 font-medium">Active</p>
                </div>
              </div>

              {/* Connection Arrow */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-0.5 bg-blue-400"></div>
                <div className="text-xs text-blue-600 font-medium mt-1 px-2 py-1 bg-blue-50 rounded">
                  Failover
                </div>
                <div className="w-12 h-0.5 bg-blue-400 mt-1"></div>
              </div>

              {/* Secondary Server (Yellow) */}
              <div className="text-center">
                <div className="bg-yellow-400 rounded-2xl p-6 shadow-lg mb-4 relative">
                  <div className="space-y-3">
                    {/* Server rack representation */}
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
                      <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                      <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-white rounded"></div>
                        <div className="h-2 bg-white rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
                      <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                      <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-white rounded"></div>
                        <div className="h-2 bg-white rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 flex items-center gap-3">
                      <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                      <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-white rounded"></div>
                        <div className="h-2 bg-white rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                  {/* Server base */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-yellow-500 rounded-full"></div>
                  {/* Status indicator */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-300 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-yellow-700 mb-1">Secondary Server</h4>
                  <p className="text-sm text-gray-600">
                    {formData.secondaryServerIP || "Not configured"}
                  </p>
                  <p className="text-xs text-yellow-600 font-medium">Standby</p>
                </div>
              </div>
            </div>

            {/* Configuration Status */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-900">Primary Status</span>
                </div>
                <p className="text-xs text-gray-600">
                  {formData.primaryServerIP ? "Configured" : "Awaiting configuration"}
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${
                    subnetConfiguration === "same" ? "bg-blue-500" : "bg-orange-500"
                  }`}></div>
                  <span className="text-sm font-medium text-gray-900">Network Mode</span>
                </div>
                <p className="text-xs text-gray-600">
                  {subnetConfiguration === "same" ? "Same Subnet" : "Different Subnet"}
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-900">Secondary Status</span>
                </div>
                <p className="text-xs text-gray-600">
                  {formData.secondaryServerIP ? "Configured" : "Awaiting configuration"}
                </p>
              </div>
            </div>
          </div>

          {/* Subnet Configuration Selector */}
          <div className={`border rounded-xl p-6 transition-all duration-300 ${
            isNetworkConfigLocked
              ? "bg-gray-50 border-gray-300"
              : "bg-blue-50 border-blue-200"
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold flex items-center gap-2 ${
                isNetworkConfigLocked ? "text-gray-500" : "text-gray-900"
              }`}>
                <Network className={`w-5 h-5 ${
                  isNetworkConfigLocked ? "text-gray-400" : "text-blue-600"
                }`} />
                Network Configuration
              </h3>
              {isNetworkConfigLocked && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <AlertCircle className="w-4 h-4" />
                  Configuration locked
                </div>
              )}
            </div>

            {isNetworkConfigLocked && (
              <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-lg">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-800 text-sm font-medium">
                    Network configuration is automatically determined based on entered IP addresses
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 mb-4">
              <button
                onClick={() => handleSubnetConfigChange("same")}
                disabled={isNetworkConfigLocked}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  isNetworkConfigLocked
                    ? "border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
                    : subnetConfiguration === "same"
                      ? "border-blue-500 bg-blue-100 text-blue-800"
                      : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    isNetworkConfigLocked
                      ? "border-gray-400"
                      : subnetConfiguration === "same" ? "border-blue-500" : "border-gray-400"
                  }`}>
                    {subnetConfiguration === "same" && (
                      <div className={`w-2 h-2 rounded-full ${
                        isNetworkConfigLocked ? "bg-gray-400" : "bg-blue-500"
                      }`} />
                    )}
                  </div>
                  <span className="font-medium">Same Subnet</span>
                </div>
                <p className="text-sm text-left">
                  Both servers in same network. Requires Virtual IP for failover.
                </p>
              </button>

              <button
                onClick={() => handleSubnetConfigChange("different")}
                disabled={isNetworkConfigLocked}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  isNetworkConfigLocked
                    ? "border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
                    : subnetConfiguration === "different"
                      ? "border-blue-500 bg-blue-100 text-blue-800"
                      : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    isNetworkConfigLocked
                      ? "border-gray-400"
                      : subnetConfiguration === "different" ? "border-blue-500" : "border-gray-400"
                  }`}>
                    {subnetConfiguration === "different" && (
                      <div className={`w-2 h-2 rounded-full ${
                        isNetworkConfigLocked ? "bg-gray-400" : "bg-blue-500"
                      }`} />
                    )}
                  </div>
                  <span className="font-medium">Different Subnet</span>
                </div>
                <p className="text-sm text-left">
                  Servers in separate networks. No Virtual IP needed.
                </p>
              </button>
            </div>

            <div className={`p-3 rounded-lg border-l-4 ${
              subnetConfiguration === "same"
                ? "border-green-400 bg-green-50 text-green-800"
                : "border-orange-400 bg-orange-50 text-orange-800"
            }`}>
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {subnetConfiguration === "same"
                    ? "Virtual IP will be required for this configuration"
                    : "Virtual IP is not needed for different subnet setup"}
                </span>
              </div>
            </div>
          </div>

          {/* Auto-switch notification */}
          {autoSwitchMessage && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 animate-pulse">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <span className="text-yellow-800 font-medium">Auto-Detection</span>
              </div>
              <p className="text-yellow-700 text-sm mt-1">{autoSwitchMessage}</p>
            </div>
          )}



          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Server IP *
              </label>
              <input
                type="text"
                placeholder="e.g., 192.168.1.100"
                value={formData.primaryServerIP}
                onChange={(e) =>
                  setFormData({ ...formData, primaryServerIP: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
              />
            </div>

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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Server FQDN *
              </label>
              <input
                type="text"
                placeholder="e.g., secondary.company.com"
                value={formData.secondaryFQDN}
                onChange={(e) =>
                  setFormData({ ...formData, secondaryFQDN: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-tool-blue focus:border-transparent"
              />
            </div>

            {/* Virtual IP field - shown based on subnet configuration */}
            {subnetConfiguration === "same" && (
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
  );

    const [activationSteps, setActivationSteps] = useState([
    {
      id: 1,
      title: "Clone Server",
      description: "Automatically cloning server configuration and data",
      status: "pending" as "pending" | "running" | "completed",
      icon: <Database className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Run Integration",
      description: "Execute IntegrateNode.exe on the failover server",
      status: "pending" as "pending" | "running" | "completed",
      icon: <Play className="w-5 h-5" />
    }
  ]);

  const [activationStarted, setActivationStarted] = useState(false);

  const startActivationProcess = async () => {
    setActivationStarted(true);

    // Step 1: Clone Server
    setActivationSteps(prev => prev.map(step =>
      step.id === 1 ? { ...step, status: "running" } : step
    ));

    // Simulate cloning process
    await new Promise(resolve => setTimeout(resolve, 5000));

    setActivationSteps(prev => prev.map(step =>
      step.id === 1 ? { ...step, status: "completed" } : step
    ));

    // Step 2: Ready for IntegrateNode.exe
    setActivationSteps(prev => prev.map(step =>
      step.id === 2 ? { ...step, status: "pending" } : step
    ));
  };

  React.useEffect(() => {
    if (currentStep === 3 && !activationStarted) {
      startActivationProcess();
    }
  }, [currentStep]);

  const renderActivateStep = () => (
    <div className="p-6">
      <div className="max-w-4xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Activate Failover
            </h2>
            <p className="text-gray-600">
              Complete the failover activation process in two steps
            </p>
          </div>
          <button className="flex items-center gap-2 text-tool-blue hover:text-blue-700">
            <Info className="w-4 h-4" />
            Failover Configuration Guide
          </button>
        </div>

        <div className="space-y-6">
          {activationSteps.map((step, index) => (
            <div key={step.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  step.status === "completed"
                    ? "bg-green-100 text-green-600"
                    : step.status === "running"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-400"
                }`}>
                  {step.status === "completed" ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : step.status === "running" ? (
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <div className="scale-125">{step.icon}</div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Step {step.id}: {step.title}
                    </h3>
                    {step.status === "completed" && (
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        Completed
                      </span>
                    )}
                    {step.status === "running" && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-4">{step.description}</p>

                  {step.id === 1 && step.status === "running" && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-blue-800 font-medium">Cloning in progress...</span>
                      </div>
                      <p className="text-blue-700 text-sm">
                        Copying server configuration, database, and application files to failover server
                      </p>
                    </div>
                  )}

                  {step.id === 1 && step.status === "completed" && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-green-800 font-medium">Server cloned successfully</span>
                      </div>
                      <p className="text-green-700 text-sm">
                        All server data has been replicated to the failover server
                      </p>
                    </div>
                  )}

                  {step.id === 2 && activationSteps[0].status === "completed" && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-5 h-5 text-yellow-600" />
                        <span className="text-yellow-800 font-medium">Action Required</span>
                      </div>
                      <p className="text-yellow-800 mb-3">
                        Please run the following command on your failover server:
                      </p>
                      <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-sm">
                        .\IntegrateNode.exe
                      </div>
                      <p className="text-yellow-700 text-sm mt-2">
                        Execute this command from the failover server's installation directory
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderPrerequisitesStep();
      case 2:
        return renderConfigureStep();
      case 3:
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
    <div className="min-h-screen bg-tool-bg">
      {/* Header */}
      <div className="bg-tool-header text-white px-4 md:px-6 py-4">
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
      <div className="bg-white">{renderCurrentStep()}</div>

      {/* Footer Navigation */}
      <div className="bg-white border-t px-6 py-4">
        <div className="max-w-4xl flex items-center justify-between">
          <div>
            {currentStep === 2 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={!canGoPrev()}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            )}
          </div>
          <div className="flex gap-2">
            {currentStep === 1 && (
              <button
                onClick={() => setCurrentStep(2)}
                className="bg-tool-blue text-white px-6 py-2 rounded text-sm hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                Start
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {currentStep === 2 && (
              <button
                onClick={() => setCurrentStep(3)}
                className="bg-tool-blue text-white px-6 py-2 rounded text-sm hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                Save
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            {currentStep === 3 && (
              <button
                onClick={() => {
                  // Handle activation logic here
                  alert("Failover activated successfully!");
                }}
                className="bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
