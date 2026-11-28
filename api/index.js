// Vercel serverless entry point. vercel.json rewrites /api/* here; the Express app handles routing.
import { createApp } from "../server/app.js";

export default createApp();
