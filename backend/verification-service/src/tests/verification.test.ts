import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../index"; // make sure Verification app exports app
import { Credential } from "../model"; // same schema as Issuance

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Credential.deleteMany({});
});

describe("Verification Service", () => {
  it("should verify an existing credential", async () => {
    // Insert a credential first
    const credential = await Credential.create({
      name: "Test User",
      email: "test@example.com",
      credentialId: "verify-123",
      worker: "worker-1",
    });

    const res = await request(app)
      .post("/api/verify")
      .send({ credentialId: "verify-123" });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Credential is valid");
    expect(res.body.data).toHaveProperty("credentialId", "verify-123");
    expect(res.body.data).toHaveProperty("worker", "worker-1");
    expect(res.body.data).toHaveProperty("timestamp");
  });

  it("should return error for non-existing credential", async () => {
    const res = await request(app)
      .post("/api/verify")
      .send({ credentialId: "nonexistent-123" });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("message", "Credential not found");
  });
});



