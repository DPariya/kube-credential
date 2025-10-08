import mongoose, { Document, Schema } from "mongoose";

export interface ICredential extends Document {
  name: string;
  email: string;
  credentialId: string;
  timestamp: Date;
  worker: string;
}

const credentialSchema = new Schema<ICredential>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  credentialId: { type: String, required: true, unique: true },
  timestamp: { type: Date, default: Date.now },
  worker: { type: String, required: true },
});

export const Credential = mongoose.model<ICredential>("Credential", credentialSchema);
