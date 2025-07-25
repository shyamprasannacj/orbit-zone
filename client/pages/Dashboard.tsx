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


      <div className="max-w-7xl mx-auto p-4">
        {/* Server Diagram */}
        <div className="mb-6 bg-white rounded-lg p-6 shadow-lg border border-gray-200">
          <div className="flex items-center justify-center space-x-6">

            {/* Primary Server */}
            <div className="text-center">
              <div className="relative mb-3">
                <div className="bg-green-50 border-2 border-green-300 rounded-lg p-3 w-20 h-16 flex flex-col items-center justify-center">
                  <Server className="h-6 w-6 text-green-600 mb-1" />
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-1">
                  <Play className="h-2 w-2" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-green-700 text-xs">Primary Server</h4>
                <p className="text-green-600 font-mono text-xs">192.168.1.10</p>
                <p className="text-green-600 text-xs">Active</p>
              </div>
            </div>

            {/* Connection Line */}
            <div className="flex items-center">
              <div className="w-12 h-0.5 bg-gray-300"></div>
            </div>

            {/* Secondary Server */}
            <div className="text-center">
              <div className="relative mb-3">
                <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-3 w-20 h-16 flex flex-col items-center justify-center">
                  <Server className="h-6 w-6 text-blue-600 mb-1" />
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-blue-500 text-white rounded-full p-1">
                  <Play className="h-2 w-2" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-blue-700 text-xs">Secondary Server</h4>
                <p className="text-blue-600 font-mono text-xs">192.168.1.11</p>
                <p className="text-blue-600 text-xs">Active</p>
              </div>
            </div>

            {/* Connection Line */}
            <div className="flex items-center">
              <div className="w-12 h-0.5 bg-gray-300"></div>
            </div>

            {/* Backup Server */}
            <div className="text-center">
              <div className="relative mb-3">
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-3 w-20 h-16 flex flex-col items-center justify-center">
                  <Server className="h-6 w-6 text-yellow-600 mb-1" />
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-yellow-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-yellow-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-yellow-400 rounded-full"></div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full p-1">
                  <Pause className="h-2 w-2" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-700 text-xs">Backup Server</h4>
                <p className="text-yellow-600 font-mono text-xs">192.168.1.12</p>
                <p className="text-yellow-600 text-xs">Standby</p>
              </div>
            </div>

            {/* Connection Line */}
            <div className="flex items-center">
              <div className="w-12 h-0.5 bg-gray-300"></div>
            </div>

            {/* Archive Server */}
            <div className="text-center">
              <div className="relative mb-3">
                <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-3 w-20 h-16 flex flex-col items-center justify-center">
                  <Server className="h-6 w-6 text-purple-600 mb-1" />
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-purple-500 text-white rounded-full p-1">
                  <Database className="h-2 w-2" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-purple-700 text-xs">Archive Server</h4>
                <p className="text-purple-600 font-mono text-xs">192.168.1.13</p>
                <p className="text-purple-600 text-xs">Storage</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Configuration Details */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-blue-600" />
                Configuration Details
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-gray-700 font-medium text-sm">Virtual IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-2 py-1 rounded border text-sm">172.24.150.60</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-green-50 rounded-lg border border-green-100">
                <span className="text-gray-700 font-medium text-sm">Primary Server IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-2 py-1 rounded border text-sm">192.168.1.10</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg border border-blue-100">
                <span className="text-gray-700 font-medium text-sm">Secondary Server IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-2 py-1 rounded border text-sm">192.168.1.11</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded-lg border border-yellow-100">
                <span className="text-gray-700 font-medium text-sm">Backup Server IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-2 py-1 rounded border text-sm">192.168.1.12</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-purple-50 rounded-lg border border-purple-100">
                <span className="text-gray-700 font-medium text-sm">Archive Server IP</span>
                <span className="font-mono text-gray-900 font-semibold bg-white px-2 py-1 rounded border text-sm">192.168.1.13</span>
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
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center p-2 bg-green-50 rounded-lg border border-green-200">
                <span className="text-gray-700 font-medium text-sm">Primary Server</span>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded border border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-600 font-semibold text-xs">Reachable</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center p-2 bg-blue-50 rounded-lg border border-blue-200">
                <span className="text-gray-700 font-medium text-sm">Secondary Server</span>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded border border-blue-200">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-blue-600 font-semibold text-xs">Reachable</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                <span className="text-gray-700 font-medium text-sm">Backup Server</span>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded border border-yellow-200">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-yellow-600 font-semibold text-xs">Standby</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center p-2 bg-purple-50 rounded-lg border border-purple-200">
                <span className="text-gray-700 font-medium text-sm">Archive Server</span>
                <div className="flex items-center space-x-1">
                  <div className="flex items-center space-x-1 bg-white px-2 py-1 rounded border border-purple-200">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-purple-600 font-semibold text-xs">Available</span>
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
            <div className="p-4 space-y-3">
              <div className="p-2 bg-green-50 rounded-lg border border-green-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 font-semibold text-sm">Primary Server</span>
                  <span className="text-gray-600 font-medium bg-white px-2 py-1 rounded border text-xs">
                    23.5 GB free of 149.4 GB
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                  <div className="bg-green-500 h-2 rounded-full transition-all duration-300 shadow-sm" style={{ width: "16%" }}></div>
                </div>
              </div>

              <div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 font-semibold text-sm">Secondary Server</span>
                  <span className="text-gray-600 font-medium bg-white px-2 py-1 rounded border text-xs">
                    45.2 GB free of 149.4 GB
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                  <div className="bg-blue-500 h-2 rounded-full transition-all duration-300 shadow-sm" style={{ width: "30%" }}></div>
                </div>
              </div>

              <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 font-semibold text-sm">Backup Server</span>
                  <span className="text-gray-600 font-medium bg-white px-2 py-1 rounded border text-xs">
                    89.7 GB free of 149.4 GB
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                  <div className="bg-yellow-500 h-2 rounded-full transition-all duration-300 shadow-sm" style={{ width: "60%" }}></div>
                </div>
              </div>

              <div className="p-2 bg-purple-50 rounded-lg border border-purple-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 font-semibold text-sm">Archive Server</span>
                  <span className="text-gray-600 font-medium bg-white px-2 py-1 rounded border text-xs">
                    298.8 GB free of 500.0 GB
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                  <div className="bg-purple-500 h-2 rounded-full transition-all duration-300 shadow-sm" style={{ width: "60%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Repository Details - Span 2 columns */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="border-b border-gray-100 p-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <Database className="h-5 w-5 mr-2 text-orange-600" />
                Repository Details
              </h3>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-bold text-green-800 text-sm mb-2 pb-1 border-b border-green-200">Primary Server</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-green-200">
                      <span className="text-gray-700 font-medium text-xs">Patch Store</span>
                      <span className="text-green-600 font-semibold bg-white px-2 py-1 rounded border border-green-200 text-xs">Successful</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-green-200">
                      <span className="text-gray-700 font-medium text-xs">Software Repository</span>
                      <span className="text-green-600 font-semibold bg-white px-2 py-1 rounded border border-green-200 text-xs">Reachable</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-blue-800 text-sm mb-2 pb-1 border-b border-blue-200">Secondary Server</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-blue-50 rounded border border-blue-200">
                      <span className="text-gray-700 font-medium text-xs">Patch Store</span>
                      <span className="text-blue-600 font-semibold bg-white px-2 py-1 rounded border border-blue-200 text-xs">Successful</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-blue-50 rounded border border-blue-200">
                      <span className="text-gray-700 font-medium text-xs">Software Repository</span>
                      <span className="text-blue-600 font-semibold bg-white px-2 py-1 rounded border border-blue-200 text-xs">Reachable</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-yellow-800 text-sm mb-2 pb-1 border-b border-yellow-200">Backup Server</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-yellow-50 rounded border border-yellow-200">
                      <span className="text-gray-700 font-medium text-xs">Patch Store</span>
                      <span className="text-yellow-600 font-semibold bg-white px-2 py-1 rounded border border-yellow-200 text-xs">Ready</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-yellow-50 rounded border border-yellow-200">
                      <span className="text-gray-700 font-medium text-xs">Software Repository</span>
                      <span className="text-yellow-600 font-semibold bg-white px-2 py-1 rounded border border-yellow-200 text-xs">Synced</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-purple-800 text-sm mb-2 pb-1 border-b border-purple-200">Archive Server</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-purple-50 rounded border border-purple-200">
                      <span className="text-gray-700 font-medium text-xs">Archive Store</span>
                      <span className="text-purple-600 font-semibold bg-white px-2 py-1 rounded border border-purple-200 text-xs">Active</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-purple-50 rounded border border-purple-200">
                      <span className="text-gray-700 font-medium text-xs">Backup Repository</span>
                      <span className="text-purple-600 font-semibold bg-white px-2 py-1 rounded border border-purple-200 text-xs">Available</span>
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
