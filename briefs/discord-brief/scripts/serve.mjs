// Serves the brief for a browser preview: npm run preview, then open the printed URL.
import { serve } from './server.mjs';

const { url } = await serve(Number(process.env.PORT) || 5190);
console.log(`Brief preview: ${url}`);
