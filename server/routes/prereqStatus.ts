import { RequestHandler } from "express";
import fs from "fs";
import path from "path";

const prereqFilePath = path.join(__dirname, "../data/prereqStatus.json");

export const handlePrereqStatus: RequestHandler = (req, res) => {
  let data;
  let filePresent = false;
  try {
    if (fs.existsSync(prereqFilePath)) {
      const raw = fs.readFileSync(prereqFilePath, "utf-8");
      data = JSON.parse(raw);
      filePresent = true;
    } else {
      data = {
        failoverLicense: false,
        remoteDb: false,
        mailServer: false,
        remoteRepositories: false,
        staticIp: false
      };
    }
    res.status(200).json({ filePresent, ...data });
  } catch (e) {
    res.status(500).json({ error: "Could not read prerequisite status file." });
  }
}; 