import React from "react";
import { 
  Server, 
  Monitor, 
  Users, 
  Globe, 
  ArrowRight,
  Clock,
  Shield,
  AlertTriangle 
} from "lucide-react";

const StandbyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-tool-bg">
      {/* Header */}
      <div className="bg-tool-header text-white p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-bold">ManageEngine</h1>
              <h2 className="text-xl font-semibold">OpManager</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-8">
        {/* Status Message */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            This server is in <span className="text-tool-blue font-bold">standby mode</span>.
          </h3>
          <p className="text-gray-600 text-lg">
            OpManager service is currently running at
          </p>
          <div className="mt-4">
            <a 
              href="https://172.21.4.66:8061" 
              className="inline-block bg-tool-blue text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors"
            >
              https://172.21.4.66:8061
            </a>
          </div>
        </div>

        {/* Server Architecture Diagram */}
        <div className="bg-white rounded-lg border border-tool-border p-8 shadow-sm">
          <div className="flex items-center justify-center space-x-12">
            
            {/* Standby Server */}
            <div className="flex flex-col items-center space-y-4">
              <div className="text-sm text-gray-500 font-medium">Standby Server</div>
              <div className="bg-gray-100 border-2 border-gray-300 rounded-lg p-6 w-32 h-24 flex flex-col items-center justify-center relative">
                <Server className="h-8 w-8 text-gray-500 mb-1" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-500 text-white rounded-full p-1">
                  <Clock className="h-3 w-3" />
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center">
              <ArrowRight className="h-6 w-6 text-gray-400" />
            </div>

            {/* Primary Server */}
            <div className="flex flex-col items-center space-y-4">
              <div className="text-sm text-gray-500 font-medium">Primary Server</div>
              <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 w-32 h-24 flex flex-col items-center justify-center relative">
                <Server className="h-8 w-8 text-green-600 mb-1" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1">
                  <Shield className="h-3 w-3" />
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center">
              <ArrowRight className="h-6 w-6 text-gray-400" />
            </div>

            {/* Users/Network */}
            <div className="flex flex-col items-center space-y-4">
              <div className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-gray-500" />
                <Users className="h-5 w-5 text-gray-500" />
              </div>
              <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 w-32 h-24 flex flex-col items-center justify-center">
                <Monitor className="h-8 w-8 text-blue-600 mb-2" />
                <div className="text-xs text-blue-600 font-medium">Network Users</div>
              </div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="mt-8 flex justify-center">
            <div className="w-3/4 h-px bg-gray-300 relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4">
                <div className="text-xs text-gray-500">Active Connection</div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-tool-border p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <h4 className="font-semibold text-gray-800">Standby Mode Status</h4>
            </div>
            <p className="text-gray-600">
              This server is currently in standby mode and ready to take over if the primary server becomes unavailable.
            </p>
          </div>

          <div className="bg-white rounded-lg border border-tool-border p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <h4 className="font-semibold text-gray-800">Primary Server Status</h4>
            </div>
            <p className="text-gray-600">
              Primary server is operational and handling all network monitoring operations.
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-500 text-sm">
            <AlertTriangle className="h-4 w-4" />
            <span>Automatic failover will activate if primary server becomes unavailable</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandbyPage;
