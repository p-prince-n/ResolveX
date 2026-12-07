
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.ts";

import authRoutes from "./routes/auth.routes.ts";
import ticketRoutes from "./routes/ticket.routes.ts"
import adminRoutes from "./routes/user.routes.ts"

import {
  errorHandler,
  notFoundHandler,
} from "./middlewares/error.middleware.ts";


const app = express();

app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.use(cookieParser());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: true,
  legacyHeaders: false,
  handler:(req, res)=>{
    const retryAfter=Number(res.getHeader("Retry-After"))||900;
    const minutes=Math.floor(retryAfter/60);
    const seconds=retryAfter%60;
    const retryAfterFormatted=minutes>0? `${minutes} min ${seconds} sec`:`${seconds} sec`;
    res.status(429).json({
      success:false,
      message: "Too many requests. Please try again later.",
      retryAfterFormatted,
      retryAfter:new Date(Date.now()+retryAfter*1000).toISOString(),
      unit:"seconds"
    })
  }
});

app.use("/api", apiLimiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler:(req, res)=>{
    const retryAfter=Number(res.getHeader("Retry-After"))||900;
    const minutes=Math.floor(retryAfter/60);
    const seconds=retryAfter%60;
    const retryAfterFormatted=minutes>0? `${minutes} min ${seconds} sec`:`${seconds} sec`;
    res.status(429).json({
      success:false,
      message: "Too many requests. Please try again later.",
      retryAfterFormatted,
      retryAfter:new Date(Date.now()+retryAfter*1000).toISOString(),
      unit:"seconds"
    })
  }
});

app.use("/api/auth", authLimiter);

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Support Ticket API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/tickets", ticketRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
