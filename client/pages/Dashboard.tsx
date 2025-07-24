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
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-75 blur"></div>
                <Shield className="relative h-7 w-7 text-blue-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  ManageEngine OpManager
                </h1>
                <h2 className="text-lg font-semibold text-slate-300">Failover Server Dashboard</h2>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-xs text-slate-300">System Time</div>
                <div className="font-mono text-sm">{currentTime.toLocaleTimeString()}</div>
              </div>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Edit className="h-4 w-4" />
                <span className="font-medium text-sm">Edit Configuration</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {/* Server Topology Visualization */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <Network className="h-5 w-5 mr-2 text-blue-600" />
            Server Topology
          </h3>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center justify-center space-x-12">

              {/* Main Server */}
              <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-green-200 hover:shadow-xl transition-all duration-300">
                <div className="text-center space-y-3">
                  <div className="relative">
                    <Server className="h-12 w-12 text-green-600 mx-auto" />
                    <div className="absolute -top-1 -right-1">
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                        <Play className="h-2.5 w-2.5 text-white" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-green-700 mb-1">Main Server</h4>
                    <p className="text-green-600 font-mono text-sm">172.24.149.41</p>
                    <div className="flex items-center justify-center space-x-1 mt-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-600 font-semibold text-sm">ACTIVE</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="bg-green-50 border border-green-200 p-2 rounded-lg">
                      <Cpu className="h-4 w-4 text-green-600 mx-auto mb-1" />
                      <div className="text-green-700 font-medium text-xs">CPU: 45%</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 p-2 rounded-lg">
                      <HardDriveIcon className="h-4 w-4 text-green-600 mx-auto mb-1" />
                      <div className="text-green-700 font-medium text-xs">RAM: 62%</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 p-2 rounded-lg">
                      <Activity className="h-4 w-4 text-green-600 mx-auto mb-1" />
                      <div className="text-green-700 font-medium text-xs">Load: Low</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connection Indicator */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-16 h-1 bg-blue-400 rounded-full"></div>
                <div className="bg-white rounded-full p-2 shadow-md border-2 border-blue-200">
                  <Wifi className="h-5 w-5 text-blue-600" />
                </div>
                <div className="w-16 h-1 bg-blue-400 rounded-full"></div>
              </div>

              {/* Failover Server */}
              <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-yellow-200 hover:shadow-xl transition-all duration-300">
                <div className="text-center space-y-3">
                  <div className="relative">
                    <Server className="h-12 w-12 text-yellow-600 mx-auto" />
                    <div className="absolute -top-1 -right-1">
                      <div className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Pause className="h-2.5 w-2.5 text-white" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-yellow-700 mb-1">Failover Server</h4>
                    <p className="text-yellow-600 font-mono text-sm">172.24.149.222</p>
                    <div className="flex items-center justify-center space-x-1 mt-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-yellow-600 font-semibold text-sm">STANDBY</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="bg-yellow-50 border border-yellow-200 p-2 rounded-lg">
                      <Cpu className="h-4 w-4 text-yellow-600 mx-auto mb-1" />
                      <div className="text-yellow-700 font-medium text-xs">CPU: 12%</div>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 p-2 rounded-lg">
                      <HardDriveIcon className="h-4 w-4 text-yellow-600 mx-auto mb-1" />
                      <div className="text-yellow-700 font-medium text-xs">RAM: 28%</div>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 p-2 rounded-lg">
                      <Activity className="h-4 w-4 text-yellow-600 mx-auto mb-1" />
                      <div className="text-yellow-700 font-medium text-xs">Load: Idle</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* Configuration Details */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-blue-600" />
                Configuration Details
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-gray-700 font-medium text-sm">Virtual IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-3 py-1 rounded border text-sm">172.24.150.60</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-gray-700 font-medium text-sm">Main Server IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-3 py-1 rounded border text-sm">172.24.149.41 <span className="text-xs text-gray-500">(Static IP)</span></span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-gray-700 font-medium text-sm">Failover Server IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-3 py-1 rounded border text-sm">172.24.149.222 <span className="text-xs text-gray-500">(Static IP)</span></span>
              </div>
            </div>
          </div>

          {/* Replicability Details */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Database className="h-5 w-5 mr-2 text-purple-600" />
                Replicability Details
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                <span className="text-gray-700 font-medium text-sm">Main Server</span>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600 font-medium text-sm">Active</span>
                  <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded border border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-600 font-semibold text-sm">Reachable</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                <span className="text-gray-700 font-medium text-sm">Failover Server</span>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600 font-medium text-sm">Down / Leave Mind</span>
                  <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded border border-red-200">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-red-600 font-semibold text-sm">Not Reachable</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Replication Details */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <RefreshCw className="h-5 w-5 mr-2 text-indigo-600" />
                Replication Details
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-gray-700 font-medium text-sm">Replication Interval</span>
                <span className="text-gray-900 font-semibold bg-white px-3 py-1 rounded border text-sm">2 Minutes</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                <span className="text-gray-700 font-medium text-sm">Status</span>
                <div className="flex items-center space-x-2 bg-white px-3 py-1 rounded border border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-green-600 font-semibold text-sm">Success</span>
                </div>
              </div>
            </div>
          </div>

          {/* Free Disk Space */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <HardDrive className="h-5 w-5 mr-2 text-emerald-600" />
                Free Disk Space
              </h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-semibold text-sm">Main Server</span>
                  <span className="text-gray-600 font-medium bg-white px-2 py-1 rounded border text-xs">
                    {diskSpaceData.mainServer.used} {diskSpaceData.mainServer.unit} free of {diskSpaceData.mainServer.total} {diskSpaceData.mainServer.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-300 shadow-sm"
                    style={{ width: `${getUsagePercentage(diskSpaceData.mainServer.used, diskSpaceData.mainServer.total)}%` }}
                  ></div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-semibold text-sm">Failover Server</span>
                  <span className="text-gray-600 font-medium bg-white px-2 py-1 rounded border text-xs">
                    {diskSpaceData.failoverServer.used} {diskSpaceData.failoverServer.unit} free of {diskSpaceData.failoverServer.total} {diskSpaceData.failoverServer.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-300 shadow-sm"
                    style={{ width: `${getUsagePercentage(diskSpaceData.failoverServer.used, diskSpaceData.failoverServer.total)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Repository Details - Full Width */}
          <div className="xl:col-span-2 bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Database className="h-5 w-5 mr-2 text-orange-600" />
                Repository Details
              </h3>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-800 text-sm mb-3 pb-1 border-b border-gray-200">Main Server</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="text-gray-700 font-medium text-sm">Patch Store</span>
                      <span className="text-green-600 font-semibold bg-white px-2 py-1 rounded border border-green-200 text-sm">Successful</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="text-gray-700 font-medium text-sm">Software Repository</span>
                      <span className="text-green-600 font-semibold bg-white px-2 py-1 rounded border border-green-200 text-sm">Reachable</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-gray-800 text-sm mb-3 pb-1 border-b border-gray-200">Failover Server</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="text-gray-700 font-medium text-sm">Patch Store</span>
                      <span className="text-green-600 font-semibold bg-white px-2 py-1 rounded border border-green-200 text-sm">Successful</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="text-gray-700 font-medium text-sm">Software Repository</span>
                      <span className="text-green-600 font-semibold bg-white px-2 py-1 rounded border border-green-200 text-sm">Reachable</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Server Sync Details */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-600" />
                Server Sync Details
              </h3>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-green-800">Virtual IP - Update Status</p>
                      <p className="text-green-600 text-xs mt-1">Time on the Main and Failover server matched.</p>
                    </div>
                  </div>
                </div>

                <div className="text-center py-3">
                  <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-lg border border-green-200">
                    <Server className="h-4 w-4 text-green-600" />
                    <span className="text-green-800 font-bold text-sm">PRIMARY SERVER</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Details */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                Notification Details
              </h3>
              <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors">
                <Edit className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <p className="text-gray-700 font-medium text-sm">
                  Failover notifications will be sent to following email ID's:
                </p>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <div className="space-y-2">
                    <div className="bg-white border border-gray-200 rounded p-2">
                      <p className="font-mono text-gray-800 text-sm">admin@manage-engine.com</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded p-2">
                      <p className="font-mono text-gray-800 text-sm">supervisor.change@domain.com</p>
                    </div>
                  </div>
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
                <span className="text-xs">Last updated: {new Date().toLocaleTimeString()}</span>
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
