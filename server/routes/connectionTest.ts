import { RequestHandler } from "express";
import { ConnectionTestRequest, ConnectionTestResponse } from "@shared/api";

// Simulate server ping using a basic HTTP check
async function testServerConnection(serverIP: string): Promise<{ reachable: boolean; responseTime?: number; error?: string }> {
  const startTime = Date.now();
  
  try {
    // In a real implementation, you would use actual network tools
    // For now, we'll simulate based on IP format validity and some randomness
    const isValidIP = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(serverIP);
    
    if (!isValidIP) {
      return { reachable: false, error: "Invalid IP address format" };
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 500));
    
    // Simulate success/failure (90% success for demo)
    const success = Math.random() > 0.1;
    const responseTime = Date.now() - startTime;
    
    if (success) {
      return { reachable: true, responseTime };
    } else {
      return { reachable: false, error: "Server unreachable or timeout" };
    }
  } catch (error) {
    return { 
      reachable: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}

// Simulate database connection test
async function testDatabaseConnection(
  databaseIP: string, 
  databaseType: string = 'mysql', 
  port: number = 3306
): Promise<{ connected: boolean; responseTime?: number; error?: string }> {
  const startTime = Date.now();
  
  try {
    const isValidIP = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(databaseIP);
    
    if (!isValidIP) {
      return { connected: false, error: "Invalid database IP address format" };
    }

    // Simulate database connection attempt
    await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 800));
    
    // Simulate connection success/failure (85% success for demo)
    const success = Math.random() > 0.15;
    const responseTime = Date.now() - startTime;
    
    if (success) {
      return { connected: true, responseTime };
    } else {
      const errors = [
        "Database connection refused",
        "Authentication failed",
        "Database timeout",
        "Database server not responding"
      ];
      return { 
        connected: false, 
        error: errors[Math.floor(Math.random() * errors.length)]
      };
    }
  } catch (error) {
    return { 
      connected: false, 
      error: error instanceof Error ? error.message : "Database connection failed" 
    };
  }
}

export const handleConnectionTest: RequestHandler = async (req, res) => {
  try {
    const { serverIP, databaseIP, databaseType = 'mysql', databasePort = 3306 }: ConnectionTestRequest = req.body;

    if (!serverIP || !databaseIP) {
      return res.status(400).json({
        success: false,
        error: "Server IP and Database IP are required"
      });
    }

    // Test server connection
    console.log(`Testing server connection to ${serverIP}...`);
    const serverResult = await testServerConnection(serverIP);

    // Test database connection
    console.log(`Testing database connection to ${databaseIP}:${databasePort}...`);
    const databaseResult = await testDatabaseConnection(databaseIP, databaseType, databasePort);

    // Determine overall status
    let overallStatus: "connected" | "error" | "partial";
    if (serverResult.reachable && databaseResult.connected) {
      overallStatus = "connected";
    } else if (!serverResult.reachable && !databaseResult.connected) {
      overallStatus = "error";
    } else {
      overallStatus = "partial";
    }

    const response: ConnectionTestResponse = {
      success: true,
      serverStatus: serverResult,
      databaseStatus: databaseResult,
      overallStatus,
      timestamp: new Date().toISOString()
    };

    res.json(response);
  } catch (error) {
    console.error("Connection test error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error during connection test"
    });
  }
};
