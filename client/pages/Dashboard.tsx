import React, { useState, useEffect } from "react";
import {
  Server,
  Monitor,
  HardDrive,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Database,
  Settings,
  Wifi,
  Shield,
  RefreshCw,
  Edit,
  Zap,
  Activity,
  Network,
  Cpu,
  HardDriveIcon,
  Play,
  Pause,
  Users,
  Globe,
} from "lucide-react";

const Dashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Server data structure
  const servers = [
    {
      id: "primary",
      name: "DC Server 1",
      ip: "192.168.1.10",
      status: "Active",
      color: "blue",
      icon: <Play className="h-3 w-3" />,
      statusIndicator: "animate-pulse",
      diskUsed: 126.9,
      diskTotal: 149.4,
      diskFree: 23.5,
      diskUnit: "GB",
      reachability: "Reachable",
      repositoryDetails: {
        patchStore: "Reachable",
        softwareRepository: "Reachable",
      },
      isPrimary: true,
      connectedServers: ["DC Server 2", "DR Server 1", "DR Server 2"],
    },
    {
      id: "secondary",
      name: "DC Server 2",
      ip: "192.168.1.11",
      status: "Standby",
      color: "blue",
      icon: <Pause className="h-3 w-3" />,
      statusIndicator: "",
      diskUsed: 104.2,
      diskTotal: 149.4,
      diskFree: 45.2,
      diskUnit: "GB",
      reachability: "Reachable",
      repositoryDetails: {
        patchStore: "Reachable",
        softwareRepository: "Reachable",
      },
      isPrimary: false,
      lastReplication: "2 minutes ago",
      replicationStatus: "Success",
      connectedServers: ["DC Server 1", "DR Server 1", "DR Server 2"],
    },
    {
      id: "backup",
      name: "DR Server 1",
      ip: "192.168.1.12",
      status: "Standby",
      color: "purple",
      icon: <Pause className="h-3 w-3" />,
      statusIndicator: "",
      diskUsed: 59.7,
      diskTotal: 149.4,
      diskFree: 89.7,
      diskUnit: "GB",
      reachability: "Standby",
      repositoryDetails: {
        patchStore: "Reachable",
        softwareRepository: "Reachable",
      },
      isPrimary: false,
      lastReplication: "5 minutes ago",
      replicationStatus: "Success",
      connectedServers: ["DC Server 1", "DC Server 2", "DR Server 2"],
    },
    {
      id: "archive",
      name: "DR Server 2",
      ip: "192.168.1.13",
      status: "Standby",
      color: "purple",
      icon: <Pause className="h-3 w-3" />,
      statusIndicator: "",
      diskUsed: 201.2,
      diskTotal: 500.0,
      diskFree: 298.8,
      diskUnit: "GB",
      reachability: "Reachable",
      repositoryDetails: {
        archiveStore: "Reachable",
        backupRepository: "Reachable",
      },
      isPrimary: false,
      lastReplication: "3 minutes ago",
      replicationStatus: "Success",
      connectedServers: ["DC Server 1", "DC Server 2", "DR Server 1"],
    },
  ];

  const getUsagePercentage = (used: number, total: number) => {
    return (used / total) * 100;
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      green: {
        bg: "bg-green-50",
        border: "border-green-300",
        text: "text-green-700",
        accent: "text-green-600",
        dot: "bg-green-500",
        progress: "bg-green-500",
        headerBg: "bg-green-600",
        lightBg: "bg-green-100",
        cardBorder: "border-green-200",
      },
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-300",
        text: "text-blue-700",
        accent: "text-blue-600",
        dot: "bg-blue-500",
        progress: "bg-blue-500",
        headerBg: "bg-blue-600",
        lightBg: "bg-blue-100",
        cardBorder: "border-blue-200",
      },
      yellow: {
        bg: "bg-yellow-50",
        border: "border-yellow-300",
        text: "text-yellow-700",
        accent: "text-yellow-600",
        dot: "bg-yellow-500",
        progress: "bg-yellow-500",
        headerBg: "bg-yellow-600",
        lightBg: "bg-yellow-100",
        cardBorder: "border-yellow-200",
      },
      purple: {
        bg: "bg-purple-50",
        border: "border-purple-300",
        text: "text-purple-700",
        accent: "text-purple-600",
        dot: "bg-purple-500",
        progress: "bg-purple-500",
        headerBg: "bg-purple-600",
        lightBg: "bg-purple-100",
        cardBorder: "border-purple-200",
      },
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto p-4">
        {/* Configuration Details */}
        <div className="mb-4 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-100 px-4 py-3">
            <h3 className="text-base font-semibold text-gray-800 flex items-center">
              <Settings className="h-4 w-4 mr-2 text-indigo-600" />
              Network Configuration
            </h3>
          </div>
          <div className="p-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {/* DC Servers Section */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <h4 className="text-sm font-semibold text-blue-700">
                    DC Servers
                  </h4>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between bg-white rounded px-2 py-1.5 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-700">
                        DC Server 1
                      </span>
                      <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-xs">
                        Primary
                      </span>
                    </div>
                    <span className="font-mono text-gray-600">
                      192.168.1.10
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white rounded px-2 py-1.5 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-700">
                        DC Server 2
                      </span>
                      <span className="bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded text-xs">
                        Standby
                      </span>
                    </div>
                    <span className="font-mono text-gray-600">
                      192.168.1.11
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-indigo-50 rounded px-2 py-1.5 text-xs border border-indigo-200">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-indigo-700">
                        Virtual IP
                      </span>
                      <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded text-xs">
                        Active
                      </span>
                    </div>
                    <span className="font-mono text-indigo-600">
                      172.24.150.60
                    </span>
                  </div>
                </div>
              </div>

              {/* DR Servers Section */}
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <h4 className="text-sm font-semibold text-purple-700">
                    DR Servers
                  </h4>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between bg-white rounded px-2 py-1.5 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-700">
                        DR Server 1
                      </span>
                      <span className="bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded text-xs">
                        Standby
                      </span>
                    </div>
                    <span className="font-mono text-gray-600">
                      192.168.1.12
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white rounded px-2 py-1.5 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-700">
                        DR Server 2
                      </span>
                      <span className="bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded text-xs">
                        Standby
                      </span>
                    </div>
                    <span className="font-mono text-gray-600">
                      192.168.1.13
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-purple-50 rounded px-2 py-1.5 text-xs border border-purple-200">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-purple-700">
                        Virtual IP
                      </span>
                      <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-xs">
                        Standby
                      </span>
                    </div>
                    <span className="font-mono text-purple-600">
                      172.24.150.61
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Server Status Grid */}
        <div className="mb-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* DC Servers Group */}
          <div className="bg-white rounded-lg border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
            {/* DC Group Header */}
            <div className="bg-blue-600 text-white p-4 rounded-t-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Server className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">
                    Data Center (DC) Servers
                  </h3>
                  <p className="text-blue-100 text-sm">
                    Primary infrastructure servers
                  </p>
                </div>
              </div>
            </div>

            {/* DC Servers Content */}
            <div className="p-4 space-y-4">
              {servers
                .filter((server) => server.name.includes("DC"))
                .map((server) => {
                  const diskUsagePercent = getUsagePercentage(
                    server.diskUsed,
                    server.diskTotal,
                  );
                  return (
                    <div
                      key={server.id}
                      className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="font-semibold text-gray-800">
                            {server.name}
                          </span>
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                            {server.status}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600 font-mono">
                          {server.ip}
                        </span>
                      </div>

                      {/* Disk Usage */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <HardDrive className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-gray-700">
                              Disk Usage
                            </span>
                          </div>
                          <span className="text-xs text-gray-600">
                            {server.diskFree} GB free of {server.diskTotal} GB
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${diskUsagePercent}%` }}
                          ></div>
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          {diskUsagePercent.toFixed(1)}% used
                        </div>
                      </div>

                      {/* Repository Status */}
                      <div className="bg-white border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-3">
                          <Database className="h-4 w-4 text-blue-600" />
                          <span className="font-medium text-gray-700">
                            Repository Status
                          </span>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(server.repositoryDetails).map(
                            ([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between items-center"
                              >
                                <span className="text-sm text-gray-600 capitalize">
                                  {key.replace(/([A-Z])/g, " $1").trim()}
                                </span>
                                <span className="text-blue-600 font-semibold text-xs bg-blue-50 px-2 py-1 rounded border border-blue-200">
                                  {value}
                                </span>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* DR Servers Group */}
          <div className="bg-white rounded-lg border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
            {/* DR Group Header */}
            <div className="bg-purple-600 text-white p-4 rounded-t-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Server className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">
                    Disaster Recovery (DR) Servers
                  </h3>
                  <p className="text-purple-100 text-sm">
                    Backup and recovery servers
                  </p>
                </div>
              </div>
            </div>

            {/* DR Servers Content */}
            <div className="p-4 space-y-4">
              {servers
                .filter((server) => server.name.includes("DR"))
                .map((server) => {
                  const diskUsagePercent = getUsagePercentage(
                    server.diskUsed,
                    server.diskTotal,
                  );
                  return (
                    <div
                      key={server.id}
                      className="bg-purple-50 border border-purple-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                          <span className="font-semibold text-gray-800">
                            {server.name}
                          </span>
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                            {server.status}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600 font-mono">
                          {server.ip}
                        </span>
                      </div>

                      {/* Disk Usage */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <HardDrive className="h-4 w-4 text-purple-600" />
                            <span className="font-medium text-gray-700">
                              Disk Usage
                            </span>
                          </div>
                          <span className="text-xs text-gray-600">
                            {server.diskFree} GB free of {server.diskTotal} GB
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${diskUsagePercent}%` }}
                          ></div>
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          {diskUsagePercent.toFixed(1)}% used
                        </div>
                      </div>

                      {/* Repository Status */}
                      <div className="bg-white border border-purple-200 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-3">
                          <Database className="h-4 w-4 text-purple-600" />
                          <span className="font-medium text-gray-700">
                            Repository Status
                          </span>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(server.repositoryDetails).map(
                            ([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between items-center"
                              >
                                <span className="text-sm text-gray-600 capitalize">
                                  {key.replace(/([A-Z])/g, " $1").trim()}
                                </span>
                                <span className="text-purple-600 font-semibold text-xs bg-purple-50 px-2 py-1 rounded border border-purple-200">
                                  {value}
                                </span>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Network Topology & Connection Status */}
        <div className="mb-6 bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="border-b border-gray-100 p-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <Network className="h-5 w-5 mr-2 text-blue-600" />
              Connection Status
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Inter-server connectivity status across all nodes
            </p>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {/* Grouped Connection Display by Server Type */}
              <div className="space-y-4">
                {/* DC Servers Connections */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <h4 className="font-medium text-blue-700">
                      DC Servers Connections
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {/* DC Server 1 Inner Section */}
                    <div className="bg-white border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <h5 className="text-sm font-semibold text-blue-600">
                          DC Server 1 Connections
                        </h5>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center bg-blue-50 rounded px-3 py-1 border border-blue-100 text-sm">
                          <span className="text-gray-700">
                            DC Server 1 ↔ DC Server 2
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-blue-50 rounded px-3 py-1 border border-blue-100 text-sm">
                          <span className="text-gray-700">
                            DC Server 1 ↔ DR Server 1
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-blue-50 rounded px-3 py-1 border border-blue-100 text-sm">
                          <span className="text-gray-700">
                            DC Server 1 ↔ DR Server 2
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* DC Server 2 Inner Section */}
                    <div className="bg-white border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <h5 className="text-sm font-semibold text-blue-600">
                          DC Server 2 Connections
                        </h5>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center bg-blue-50 rounded px-3 py-1 border border-blue-100 text-sm">
                          <span className="text-gray-700">
                            DC Server 2 ↔ DC Server 1
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-blue-50 rounded px-3 py-1 border border-blue-100 text-sm">
                          <span className="text-gray-700">
                            DC Server 2 ↔ DR Server 1
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-blue-50 rounded px-3 py-1 border border-blue-100 text-sm">
                          <span className="text-gray-700">
                            DC Server 2 ↔ DR Server 2
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DR Servers Connections */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <h4 className="font-medium text-purple-700">
                      DR Servers Connections
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {/* DR Server 1 Inner Section */}
                    <div className="bg-white border border-purple-200 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <h5 className="text-sm font-semibold text-purple-600">
                          DR Server 1 Connections
                        </h5>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center bg-purple-50 rounded px-3 py-1 border border-purple-100 text-sm">
                          <span className="text-gray-700">
                            DR Server 1 ↔ DC Server 1
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-purple-50 rounded px-3 py-1 border border-purple-100 text-sm">
                          <span className="text-gray-700">
                            DR Server 1 ↔ DC Server 2
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-purple-50 rounded px-3 py-1 border border-purple-100 text-sm">
                          <span className="text-gray-700">
                            DR Server 1 ↔ DR Server 2
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* DR Server 2 Inner Section */}
                    <div className="bg-white border border-purple-200 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <h5 className="text-sm font-semibold text-purple-600">
                          DR Server 2 Connections
                        </h5>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center bg-purple-50 rounded px-3 py-1 border border-purple-100 text-sm">
                          <span className="text-gray-700">
                            DR Server 2 ↔ DC Server 1
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-purple-50 rounded px-3 py-1 border border-purple-100 text-sm">
                          <span className="text-gray-700">
                            DR Server 2 ↔ DC Server 2
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center bg-purple-50 rounded px-3 py-1 border border-purple-100 text-sm">
                          <span className="text-gray-700">
                            DR Server 2 ↔ DR Server 1
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-green-600 font-medium text-xs">
                              Connected
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Replication Status */}
        <div className="mb-6 bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="border-b border-gray-100 p-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <RefreshCw className="h-5 w-5 mr-2 text-green-600" />
              Replication Status
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Data replication status across all servers
            </p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-700">DC Server 2</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-green-600 font-semibold text-sm">
                      Success
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Source:</span>
                    <span className="text-gray-800">DC Server 1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last sync:</span>
                    <span className="text-gray-800">2 minutes ago</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-700">DR Server 1</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-green-600 font-semibold text-sm">
                      Success
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Source:</span>
                    <span className="text-gray-800">DC Server 1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last sync:</span>
                    <span className="text-gray-800">5 minutes ago</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-700">DR Server 2</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-green-600 font-semibold text-sm">
                      Success
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Source:</span>
                    <span className="text-gray-800">DC Server 1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last sync:</span>
                    <span className="text-gray-800">3 minutes ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Settings */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Agent DS Update Status */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                Agent DS Update Status
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                Desktop agents update status across the infrastructure
              </p>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    256
                  </div>
                  <div className="text-sm text-gray-600">Total Agents</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    248
                  </div>
                  <div className="text-sm text-gray-600">
                    Updated Successfully
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Update Progress</span>
                  <span>96.9%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: "96.9%" }}
                  ></div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Last Update Check:</span>
                  <span className="text-gray-800 font-medium">
                    2 minutes ago
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Notification Settings</h3>
                    <p className="text-orange-100 text-sm">
                      Alert configuration & recipients
                    </p>
                  </div>
                </div>
                <button className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors">
                  <Edit className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="font-semibold text-orange-700 text-sm">
                    Failover Alert Recipients
                  </span>
                </div>
                <p className="text-orange-600 text-xs">
                  Notifications will be sent immediately when failover events
                  occur
                </p>
              </div>

              <div className="space-y-3">
                <div className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          A
                        </span>
                      </div>
                      <div>
                        <p className="font-mono text-gray-800 text-sm font-medium">
                          admin@manage-engine.com
                        </p>
                        <p className="text-xs text-gray-500">
                          Primary Administrator
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-green-600 text-xs font-medium">
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-600 font-semibold text-sm">
                          S
                        </span>
                      </div>
                      <div>
                        <p className="font-mono text-gray-800 text-sm font-medium">
                          supervisor.change@domain.com
                        </p>
                        <p className="text-xs text-gray-500">
                          Change Supervisor
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-green-600 text-xs font-medium">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Notification Method:</span>
                  <span className="text-gray-800 font-medium bg-gray-100 px-2 py-1 rounded">
                    Email + SMS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Time Synchronization */}
        <div className="mt-6 bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="border-b border-gray-100 p-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-green-600" />
              Time Synchronization
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              System time synchronization status across all nodes
            </p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* DC Servers Time Sync */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <h4 className="font-medium text-green-700">
                    DC Servers Synchronization
                  </h4>
                </div>
                <div className="space-y-3">
                  <div className="bg-white border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-700">
                        DC Server 1
                      </span>
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 font-semibold text-sm">
                          Synchronized
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">NTP Server:</span>
                        <span className="text-gray-800">pool.ntp.org</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time Drift:</span>
                        <span className="text-green-600 font-medium">
                          ±0.02ms
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Sync:</span>
                        <span className="text-gray-800">30 seconds ago</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-700">
                        DC Server 2
                      </span>
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 font-semibold text-sm">
                          Synchronized
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">NTP Server:</span>
                        <span className="text-gray-800">pool.ntp.org</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time Drift:</span>
                        <span className="text-green-600 font-medium">
                          ±0.05ms
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Sync:</span>
                        <span className="text-gray-800">45 seconds ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* DR Servers Time Sync */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <h4 className="font-medium text-green-700">
                    DR Servers Synchronization
                  </h4>
                </div>
                <div className="space-y-3">
                  <div className="bg-white border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-700">
                        DR Server 1
                      </span>
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 font-semibold text-sm">
                          Synchronized
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">NTP Server:</span>
                        <span className="text-gray-800">pool.ntp.org</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time Drift:</span>
                        <span className="text-green-600 font-medium">
                          ±0.03ms
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Sync:</span>
                        <span className="text-gray-800">1 minute ago</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-green-200 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-700">
                        DR Server 2
                      </span>
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 font-semibold text-sm">
                          Synchronized
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">NTP Server:</span>
                        <span className="text-gray-800">pool.ntp.org</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time Drift:</span>
                        <span className="text-green-600 font-medium">
                          ±0.01ms
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Sync:</span>
                        <span className="text-gray-800">20 seconds ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overall Synchronization Status */}
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-500 p-2 rounded-full">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-700">
                      All Nodes Synchronized
                    </h4>
                    <p className="text-green-600 text-sm">
                      Maximum time drift: ±0.05ms • Network time protocol active
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">4/4</div>
                  <div className="text-xs text-green-600">Nodes Online</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
