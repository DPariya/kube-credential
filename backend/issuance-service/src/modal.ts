import mongoose from "mongoose";

const credentialSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  worker: { type: String, required: true },
});

export const Credential = mongoose.model("Credential", credentialSchema);
