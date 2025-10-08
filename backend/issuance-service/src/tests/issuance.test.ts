import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../index";
import { Credential } from "../model";

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  // Start in-memory MongoDB server
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  // Clear credentials collection before each test
  await Credential.deleteMany({});
});

describe("Issuance Service", () => {
  it("should issue a new credential", async () => {
    const res = await request(app)
      .post("/api/issue")
      .send({
        name: "Test User",
        email: "test@example.com",
        credentialId: "test-123",
        worker: "worker-1",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message", "Credential issued");
    expect(res.body.data).toHaveProperty("credentialId", "test-123");
    expect(res.body.data).toHaveProperty("worker", "worker-1");
  });

  it("should not issue duplicate credential", async () => {
    // First insert
    await Credential.create({
      name: "Test User",
      email: "test@example.com",
      credentialId: "test-123",
      worker: "worker-1",
    });

    // Attempt duplicate
    const res = await request(app)
      .post("/api/issue")
      .send({
        name: "Test User",
        email: "test@example.com",
        credentialId: "test-123",
        worker: "worker-1",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Credential already issued");
    expect(res.body.data).toHaveProperty("credentialId", "test-123");
  });
});
