import express from "express";
import { issueCredential } from "./controller";

const router = express.Router();

router.post("/issue", issueCredential);

export default router;
