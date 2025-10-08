import { type Request, type Response } from "express";
import { Credential } from "./model";

export const issueCredential = async (req: Request, res: Response) => {
  try {
    const { credentialId, name, email } = req.body;
    if (!credentialId || !name || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await Credential.findOne({ credentialId });
    if (exists) {
        return res.status(200).json({
        message: "Credential already issued",
        data: exists, 
      });
    }

    const worker = process.env.WORKER_ID || "worker-unknown";

    const newCredential = await Credential.create({ credentialId, name, email, worker });

     return res.status(201).json({
      message: "Credential issued",
      data: newCredential, 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
