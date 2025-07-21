import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Activity,
  Server,
  Shield,
  Users,
  Monitor,
  Settings,
} from "lucide-react";

interface StatusCardProps {
  title: string;
  status: "success" | "warning" | "error";
  details: string;
  position: { x: number; y: number };
}

const StatusCard: React.FC<StatusCardProps> = ({
  title,
  status,
  details,
  position,
}) => {
  const getStatusIcon = () => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-tool-success" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-tool-warning" />;
      case "error":
        return <XCircle className="w-4 h-4 text-tool-error" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return "border-tool-success bg-green-50";
      case "warning":
        return "border-tool-warning bg-orange-50";
      case "error":
        return "border-tool-error bg-red-50";
    }
  };

  return (
    <div
      className={`absolute w-32 md:w-40 h-20 md:h-24 bg-tool-card border-2 ${getStatusColor()} rounded-lg p-2 md:p-3 shadow-md`}
      style={{ left: `${position.x}%`, top: `${position.y}px` }}
    >
      <div className="flex items-center gap-1 md:gap-2 mb-1">
        {getStatusIcon()}
        <span className="text-xs font-medium text-tool-header truncate">
          {title}
        </span>
      </div>
      <div className="text-xs text-gray-600 truncate">{details}</div>
    </div>
  );
};

interface NetworkNodeProps {
  icon: React.ReactNode;
  label: string;
  status: "success" | "warning" | "error";
  position: { x: number; y: number };
}

const NetworkNode: React.FC<NetworkNodeProps> = ({
  icon,
  label,
  status,
  position,
}) => {
  const getStatusColor = () => {
    switch (status) {
      case "success":
        return "border-tool-success bg-green-100";
      case "warning":
        return "border-tool-warning bg-orange-100";
      case "error":
        return "border-tool-error bg-red-100";
    }
  };

  return (
    <div
      className={`absolute w-10 h-10 md:w-12 md:h-12 rounded-full border-2 ${getStatusColor()} flex items-center justify-center bg-white shadow-sm`}
      style={{ left: `${position.x}%`, top: `${position.y}px` }}
    >
      <div className="scale-75 md:scale-100">{icon}</div>
      <div className="absolute top-12 md:top-14 left-1/2 transform -translate-x-1/2 text-xs text-center whitespace-nowrap text-tool-header max-w-20 truncate">
        {label}
      </div>
    </div>
  );
};

const ConnectionLine: React.FC<{
  from: { x: number; y: number };
  to: { x: number; y: number };
  status: "success" | "warning" | "error";
}> = ({ from, to, status }) => {
  const getLineColor = () => {
    switch (status) {
      case "success":
        return "stroke-tool-success";
      case "warning":
        return "stroke-tool-warning";
      case "error":
        return "stroke-tool-error";
    }
  };

  return (
    <line
      x1={`${from.x}%`}
      y1={from.y + 20}
      x2={`${to.x}%`}
      y2={to.y + 20}
      className={`${getLineColor()} stroke-2`}
      strokeDasharray="4,4"
    />
  );
};

