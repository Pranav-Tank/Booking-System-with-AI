import { Router } from "express";
import * as controller from "../controllers/controller.js";
import { aiChatSchema } from "../validations/validation.js";
import { validateBody } from "../../../utils/validate.js";

const router = Router();

router.post("/chat", validateBody(aiChatSchema), controller.chat);

export default router;
