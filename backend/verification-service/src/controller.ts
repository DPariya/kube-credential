import { Request, Response } from 'express';
import { Credential } from './model';

export const verifyCredential = async (req: Request, res: Response) => {
  try {
    const { credentialId } = req.body;
    if (!credentialId) {
      return res.status(400).json({ message: 'CredentialId is required' });
    }

    const credential = await Credential.findOne({ credentialId: req.body.credentialId });
    if (!credential) {
      return res.status(404).json({ message: 'Credential not issued' });
    }

    return res.json({
      message: 'Credential valid',
      worker: credential.worker,
      timestamp: credential.timestamp,
    });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
