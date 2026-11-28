// Local server (`npm start`): serves the built site and the API. On Vercel, api/index.js is used instead.
import "dotenv/config";
import { createApp } from "./app.js";

const PORT = Number(process.env.PORT) || 3001;
createApp({ serveStatic: true }).listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
