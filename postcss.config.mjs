import { join } from "node:path";

// theme-plugin.cjs has to come after Tailwind, because it works on the finished CSS.
const config = { plugins: { "@tailwindcss/postcss": {}, [join(process.cwd(), "theme-plugin.cjs")]: {} } };
export default config;
