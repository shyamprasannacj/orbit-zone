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
  Globe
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
      id: 'primary',
      name: 'DC Server 1',
      ip: '192.168.1.10',
      status: 'Active',
      color: 'blue',
      icon: <Play className="h-3 w-3" />,
      statusIndicator: 'animate-pulse',
      diskUsed: 126.9,
      diskTotal: 149.4,
      diskFree: 23.5,
      diskUnit: 'GB',
      reachability: 'Reachable',
      repositoryDetails: {
        patchStore: 'Successful',
        softwareRepository: 'Reachable'
      },
      isPrimary: true,
      connectedServers: ['DC Server 2', 'DR Server 1', 'DR Server 2']
    },
    {
      id: 'secondary',
      name: 'DC Server 2',
      ip: '192.168.1.11',
      status: 'Active',
      color: 'blue',
      icon: <Play className="h-3 w-3" />,
      statusIndicator: 'animate-pulse',
      diskUsed: 104.2,
      diskTotal: 149.4,
      diskFree: 45.2,
      diskUnit: 'GB',
      reachability: 'Reachable',
      repositoryDetails: {
        patchStore: 'Successful',
        softwareRepository: 'Reachable'
      },
      isPrimary: false,
      lastReplication: '2 minutes ago',
      replicationStatus: 'Success',
      connectedServers: ['DC Server 1', 'DR Server 1', 'DR Server 2']
    },
    {
      id: 'backup',
      name: 'DR Server 1',
      ip: '192.168.1.12',
      status: 'Standby',
      color: 'blue',
      icon: <Pause className="h-3 w-3" />,
      statusIndicator: '',
      diskUsed: 59.7,
      diskTotal: 149.4,
      diskFree: 89.7,
      diskUnit: 'GB',
      reachability: 'Standby',
      repositoryDetails: {
        patchStore: 'Ready',
        softwareRepository: 'Synced'
      },
      isPrimary: false,
      lastReplication: '5 minutes ago',
      replicationStatus: 'Success',
      connectedServers: ['DC Server 1', 'DC Server 2', 'DR Server 2']
    },
    {
      id: 'archive',
      name: 'DR Server 2',
      ip: '192.168.1.13',
      status: 'Storage',
      color: 'blue',
      icon: <Database className="h-3 w-3" />,
      statusIndicator: '',
      diskUsed: 201.2,
      diskTotal: 500.0,
      diskFree: 298.8,
      diskUnit: 'GB',
      reachability: 'Available',
      repositoryDetails: {
        archiveStore: 'Active',
        backupRepository: 'Available'
      },
      isPrimary: false,
      lastReplication: '3 minutes ago',
      replicationStatus: 'Success',
      connectedServers: ['DC Server 1', 'DC Server 2', 'DR Server 1']
    }
  ];

  const getUsagePercentage = (used: number, total: number) => {
    return (used / total) * 100;
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      green: {
        bg: 'bg-green-50',
        border: 'border-green-300',
        text: 'text-green-700',
        accent: 'text-green-600',
        dot: 'bg-green-500',
        progress: 'bg-green-500',
        headerBg: 'bg-green-600',
        lightBg: 'bg-green-100',
        cardBorder: 'border-green-200'
      },
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-300',
        text: 'text-blue-700',
        accent: 'text-blue-600',
        dot: 'bg-blue-500',
        progress: 'bg-blue-500',
        headerBg: 'bg-blue-600',
        lightBg: 'bg-blue-100',
        cardBorder: 'border-blue-200'
      },
      yellow: {
        bg: 'bg-yellow-50',
        border: 'border-yellow-300',
        text: 'text-yellow-700',
        accent: 'text-yellow-600',
        dot: 'bg-yellow-500',
        progress: 'bg-yellow-500',
        headerBg: 'bg-yellow-600',
        lightBg: 'bg-yellow-100',
        cardBorder: 'border-yellow-200'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-300',
        text: 'text-purple-700',
        accent: 'text-purple-600',
        dot: 'bg-purple-500',
        progress: 'bg-purple-500',
        headerBg: 'bg-purple-600',
        lightBg: 'bg-purple-100',
        cardBorder: 'border-purple-200'
      }
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto p-4">
        
        {/* Virtual IP Configuration */}
        <div className="mb-6 bg-white rounded-lg p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Network className="h-6 w-6 mr-3 text-indigo-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">Failover Configuration</h2>
                <p className="text-gray-600">Virtual IP: <span className="font-mono font-semibold text-indigo-600">172.24.150.60</span></p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-600 font-semibold">System Operational</span>
            </div>
          </div>
        </div>

        {/* Configuration Details */}
        <div className="mb-6 bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="border-b border-gray-100 p-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-indigo-600" />
              Configuration Details
            </h3>
            <p className="text-gray-600 text-sm mt-1">Server network configuration and IP addresses</p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* DC Servers Section */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <h4 className="font-bold text-blue-700">Data Center (DC) Servers</h4>
                </div>
                <div className="space-y-3">
                  <div className="bg-white border border-blue-200 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">DC Server 1</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Primary</span>
                    </div>
                    <p className="text-sm text-gray-600 font-mono">IP: 192.168.1.10</p>
                  </div>
                  <div className="bg-white border border-blue-200 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">DC Server 2</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Secondary</span>
                    </div>
                    <p className="text-sm text-gray-600 font-mono">IP: 192.168.1.11</p>
                  </div>
                  <div className="bg-indigo-50 border border-indigo-200 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-indigo-700">DC Virtual IP</span>
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">Active</span>
                    </div>
                    <p className="text-sm text-indigo-600 font-mono">IP: 172.24.150.60</p>
                  </div>
                </div>
              </div>

              {/* DR Servers Section */}
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <h4 className="font-bold text-purple-700">Disaster Recovery (DR) Servers</h4>
                </div>
                <div className="space-y-3">
                  <div className="bg-white border border-purple-200 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">DR Server 1</span>
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">Standby</span>
                    </div>
                    <p className="text-sm text-gray-600 font-mono">IP: 192.168.1.12</p>
                  </div>
                  <div className="bg-white border border-purple-200 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">DR Server 2</span>
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Storage</span>
                    </div>
                    <p className="text-sm text-gray-600 font-mono">IP: 192.168.1.13</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-purple-700">DR Virtual IP</span>
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Standby</span>
                    </div>
                    <p className="text-sm text-purple-600 font-mono">IP: 172.24.150.61</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Network Topology & Connection Status */}
        <div className="mb-6 bg-white rounded-lg shadow-lg border border-gray-200">
          <div className="border-b border-gray-100 p-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center">
              <Wifi className="h-5 w-5 mr-2 text-blue-600" />
              Network Topology & Connection Status
            </h3>
            <p className="text-gray-600 text-sm mt-1">Inter-server connectivity status across all nodes</p>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {/* Grouped Connection Display by Server */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                {/* DC Server 1 Connections */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <h4 className="font-medium text-blue-700">DC Server 1 Connections</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DC Server 1 ↔ DC Server 2</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DC Server 1 ↔ DR Server 1</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DC Server 1 ��� DR Server 2</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DC Server 2 Connections */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <h4 className="font-medium text-blue-700">DC Server 2 Connections</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DC Server 2 ↔ DC Server 1</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DC Server 2 ↔ DR Server 1</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DC Server 2 ↔ DR Server 2</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DR Server 1 Connections */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <h4 className="font-medium text-purple-700">DR Server 1 Connections</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DR Server 1 ↔ DC Server 1</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DR Server 1 ↔ DC Server 2</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DR Server 1 ↔ DR Server 2</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DR Server 2 Connections */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <h4 className="font-medium text-purple-700">DR Server 2 Connections</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DR Server 2 ↔ DC Server 1</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DR Server 2 ↔ DC Server 2</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-white rounded p-2 border">
                      <span className="text-sm text-gray-700">DR Server 2 ↔ DR Server 1</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-600 font-medium text-xs">Connected</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Server Status Summary */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                {servers.map((server) => (
                  <div key={server.id} className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="font-medium text-blue-700 text-sm">{server.name}</span>
                    </div>
                    <span className="text-xs text-blue-600 bg-white px-2 py-1 rounded border">
                      {server.reachability}
                    </span>
                  </div>
                ))}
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
            <p className="text-gray-600 text-sm mt-1">Data replication status across all servers</p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-700">DC Server 2</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-green-600 font-semibold text-sm">Success</span>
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
                    <span className="text-green-600 font-semibold text-sm">Success</span>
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
                    <span className="text-green-600 font-semibold text-sm">Success</span>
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

        {/* Server Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {servers.map((server) => {
            const colors = getColorClasses(server.color);
            const diskUsagePercent = getUsagePercentage(server.diskUsed, server.diskTotal);
            
            return (
              <div key={server.id} className={`bg-white rounded-lg border-2 ${colors.cardBorder} shadow-lg hover:shadow-xl transition-all duration-300`}>
                {/* Server Header */}
                <div className={`${colors.headerBg} text-white p-4 rounded-t-lg`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`${colors.lightBg} p-2 rounded-lg`}>
                        <Server className={`h-6 w-6 ${colors.accent}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{server.name}</h3>
                        <p className="text-white/90 font-mono text-sm">{server.ip}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`${colors.dot} w-3 h-3 rounded-full ${server.statusIndicator}`}></div>
                      <div className="bg-white/20 p-1 rounded">
                        {server.icon}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                      Status: {server.status}
                    </span>
                  </div>
                </div>

                {/* Server Details */}
                <div className="p-4 space-y-4">

                  {/* Disk Usage */}
                  <div className={`${colors.bg} border ${colors.border} rounded-lg p-3`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <HardDrive className={`h-4 w-4 ${colors.accent}`} />
                        <span className="font-medium text-gray-700">Disk Usage</span>
                      </div>
                      <span className="text-xs text-gray-600">
                        {server.diskFree} GB free of {server.diskTotal} GB
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${colors.progress} h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${diskUsagePercent}%` }}
                      ></div>
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {diskUsagePercent.toFixed(1)}% used
                    </div>
                  </div>

                  {/* Repository Details */}
                  <div className={`${colors.bg} border ${colors.border} rounded-lg p-3`}>
                    <div className="flex items-center space-x-2 mb-3">
                      <Database className={`h-4 w-4 ${colors.accent}`} />
                      <span className="font-medium text-gray-700">Repository Status</span>
                    </div>
                    <div className="space-y-2">
                      {Object.entries(server.repositoryDetails).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <span className={`${colors.accent} font-semibold text-xs bg-white px-2 py-1 rounded border`}>
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>





                </div>
              </div>
            );
          })}
        </div>

        {/* Global Settings */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Replication Settings */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <RefreshCw className="h-5 w-5 mr-2 text-indigo-600" />
                Replication Settings
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border">
                <span className="text-gray-700 font-medium">Replication Interval</span>
                <span className="text-gray-900 font-semibold bg-white px-3 py-1 rounded border">2 Minutes</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                <span className="text-gray-700 font-medium">Replication Status</span>
                <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded border border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-600 font-semibold">Success</span>
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-800 font-medium text-sm">Virtual IP - Update Status</span>
                </div>
                <p className="text-green-600 text-xs mt-1">Time on the Main and Failover server matched.</p>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg">
            <div className="border-b border-gray-100 p-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                Notification Settings
              </h3>
              <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors">
                <Edit className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <p className="text-gray-700 font-medium text-sm mb-3">
                Failover notifications will be sent to:
              </p>
              <div className="space-y-2">
                <div className="bg-gray-50 border rounded p-2">
                  <p className="font-mono text-gray-800 text-sm">admin@manage-engine.com</p>
                </div>
                <div className="bg-gray-50 border rounded p-2">
                  <p className="font-mono text-gray-800 text-sm">supervisor.change@domain.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Footer */}
        <div className="mt-6 bg-white rounded-lg border border-gray-200 shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium text-sm">System Status: Operational</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <Clock className="h-3 w-3" />
                <span className="text-xs">Last updated: {currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors">
              <RefreshCw className="h-3 w-3" />
              <span className="text-sm">Refresh Status</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
