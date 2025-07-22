import React, { useState, useEffect } from "react";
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
  Power,
  Wifi,
  Shield,
  Activity,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

interface ServerConnection {
  id: string;
  serverName: string;
  serverIP: string;
  databaseName: string;
  databaseIP: string;
  connectionStatus: "connected" | "disconnected" | "checking" | "error";
  responseTime?: number;
  lastChecked?: Date;
}

interface ValidationCheck {
  id: string;
  name: string;
  description: string;
  status: "pending" | "checking" | "success" | "warning" | "error";
  details?: string;
}

const StatusIcon: React.FC<{ status: string; className?: string }> = ({ status, className = "w-5 h-5" }) => {
  switch (status) {
    case "connected":
    case "success":
      return <CheckCircle className={`${className} text-green-600`} />;
    case "warning":
      return <AlertTriangle className={`${className} text-yellow-600`} />;
    case "error":
    case "disconnected":
      return <XCircle className={`${className} text-red-600`} />;
    case "checking":
      return <div className={`${className} border-2 border-blue-600 border-t-transparent rounded-full animate-spin`} />;
    default:
      return <div className={`${className} border-2 border-gray-300 rounded-full`} />;
  }
};

const ServerDatabaseCard: React.FC<{
  connection: ServerConnection;
  onTestConnection: (id: string) => void;
}> = ({ connection, onTestConnection }) => {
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
    <div className={`border-2 rounded-xl p-6 transition-all duration-300 ${getConnectionColor()}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Server className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{connection.serverName}</h3>
            <p className="text-sm text-gray-600">{connection.serverIP}</p>
          </div>
        </div>
        <StatusIcon status={connection.connectionStatus} className="w-6 h-6" />
      </div>

      {/* Connection Visualization */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          {/* Server */}
          <div className="flex flex-col items-center">
            <div className={`w-16 h-16 rounded-lg flex items-center justify-center border-2 ${
              connection.connectionStatus === 'connected' ? 'bg-blue-100 border-blue-300' : 
              connection.connectionStatus === 'checking' ? 'bg-yellow-100 border-yellow-300' :
              'bg-gray-100 border-gray-300'
            }`}>
              <Server className={`w-8 h-8 ${
                connection.connectionStatus === 'connected' ? 'text-blue-600' : 
                connection.connectionStatus === 'checking' ? 'text-yellow-600' :
                'text-gray-600'
              }`} />
            </div>
            <span className="text-xs text-gray-600 mt-2">Server</span>
          </div>

          {/* Connection Line with Animation */}
          <div className="flex-1 mx-4 relative">
            <div className="h-0.5 bg-gray-300 w-full relative">
              {connection.connectionStatus === 'connected' && (
                <div className="absolute inset-0 bg-green-500 w-full h-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-pulse"></div>
                </div>
              )}
              {connection.connectionStatus === 'checking' && (
                <div className="absolute inset-0 bg-blue-500 w-full h-full animate-pulse"></div>
              )}
              {connection.connectionStatus === 'error' && (
                <div className="absolute inset-0 bg-red-500 w-full h-full opacity-75"></div>
              )}
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {connection.connectionStatus === 'connected' && (
                <Wifi className="w-4 h-4 text-green-600" />
              )}
              {connection.connectionStatus === 'checking' && (
                <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
              )}
              {connection.connectionStatus === 'error' && (
                <XCircle className="w-4 h-4 text-red-600" />
              )}
            </div>
          </div>

          {/* Database */}
          <div className="flex flex-col items-center">
            <div className={`w-16 h-16 rounded-lg flex items-center justify-center border-2 ${
              connection.connectionStatus === 'connected' ? 'bg-green-100 border-green-300' : 
              connection.connectionStatus === 'checking' ? 'bg-yellow-100 border-yellow-300' :
              'bg-gray-100 border-gray-300'
            }`}>
              <Database className={`w-8 h-8 ${
                connection.connectionStatus === 'connected' ? 'text-green-600' : 
                connection.connectionStatus === 'checking' ? 'text-yellow-600' :
                'text-gray-600'
              }`} />
            </div>
            <span className="text-xs text-gray-600 mt-2">Database</span>
          </div>
        </div>
      </div>

      {/* Database Info */}
      <div className="mb-4 p-3 bg-white rounded-lg border">
        <div className="flex items-center gap-2 mb-2">
          <Database className="w-4 h-4 text-gray-600" />
          <span className="font-medium text-gray-900">{connection.databaseName}</span>
        </div>
        <p className="text-sm text-gray-600">{connection.databaseIP}</p>
      </div>

      {/* Connection Details */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Status:</span>
          <span className={`font-medium ${
            connection.connectionStatus === 'connected' ? 'text-green-600' :
            connection.connectionStatus === 'checking' ? 'text-blue-600' :
            'text-red-600'
          }`}>
            {connection.connectionStatus === 'connected' ? 'Connected' :
             connection.connectionStatus === 'checking' ? 'Testing...' :
             connection.connectionStatus === 'error' ? 'Connection Failed' :
             'Disconnected'}
          </span>
        </div>
        {connection.responseTime && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Response Time:</span>
            <span className="font-medium text-gray-900">{connection.responseTime}ms</span>
          </div>
        )}
        {connection.lastChecked && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Last Checked:</span>
            <span className="font-medium text-gray-900">
              {connection.lastChecked.toLocaleTimeString()}
            </span>
          </div>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={() => onTestConnection(connection.id)}
        disabled={connection.connectionStatus === 'checking'}
        className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
          connection.connectionStatus === 'checking'
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : connection.connectionStatus === 'connected'
              ? 'bg-green-100 text-green-700 hover:bg-green-200'
              : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {connection.connectionStatus === 'checking' ? (
          <>
            <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            Testing Connection...
          </>
        ) : connection.connectionStatus === 'connected' ? (
          <>
            <RotateCcw className="w-4 h-4" />
            Re-test Connection
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            Test Connection
          </>
        )}
      </button>
    </div>
  );
};

export default function ValidateArchitecture() {
  const [numServers, setNumServers] = useState(2);
  const [connections, setConnections] = useState<ServerConnection[]>([
    {
      id: "server1",
      serverName: "Primary Application Server",
      serverIP: "192.168.1.100",
      databaseName: "Primary MySQL Database",
      databaseIP: "192.168.1.150",
      connectionStatus: "disconnected",
    },
    {
      id: "server2",
      serverName: "Secondary Application Server",
      serverIP: "192.168.1.101",
      databaseName: "Secondary MySQL Database",
      databaseIP: "192.168.1.151",
      connectionStatus: "disconnected",
    },
    {
      id: "server3",
      serverName: "Load Balancer Server",
      serverIP: "192.168.1.102",
      databaseName: "Configuration Database",
      databaseIP: "192.168.1.152",
      connectionStatus: "disconnected",
    },
    {
      id: "server4",
      serverName: "Monitoring Server",
      serverIP: "192.168.1.103",
      databaseName: "Metrics Database",
      databaseIP: "192.168.1.153",
      connectionStatus: "disconnected",
    },
  ]);

  const [validationChecks] = useState<ValidationCheck[]>([
    {
      id: "network-connectivity",
      name: "Network Connectivity",
      description: "Verify network connectivity between servers and databases",
      status: "pending",
    },
    {
      id: "database-health",
      name: "Database Health",
      description: "Check database server health and availability",
      status: "pending",
    },
    {
      id: "authentication",
      name: "Authentication",
      description: "Validate database authentication and permissions",
      status: "pending",
    },
  ]);

  const testConnection = async (connectionId: string) => {
    setConnections(prev => 
      prev.map(conn => 
        conn.id === connectionId 
          ? { ...conn, connectionStatus: "checking" as const }
          : conn
      )
    );

    // Simulate connection test
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

    const success = Math.random() > 0.3; // 70% success rate for demo
    const responseTime = Math.floor(50 + Math.random() * 200);

    setConnections(prev =>
      prev.map(conn =>
        conn.id === connectionId
          ? {
              ...conn,
              connectionStatus: success ? "connected" : "error",
              responseTime: success ? responseTime : undefined,
              lastChecked: new Date(),
            }
          : conn
      )
    );
  };

  const testAllConnections = async () => {
    for (const connection of connections) {
      await testConnection(connection.id);
    }
  };

  const getOverallStatus = () => {
    const connectedCount = connections.filter(c => c.connectionStatus === "connected").length;
    const errorCount = connections.filter(c => c.connectionStatus === "error").length;
    const checkingCount = connections.filter(c => c.connectionStatus === "checking").length;

    if (checkingCount > 0) return "checking";
    if (errorCount > 0) return "error";
    if (connectedCount === connections.length) return "success";
    return "pending";
  };

  const overallStatus = getOverallStatus();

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
              <Shield className="w-6 h-6" />
              <h1 className="text-xl font-bold">Validate Architecture</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={testAllConnections}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Test All Connections
            </button>
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <div className={`border-l-4 px-6 py-4 ${
        overallStatus === "success"
          ? "bg-green-100 border-green-500"
          : overallStatus === "error"
            ? "bg-red-100 border-red-500"
            : overallStatus === "checking"
              ? "bg-blue-100 border-blue-500"
              : "bg-gray-100 border-gray-400"
      }`}>
        <div className="flex items-center gap-4">
          <StatusIcon status={overallStatus} className="w-6 h-6" />
          <div>
            <h2 className="font-semibold text-gray-900">
              Architecture Validation Status
            </h2>
            <p className="text-sm text-gray-600">
              {overallStatus === "success" && "All server-database connections are healthy"}
              {overallStatus === "error" && "Some connections have failed - check individual servers"}
              {overallStatus === "checking" && "Testing connections in progress..."}
              {overallStatus === "pending" && "Ready to validate architecture connections"}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Server Configuration */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-600" />
            Server Configuration
          </h3>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Monitor className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-gray-800">
                  Number of Servers
                </h4>
                <p className="text-sm text-gray-600">
                  Select how many servers you want to validate
                </p>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 max-w-lg">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNumServers(n)}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 font-medium text-sm ${
                    numServers === n
                      ? "border-blue-500 bg-blue-100 text-blue-800 shadow-md"
                      : "border-gray-300 bg-white text-gray-700 hover:border-blue-300"
                  }`}
                >
                  <Monitor
                    className={`w-4 h-4 ${
                      numServers === n ? "text-blue-600" : "text-gray-500"
                    }`}
                  />
                  <span>
                    {n} Server{n > 1 ? "s" : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Central Connection Hub */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" />
            Architecture Connection Hub
          </h3>
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <div className="relative">
              {/* Central Connection Box */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex flex-col items-center justify-center text-white shadow-xl border-4 border-white">
                  <Network className="w-8 h-8 mb-2" />
                  <span className="text-sm font-bold text-center">Central Hub</span>
                  <span className="text-xs opacity-90">Network Core</span>
                </div>
              </div>

              {/* Server Connections in Circle */}
              <div className="relative w-full h-96">
                {connections.slice(0, numServers).map((connection, index) => {
                  const angle = (index * 360) / numServers;
                  const radius = 140;
                  const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
                  const y = Math.sin((angle - 90) * Math.PI / 180) * radius;

                  return (
                    <div key={connection.id}>
                      {/* Connection Line */}
                      <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
                        <line
                          x1="0"
                          y1="0"
                          x2={x}
                          y2={y}
                          stroke={connection.connectionStatus === 'connected' ? '#10b981' :
                                 connection.connectionStatus === 'checking' ? '#3b82f6' :
                                 connection.connectionStatus === 'error' ? '#ef4444' : '#9ca3af'}
                          strokeWidth="3"
                          strokeDasharray={connection.connectionStatus === 'checking' ? '8,4' : 'none'}
                          className={connection.connectionStatus === 'checking' ? 'animate-pulse' : ''}
                        />
                        {/* Data flow animation */}
                        {connection.connectionStatus === 'connected' && (
                          <circle
                            r="3"
                            fill="#10b981"
                            opacity="0.8"
                          >
                            <animateMotion
                              dur="2s"
                              repeatCount="indefinite"
                              path={`M 0,0 L ${x},${y}`}
                            />
                          </circle>
                        )}
                      </svg>

                      {/* Server Node */}
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          top: `calc(50% + ${y}px)`,
                          left: `calc(50% + ${x}px)`,
                        }}
                      >
                        <div className={`w-24 h-24 rounded-xl flex flex-col items-center justify-center border-2 transition-all duration-300 ${
                          connection.connectionStatus === 'connected' ? 'bg-green-100 border-green-500' :
                          connection.connectionStatus === 'checking' ? 'bg-blue-100 border-blue-500' :
                          connection.connectionStatus === 'error' ? 'bg-red-100 border-red-500' :
                          'bg-gray-100 border-gray-300'
                        }`}>
                          <Server className={`w-6 h-6 mb-1 ${
                            connection.connectionStatus === 'connected' ? 'text-green-600' :
                            connection.connectionStatus === 'checking' ? 'text-blue-600' :
                            connection.connectionStatus === 'error' ? 'text-red-600' :
                            'text-gray-600'
                          }`} />
                          <StatusIcon status={connection.connectionStatus} className="w-4 h-4" />
                        </div>

                        {/* Server Info */}
                        <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 text-center min-w-max">
                          <div className="bg-white border border-gray-200 rounded-lg p-2 shadow-sm">
                            <div className="text-xs font-medium text-gray-900 mb-1">
                              {connection.serverName.split(' ')[0]}
                            </div>
                            <div className="text-xs text-gray-600">
                              {connection.serverIP}
                            </div>
                            {connection.responseTime && (
                              <div className="text-xs text-green-600 font-medium">
                                {connection.responseTime}ms
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Database Connection */}
                        <div
                          className="absolute"
                          style={{
                            top: index < 2 ? '-60px' : '60px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                          }}
                        >
                          <div className="flex flex-col items-center">
                            {/* Database Connection Line */}
                            <div className={`w-0.5 h-8 ${
                              connection.connectionStatus === 'connected' ? 'bg-green-500' :
                              connection.connectionStatus === 'checking' ? 'bg-blue-500' :
                              connection.connectionStatus === 'error' ? 'bg-red-500' :
                              'bg-gray-300'
                            }`}></div>

                            {/* Database Node */}
                            <div className={`w-16 h-16 rounded-lg flex items-center justify-center border-2 ${
                              connection.connectionStatus === 'connected' ? 'bg-green-50 border-green-400' :
                              connection.connectionStatus === 'checking' ? 'bg-blue-50 border-blue-400' :
                              connection.connectionStatus === 'error' ? 'bg-red-50 border-red-400' :
                              'bg-gray-50 border-gray-300'
                            }`}>
                              <Database className={`w-5 h-5 ${
                                connection.connectionStatus === 'connected' ? 'text-green-600' :
                                connection.connectionStatus === 'checking' ? 'text-blue-600' :
                                connection.connectionStatus === 'error' ? 'text-red-600' :
                                'text-gray-600'
                              }`} />
                            </div>

                            {/* Database Info */}
                            <div className="text-center mt-1">
                              <div className="text-xs font-medium text-gray-700">
                                DB {index + 1}
                              </div>
                              <div className="text-xs text-gray-500">
                                {connection.databaseIP}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Test Button */}
                        <button
                          onClick={() => testConnection(connection.id)}
                          disabled={connection.connectionStatus === 'checking'}
                          className={`absolute top-full mt-20 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded text-xs font-medium transition-all ${
                            connection.connectionStatus === 'checking'
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          {connection.connectionStatus === 'checking' ? 'Testing...' : 'Test'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Individual Server Details */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-600" />
            Server Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {connections.slice(0, numServers).map((connection) => (
              <ServerDatabaseCard
                key={connection.id}
                connection={connection}
                onTestConnection={testConnection}
              />
            ))}
          </div>
        </div>

        {/* Architecture Overview */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Architecture Overview
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-gray-600" />
                <span className="font-medium">Total Servers Configured</span>
              </div>
              <span className="font-bold text-blue-600">{numServers}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-gray-600" />
                <span className="font-medium">Connected Databases</span>
              </div>
              <span className="font-bold text-green-600">
                {connections.slice(0, numServers).filter(c => c.connectionStatus === "connected").length}/{numServers}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-gray-600" />
                <span className="font-medium">Architecture Health</span>
              </div>
              <span className={`font-bold ${
                overallStatus === "success" ? "text-green-600" :
                overallStatus === "error" ? "text-red-600" :
                overallStatus === "checking" ? "text-blue-600" :
                "text-gray-600"
              }`}>
                {overallStatus === "success" ? "Healthy" :
                 overallStatus === "error" ? "Issues Detected" :
                 overallStatus === "checking" ? "Validating..." :
                 "Not Validated"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