export default function Index() {
  const nodes = [
    {
      icon: <Server className="w-6 h-6 text-tool-blue" />,
      label: "Agent Service",
      status: "success" as const,
      position: { x: 15, y: 180 },
    },
    {
      icon: <Shield className="w-6 h-6 text-tool-blue" />,
      label: "Agent Identity",
      status: "success" as const,
      position: { x: 30, y: 220 },
    },
    {
      icon: <Activity className="w-6 h-6 text-tool-blue" />,
      label: "Agent Booking",
      status: "success" as const,
      position: { x: 45, y: 250 },
    },
    {
      icon: <Monitor className="w-6 h-6 text-tool-blue" />,
      label: "Endpoint Central Agent",
      status: "success" as const,
      position: { x: 60, y: 160 },
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-tool-success" />,
      label: "Heartbeat",
      status: "success" as const,
      position: { x: 75, y: 200 },
    },
    {
      icon: <Activity className="w-6 h-6 text-tool-warning" />,
      label: "WSUS",
      status: "warning" as const,
      position: { x: 70, y: 280 },
    },
  ];

  const statusCards = [
    {
      title: "Endpoint Central Server",
      status: "success" as const,
      details: "UP 10.0.0.36.100",
      position: { x: 5, y: 40 },
    },
    {
      title: "SMS Gateway",
      status: "error" as const,
      details: "UP 10.0.0.36.100",
      position: { x: 35, y: 40 },
    },
    {
      title: "Notification Server",
      status: "success" as const,
      details: "UP 10.0.0.36.101",
      position: { x: 65, y: 40 },
    },
  ];

  const connections = [
    {
      from: { x: 15, y: 180 },
      to: { x: 30, y: 220 },
      status: "success" as const,
    },
    {
      from: { x: 30, y: 220 },
      to: { x: 45, y: 250 },
      status: "success" as const,
    },
    {
      from: { x: 45, y: 250 },
      to: { x: 60, y: 160 },
      status: "success" as const,
    },
    {
      from: { x: 60, y: 160 },
      to: { x: 75, y: 200 },
      status: "success" as const,
    },
    {
      from: { x: 60, y: 160 },
      to: { x: 70, y: 280 },
      status: "warning" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-tool-bg">
      {/* Header */}
      <div className="bg-tool-header text-white px-4 md:px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <Monitor className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg font-semibold">
                Endpoint Central 11
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold">
              Agent Troubleshooting Tool
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:gap-4">
            <Link
              to="/precheck"
              className="bg-green-600 text-white px-3 md:px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors flex items-center gap-1 md:gap-2"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Secondary Pre-Check</span>
              <span className="sm:hidden">Pre-Check</span>
            </Link>
            <button className="bg-tool-blue text-white px-3 md:px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors">
              <Users className="w-4 h-4 inline mr-1 md:mr-2" />
              <span className="hidden sm:inline">Troubleshoot Summary</span>
              <span className="sm:hidden">Summary</span>
            </button>
            <button className="bg-gray-600 text-white px-3 md:px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors">
              View
            </button>
            <button className="bg-gray-600 text-white px-3 md:px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Status Banner */}
      <div className="bg-green-100 border-l-4 border-tool-success px-4 md:px-6 py-3">
        <div className="flex flex-wrap items-center gap-2 md:gap-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-tool-success" />
            <span className="text-sm font-medium text-green-800">
              Diagnosis Complete
            </span>
          </div>
          <span className="text-sm text-red-600">( 1 Error )</span>
          <span className="text-sm text-orange-600">( )</span>
          <button className="text-sm text-blue-600 hover:underline">
            Scan Again
          </button>
          <button className="text-sm text-blue-600 hover:underline hidden sm:inline">
            Troubleshoot Summary
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative p-8">
        {/* Status Cards */}
        {statusCards.map((card, index) => (
          <StatusCard key={index} {...card} />
        ))}

        {/* Network Diagram Container */}
        <div className="relative mt-24 md:mt-32 mb-20 md:mb-16 min-h-80 md:min-h-96">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ height: "350px" }}
            viewBox="0 0 100 350"
            preserveAspectRatio="xMidYMid meet"
          >
            {connections.map((connection, index) => (
              <ConnectionLine key={index} {...connection} />
            ))}
          </svg>

          {/* Network Nodes */}
          {nodes.map((node, index) => (
            <NetworkNode key={index} {...node} />
          ))}
        </div>
      </div>

      {/* Bottom Info Panel */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-tool-border p-4 pb-16 md:pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8 text-sm max-h-32 md:max-h-none overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center">
            <span className="font-medium text-tool-header">
              Operating System:
            </span>
            <span className="sm:ml-2 text-gray-700 truncate">
              Microsoft Windows Server 2022 Standard
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center">
            <span className="font-medium text-tool-header">
              Approval Status:
            </span>
            <span className="sm:ml-2 text-gray-700">Approved</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center">
            <span className="font-medium text-tool-header">Agent Version:</span>
            <span className="sm:ml-2 text-gray-700">11.3.2416.9</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center">
            <span className="font-medium text-tool-header">Service Pack:</span>
            <span className="sm:ml-2 text-gray-700">Not Available</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center">
            <span className="font-medium text-tool-header">
              Trusted Communication:
            </span>
            <span className="sm:ml-2 text-gray-700">Enabled</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center">
            <span className="font-medium text-tool-header">Machine Name:</span>
            <span className="sm:ml-2 text-gray-700">DC-WIN-2K22</span>
          </div>
        </div>
      </div>
    </div>
  );
}
