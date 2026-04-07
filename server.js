import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import adminRouter from "./routes/adminRoute.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import morgan from "morgan";

// ✅ CRON (only once)
import "./cron/reminderCron.js";

// ✅ optional route (only if file exists)
import appointmentRoute from "./routes/appointmentRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;

// database & cloudinary
connectDB();
connectCloudinary();

// middlewares
app.use(express.json());
app.use(cors({ origin: "*" }));
app.use(morgan("dev"));

// api endpoints
app.use("/api/ai", aiRoutes);
app.use("/api/user", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/payment", paymentRoutes);
app.use("/api/appointment", appointmentRoute);

// test route
app.get("/", (req, res) => {
  res.send("API Working");
});

// server start
app.listen(port, () => {
  console.log(`🚀 Server started on PORT: ${port}`);
});