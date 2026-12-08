import { Hanken_Grotesk, Martian_Mono, Unbounded } from "next/font/google";

export const unbounded = Unbounded({ subsets: ["latin"], weight: ["500", "700"], variable: "--f-unbounded", display: "swap" });
export const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-hanken", display: "swap" });
export const martian = Martian_Mono({ subsets: ["latin"], weight: ["400"], variable: "--f-martian", display: "swap" });

export const fontVars = `${unbounded.variable} ${hanken.variable} ${martian.variable}`;
