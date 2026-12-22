import { Cormorant_Garamond, Jost } from "next/font/google";

const serif = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Jost({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], variable: "--font-sans", display: "swap" });

export const fontVars = `${serif.variable} ${sans.variable}`;
