import { asyncHandler } from "../../../utils/asyncHandler.js";
import * as aiService from "../services/service.js";

export const chat = asyncHandler(async (req, res) => {
  const result = await aiService.chat(req.body);
  res.json(result);
});
