import { Router } from "express";
import serviceRoutes from "../modules/services/routes/route.js";
import categoryRoutes from "../modules/categories/routes/route.js";
import bookingRoutes from "../modules/bookings/routes/route.js";
import blogRoutes from "../modules/blogs/routes/route.js";
import aiRoutes from "../modules/ai/routes/route.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.use("/services", serviceRoutes);
router.use("/categories", categoryRoutes);
router.use("/bookings", bookingRoutes);
router.use("/blogs", blogRoutes);
router.use("/ai", aiRoutes);

export default router;
