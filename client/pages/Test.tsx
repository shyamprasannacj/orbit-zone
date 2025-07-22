import React, { useState } from "react";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Monitor,
  Play,
  RotateCcw,
  Database,
  Server,
  Network,
  Wifi,
  Activity,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ConnectionTestRequest, ConnectionTestResponse } from "@shared/api";

interface Connection {
  serverName: string;
  serverIP: string;
  databaseName: string;
  databaseIP: string;
  connectionStatus: "connected" | "disconnected" | "checking" | "error";
  responseTime?: number;
  lastChecked?: Date;
}

const StatusIcon: React.FC<{ status: string; className?: string }> = ({ 
  status, 
  className = "w-5 h-5" 
}) => {
  switch (status) {
    case "connected":
      return <CheckCircle className={`${className} text-green-600`} />;
    case "error":
    case "disconnected":
      return <XCircle className={`${className} text-red-600`} />;
    case "checking":
      return (
        <div className={`${className} border-2 border-blue-600 border-t-transparent rounded-full animate-spin`} />
      );
    default:
      return <div className={`${className} border-2 border-gray-300 rounded-full`} />;
  }
};

export default function Test() {
  const [connection, setConnection] = useState<Connection>({
    serverName: "Test Application Server",
    serverIP: "192.168.1.100",
    databaseName: "Test MySQL Database",
    databaseIP: "192.168.1.150",
    connectionStatus: "disconnected",
  });

  const testConnection = async () => {
    setConnection(prev => ({ ...prev, connectionStatus: "checking" }));

    try {
      const requestData: ConnectionTestRequest = {
        serverIP: connection.serverIP,
        databaseIP: connection.databaseIP,
        databaseType: 'mysql',
        databasePort: 3306
      };

      const response = await fetch('/api/test-connection', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ConnectionTestResponse = await response.json();

      // Calculate average response time if both are available
      let avgResponseTime: number | undefined;
      if (result.serverStatus.responseTime && result.databaseStatus.responseTime) {
        avgResponseTime = Math.round((result.serverStatus.responseTime + result.databaseStatus.responseTime) / 2);
      } else if (result.serverStatus.responseTime) {
        avgResponseTime = result.serverStatus.responseTime;
      } else if (result.databaseStatus.responseTime) {
        avgResponseTime = result.databaseStatus.responseTime;
      }

      setConnection(prev => ({
        ...prev,
        connectionStatus: result.overallStatus === "connected" ? "connected" : "error",
        responseTime: avgResponseTime,
        lastChecked: new Date(),
      }));

    } catch (error) {
      console.error('Connection test failed:', error);
      setConnection(prev => ({
        ...prev,
        connectionStatus: "error",
        responseTime: undefined,
        lastChecked: new Date(),
      }));
    }
  };

  const getConnectionColor = () => {
    switch (connection.connectionStatus) {
      case "connected":
        return "border-green-500 bg-green-50";
      case "disconnected":
      case "error":
        return "border-red-500 bg-red-50";
      case "checking":
        return "border-blue-500 bg-blue-50";
      default:
        return "border-gray-300 bg-gray-50";
    }
  };

  return (
    <div className="min-h-screen bg-tool-bg">
      {/* Header */}
      <div className="bg-tool-header text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-white hover:text-blue-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center gap-3">
              <Network className="w-6 h-6" />
              <h1 className="text-xl font-bold">Test Connection</h1>
            </div>
          </div>
          <button
            onClick={testConnection}
            disabled={connection.connectionStatus === "checking"}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {connection.connectionStatus === "checking" ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Testing...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Test Connection
              </>
            )}
          </button>
        </div>
      </div>

      {/* Status Summary */}
      <div className={`border-l-4 px-6 py-4 ${getConnectionColor()}`}>
        <div className="flex items-center gap-4">
          <StatusIcon status={connection.connectionStatus} className="w-6 h-6" />
          <div>
            <h2 className="font-semibold text-gray-900">
              Connection Status: {connection.connectionStatus === "connected" ? "Connected" :
                                connection.connectionStatus === "checking" ? "Testing..." :
                                connection.connectionStatus === "error" ? "Connection Failed" :
                                "Disconnected"}
            </h2>
            <p className="text-sm text-gray-600">
              {connection.connectionStatus === "connected" && "Server and database are communicating successfully"}
              {connection.connectionStatus === "checking" && "Testing server-database connection..."}
              {connection.connectionStatus === "error" && "Unable to establish connection between server and database"}
              {connection.connectionStatus === "disconnected" && "Ready to test server-database connection"}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto">
        {/* Main Connection Display */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-8 flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" />
            Server-Database Connection Test
          </h3>

          {/* Connection Visualization */}
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-16">
              {/* Server */}
              <div className="text-center">
                <div className={`w-32 h-32 rounded-xl flex flex-col items-center justify-center border-4 transition-all duration-300 ${
                  connection.connectionStatus === 'connected' ? 'bg-blue-100 border-blue-500 shadow-lg' :
                  connection.connectionStatus === 'checking' ? 'bg-yellow-100 border-yellow-500 shadow-lg animate-pulse' :
                  connection.connectionStatus === 'error' ? 'bg-red-100 border-red-500' :
                  'bg-gray-100 border-gray-300'
                }`}>
                  <Server className={`w-12 h-12 mb-2 ${
                    connection.connectionStatus === 'connected' ? 'text-blue-600' :
                    connection.connectionStatus === 'checking' ? 'text-yellow-600' :
                    connection.connectionStatus === 'error' ? 'text-red-600' :
                    'text-gray-600'
                  }`} />
                  <StatusIcon status={connection.connectionStatus} className="w-6 h-6" />
                </div>
                
                <div className="mt-4 p-3 bg-white border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-1">{connection.serverName}</h4>
                  <p className="text-sm text-gray-600">{connection.serverIP}</p>
                  <div className="mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-medium">
                    SERVER
                  </div>
                </div>
              </div>

              {/* Connection Line */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  {/* Horizontal Connection Line */}
                  <div className={`w-48 h-1 rounded-full transition-all duration-300 ${
                    connection.connectionStatus === 'connected' ? 'bg-green-500' :
                    connection.connectionStatus === 'checking' ? 'bg-blue-500 animate-pulse' :
                    connection.connectionStatus === 'error' ? 'bg-red-500' :
                    'bg-gray-300'
                  }`}>
                    {/* Data flow animation for connected state */}
                    {connection.connectionStatus === 'connected' && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-pulse rounded-full"></div>
                    )}
                  </div>
                  
                  {/* Connection Icon */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-gray-300 rounded-full p-2">
                    {connection.connectionStatus === 'connected' && (
                      <Wifi className="w-4 h-4 text-green-600" />
                    )}
                    {connection.connectionStatus === 'checking' && (
                      <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
                    )}
                    {connection.connectionStatus === 'error' && (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                    {connection.connectionStatus === 'disconnected' && (
                      <Network className="w-4 h-4 text-gray-600" />
                    )}
                  </div>
                </div>

                {/* Connection Info */}
                <div className="mt-4 text-center">
                  <div className="text-xs text-gray-500 mb-1">CONNECTION</div>
                  {connection.responseTime && (
                    <div className="text-sm font-medium text-green-600">
                      {connection.responseTime}ms
                    </div>
                  )}
                  {connection.lastChecked && (
                    <div className="text-xs text-gray-500">
                      Last tested: {connection.lastChecked.toLocaleTimeString()}
                    </div>
                  )}
                </div>
              </div>

              {/* Database */}
              <div className="text-center">
                <div className={`w-32 h-32 rounded-xl flex flex-col items-center justify-center border-4 transition-all duration-300 ${
                  connection.connectionStatus === 'connected' ? 'bg-green-100 border-green-500 shadow-lg' :
                  connection.connectionStatus === 'checking' ? 'bg-yellow-100 border-yellow-500 shadow-lg animate-pulse' :
                  connection.connectionStatus === 'error' ? 'bg-red-100 border-red-500' :
                  'bg-gray-100 border-gray-300'
                }`}>
                  <Database className={`w-12 h-12 mb-2 ${
                    connection.connectionStatus === 'connected' ? 'text-green-600' :
                    connection.connectionStatus === 'checking' ? 'text-yellow-600' :
                    connection.connectionStatus === 'error' ? 'text-red-600' :
                    'text-gray-600'
                  }`} />
                  <StatusIcon status={connection.connectionStatus} className="w-6 h-6" />
                </div>
                
                <div className="mt-4 p-3 bg-white border border-gray-200 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-1">{connection.databaseName}</h4>
                  <p className="text-sm text-gray-600">{connection.databaseIP}</p>
                  <div className="mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                    DATABASE
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Test Button */}
          <div className="mt-8 text-center">
            <button
              onClick={testConnection}
              disabled={connection.connectionStatus === "checking"}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-3 mx-auto ${
                connection.connectionStatus === "checking"
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : connection.connectionStatus === "connected"
                    ? "bg-green-100 text-green-700 hover:bg-green-200 border-2 border-green-300"
                    : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg"
              }`}
            >
              {connection.connectionStatus === "checking" ? (
                <>
                  <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                  Testing Connection...
                </>
              ) : connection.connectionStatus === "connected" ? (
                <>
                  <RotateCcw className="w-5 h-5" />
                  Re-test Connection
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Test Connection
                </>
              )}
            </button>
          </div>
        </div>

        {/* Connection Details */}
        <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Connection Details</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Server Status</label>
                <div className={`mt-1 px-3 py-2 rounded-lg text-sm font-medium ${
                  connection.connectionStatus === 'connected' ? 'bg-green-100 text-green-800' :
                  connection.connectionStatus === 'checking' ? 'bg-blue-100 text-blue-800' :
                  connection.connectionStatus === 'error' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {connection.connectionStatus === 'connected' ? 'Online & Responsive' :
                   connection.connectionStatus === 'checking' ? 'Testing...' :
                   connection.connectionStatus === 'error' ? 'Connection Failed' :
                   'Ready to Test'}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Server IP</label>
                <div className="mt-1 px-3 py-2 bg-gray-50 rounded-lg text-sm">
                  {connection.serverIP}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700">Database Status</label>
                <div className={`mt-1 px-3 py-2 rounded-lg text-sm font-medium ${
                  connection.connectionStatus === 'connected' ? 'bg-green-100 text-green-800' :
                  connection.connectionStatus === 'checking' ? 'bg-blue-100 text-blue-800' :
                  connection.connectionStatus === 'error' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {connection.connectionStatus === 'connected' ? 'Connected & Accessible' :
                   connection.connectionStatus === 'checking' ? 'Testing...' :
                   connection.connectionStatus === 'error' ? 'Connection Failed' :
                   'Ready to Test'}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Database IP</label>
                <div className="mt-1 px-3 py-2 bg-gray-50 rounded-lg text-sm">
                  {connection.databaseIP}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
