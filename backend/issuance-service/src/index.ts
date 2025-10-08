import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes";
import { connectDB } from "./db";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", routes);
export default app; // export for tests

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Issuance service running on port ${PORT}`);
  });
});
}


