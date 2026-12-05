// npm run preview: serves the page for a look in a browser.
import { serve } from './server.mjs';

const { url } = await serve(Number(process.env.PORT ?? 5190));
console.log(`${url}?format=square&play`);
console.log(`${url}?format=wide&play`);
console.log(`${url}?format=square&t=7.9   (one frame)`);
