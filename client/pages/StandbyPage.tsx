import React from "react";
import {
  Server,
  Monitor,
  Users,
  Globe,
  Clock,
  Shield,
  AlertTriangle,
  ExternalLink,
  Pause,
  Play
} from "lucide-react";

const StandbyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-tool-bg">
      {/* Header with Warning */}
      <div className="bg-tool-header text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 to-orange-600/20"></div>
        <div className="max-w-4xl mx-auto relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Shield className="h-8 w-8" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold">ManageEngine</h1>
                <h2 className="text-xl font-semibold">OpManager</h2>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-yellow-500/20 px-4 py-2 rounded-lg border border-yellow-500/30">
              <Pause className="h-5 w-5 text-yellow-300" />
              <span className="text-yellow-100 font-medium">STANDBY MODE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-500 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-yellow-800">You are currently on the STANDBY server</h3>
              <p className="text-yellow-700 mt-1">This server is not actively handling network operations. To access the full OpManager interface, please switch to the primary server.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-8">
        {/* Primary Action - Go to Active Server */}
        <div className="text-center mb-12">
          <div className="bg-white rounded-xl border-2 border-green-200 p-8 shadow-lg">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Play className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Access the Active OpManager Server
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              The primary OpManager service is currently running and available at:
            </p>
            <a
              href="https://172.21.4.66:8061"
              className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <span>Go to Primary Server</span>
              <ExternalLink className="h-5 w-5" />
            </a>
            <div className="mt-4 text-sm text-gray-500">
              https://172.21.4.66:8061
            </div>
          </div>
        </div>

        {/* Server Status Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Current Server (Standby) */}
          <div className="bg-white rounded-lg border-2 border-gray-300 p-6 relative">
            <div className="absolute -top-3 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              CURRENT SERVER
            </div>
            <div className="pt-4">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-gray-100 border-2 border-gray-300 rounded-lg p-6 w-24 h-20 flex flex-col items-center justify-center relative opacity-75">
                  <Server className="h-6 w-6 text-gray-500 mb-1" />
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                  </div>
                  <div className="absolute -top-1 -right-1 bg-yellow-500 text-white rounded-full p-0.5">
                    <Pause className="h-2 w-2" />
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-600">Standby Server</h4>
                  <p className="text-sm text-gray-500 mt-1">Ready to activate</p>
                  <div className="flex items-center justify-center space-x-2 mt-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-xs text-yellow-600 font-medium">STANDBY</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Server */}
          <div className="bg-white rounded-lg border-2 border-green-300 p-6 relative">
            <div className="absolute -top-3 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              PRIMARY SERVER
            </div>
            <div className="pt-4">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 w-24 h-20 flex flex-col items-center justify-center relative">
                  <Server className="h-6 w-6 text-green-600 mb-1" />
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5">
                    <Play className="h-2 w-2" />
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-green-700">Active Server</h4>
                  <p className="text-sm text-green-600 mt-1">Handling all operations</p>
                  <div className="flex items-center justify-center space-x-2 mt-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600 font-medium">ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Network Users Info */}
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-6 mb-8">
          <div className="flex items-center justify-center space-x-6">
            <div className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-blue-600" />
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-center">
              <Monitor className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-sm text-blue-700 font-medium">Network Users</div>
              <div className="text-xs text-blue-600">Connected to Primary Server</div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-yellow-50 rounded-lg border border-yellow-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              <h4 className="font-semibold text-yellow-800">Limited Functionality</h4>
            </div>
            <p className="text-yellow-700">
              This standby server has limited functionality. For full network monitoring capabilities, please access the primary server.
            </p>
          </div>

          <div className="bg-green-50 rounded-lg border border-green-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <h4 className="font-semibold text-green-800">Automatic Failover</h4>
            </div>
            <p className="text-green-700">
              This server will automatically become active if the primary server becomes unavailable.
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <AlertTriangle className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-800">Important Notice</span>
            </div>
            <p className="text-gray-600">
              You are currently viewing the standby server interface. To perform network monitoring and management tasks,
              please switch to the <strong>primary server</strong> using the link above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandbyPage;
