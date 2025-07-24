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

  const diskSpaceData = {
    mainServer: { used: 23.56, total: 149.43, unit: "GB" },
    failoverServer: { used: 15.06, total: 149.43, unit: "GB" }
  };

  const getUsagePercentage = (used: number, total: number) => {
    return (used / total) * 100;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-75 blur"></div>
                <Shield className="relative h-10 w-10 text-blue-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  ManageEngine OpManager
                </h1>
                <h2 className="text-xl font-semibold text-slate-300">Failover Server Dashboard</h2>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-slate-300">System Time</div>
                <div className="font-mono text-lg">{currentTime.toLocaleTimeString()}</div>
              </div>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Edit className="h-5 w-5" />
                <span className="font-medium">Edit Configuration</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Server Topology Visualization */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <Network className="h-7 w-7 mr-3 text-blue-600" />
            Server Topology
          </h3>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
            <div className="flex items-center justify-center space-x-16">

              {/* Main Server */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl opacity-75 blur-lg group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-xl border-2 border-green-200 hover:border-green-300 transition-all duration-300">
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <Server className="h-16 w-16 text-green-600 mx-auto" />
                      <div className="absolute -top-2 -right-2">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                          <Play className="h-3 w-3 text-white" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-green-700">Main Server</h4>
                      <p className="text-green-600 font-mono text-sm">172.24.149.41</p>
                      <div className="flex items-center justify-center space-x-2 mt-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-600 font-semibold">ACTIVE</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <Cpu className="h-4 w-4 text-green-600 mx-auto mb-1" />
                        <div className="text-green-700 font-medium">CPU: 45%</div>
                      </div>
                      <div className="bg-green-100 p-2 rounded-lg">
                        <HardDriveIcon className="h-4 w-4 text-green-600 mx-auto mb-1" />
                        <div className="text-green-700 font-medium">RAM: 62%</div>
                      </div>
                      <div className="bg-green-100 p-2 rounded-lg">
                        <Activity className="h-4 w-4 text-green-600 mx-auto mb-1" />
                        <div className="text-green-700 font-medium">Load: Low</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connection Lines */}
              <div className="flex flex-col items-center space-y-4">
                <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                <div className="bg-white rounded-full p-3 shadow-lg border-2 border-blue-200">
                  <Wifi className="h-6 w-6 text-blue-600" />
                </div>
                <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full animate-pulse"></div>
              </div>

              {/* Failover Server */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl opacity-60 blur-lg group-hover:opacity-90 transition-opacity"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-xl border-2 border-yellow-200 hover:border-yellow-300 transition-all duration-300">
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <Server className="h-16 w-16 text-yellow-600 mx-auto" />
                      <div className="absolute -top-2 -right-2">
                        <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Pause className="h-3 w-3 text-white" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-yellow-700">Failover Server</h4>
                      <p className="text-yellow-600 font-mono text-sm">172.24.149.222</p>
                      <div className="flex items-center justify-center space-x-2 mt-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-yellow-600 font-semibold">STANDBY</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-yellow-100 p-2 rounded-lg">
                        <Cpu className="h-4 w-4 text-yellow-600 mx-auto mb-1" />
                        <div className="text-yellow-700 font-medium">CPU: 12%</div>
                      </div>
                      <div className="bg-yellow-100 p-2 rounded-lg">
                        <HardDriveIcon className="h-4 w-4 text-yellow-600 mx-auto mb-1" />
                        <div className="text-yellow-700 font-medium">RAM: 28%</div>
                      </div>
                      <div className="bg-yellow-100 p-2 rounded-lg">
                        <Activity className="h-4 w-4 text-yellow-600 mx-auto mb-1" />
                        <div className="text-yellow-700 font-medium">Load: Idle</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connection to Users */}
              <div className="flex flex-col items-center space-y-4">
                <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full animate-pulse"></div>
                <div className="bg-white rounded-full p-3 shadow-lg border-2 border-blue-200">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-green-400 rounded-full animate-pulse"></div>
              </div>

              {/* Network Users */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl opacity-60 blur-lg group-hover:opacity-90 transition-opacity"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-200 hover:border-blue-300 transition-all duration-300">
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <Users className="h-16 w-16 text-blue-600 mx-auto" />
                      <div className="absolute -top-2 -right-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                          <Monitor className="h-3 w-3 text-white" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-blue-700">Network Users</h4>
                      <p className="text-blue-600 text-sm">Connected Clients</p>
                      <div className="flex items-center justify-center space-x-2 mt-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-blue-600 font-semibold">247 ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          
          {/* Configuration Details */}
          <div className="bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800">Configuration Details</h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Virtual IP</span>
                <span className="font-mono text-gray-800">172.24.150.60</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Main Server IP</span>
                <span className="font-mono text-gray-800">172.24.149.41 (Static IP)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Failover Server IP</span>
                <span className="font-mono text-gray-800">172.24.149.222 (Static IP)</span>
              </div>
            </div>
          </div>

          {/* Replicability Details */}
          <div className="bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800">Replicability Details</h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Main Server</span>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">Active</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-600 text-sm">Reachable</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Failover Server</span>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">Down / Leave Mind</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-red-600 text-sm">Not Reachable</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Replication Details */}
          <div className="bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800">Replication Details</h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Replication Interval</span>
                <span className="text-gray-800">2 Minutes</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Status</span>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-600">Success</span>
                </div>
              </div>
            </div>
          </div>

          {/* Free Disk Space */}
          <div className="bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800">Free Disk Space</h3>
            </div>
            <div className="p-4 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Main Server</span>
                  <span className="text-sm text-gray-500">
                    {diskSpaceData.mainServer.used} {diskSpaceData.mainServer.unit} free of {diskSpaceData.mainServer.total} {diskSpaceData.mainServer.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-green-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${getUsagePercentage(diskSpaceData.mainServer.used, diskSpaceData.mainServer.total)}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Failover Server</span>
                  <span className="text-sm text-gray-500">
                    {diskSpaceData.failoverServer.used} {diskSpaceData.failoverServer.unit} free of {diskSpaceData.failoverServer.total} {diskSpaceData.failoverServer.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-green-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${getUsagePercentage(diskSpaceData.failoverServer.used, diskSpaceData.failoverServer.total)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Repository Details - Full Width */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800">Repository Details</h3>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-medium text-gray-700 mb-4">Main Server</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Patch Store</span>
                      <span className="text-gray-800">Successful</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Software Repository</span>
                      <span className="text-gray-800">Reachable</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 mb-4">Failover Server</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Patch Store</span>
                      <span className="text-gray-800">Successful</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Software Repository</span>
                      <span className="text-gray-800">Reachable</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Server Sync Details */}
          <div className="bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800">Server Sync Details</h3>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-green-800 font-medium">Virtual IP - Update Status</p>
                    <p className="text-xs text-green-600 mt-1">Time on the Main and Failover server matched.</p>
                  </div>
                </div>
                
                <div className="text-center py-4">
                  <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
                    <Server className="h-5 w-5 text-green-600" />
                    <span className="text-green-800 font-semibold">PRIMARY SERVER</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Details */}
          <div className="bg-white rounded-lg border border-tool-border shadow-sm">
            <div className="border-b border-gray-200 p-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Notification Details</h3>
              <button className="text-gray-400 hover:text-gray-600">
                <Edit className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Failover notifications will be sent to following email ID's.
                </p>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <p className="text-sm text-gray-700">
                    admin@manage-engine.com<br />
                    supervisor.change@domain.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Footer */}
        <div className="mt-8 bg-white rounded-lg border border-tool-border shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">System Status: Operational</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <Clock className="h-4 w-4" />
                <span className="text-sm">Last updated: {new Date().toLocaleTimeString()}</span>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <RefreshCw className="h-4 w-4" />
              <span>Refresh Status</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
