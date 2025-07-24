import React from "react";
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
  Edit
} from "lucide-react";

const Dashboard: React.FC = () => {
  const diskSpaceData = {
    mainServer: { used: 23.56, total: 149.43, unit: "GB" },
    failoverServer: { used: 15.06, total: 149.43, unit: "GB" }
  };

  const getUsagePercentage = (used: number, total: number) => {
    return (used / total) * 100;
  };

  return (
    <div className="min-h-screen bg-tool-bg">
      {/* Header */}
      <div className="bg-tool-header text-white p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">ManageEngine OpManager</h1>
                <h2 className="text-xl font-semibold">Failover Server</h2>
              </div>
            </div>
            <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors">
              <Edit className="h-4 w-4" />
              <span>Edit Configuration</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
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
