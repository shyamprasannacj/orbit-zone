export interface DemoResponse {
  message: string;
  timestamp: string;
}

export interface ConnectionTestRequest {
  serverIP: string;
  databaseIP: string;
  databaseType?: 'mysql' | 'postgresql' | 'mongodb';
  databasePort?: number;
}

export interface ConnectionTestResponse {
  success: boolean;
  serverStatus: {
    reachable: boolean;
    responseTime?: number;
    error?: string;
  };
  databaseStatus: {
    connected: boolean;
    responseTime?: number;
    error?: string;
  };
  overallStatus: "connected" | "error" | "partial";
  timestamp: string;
}
