import type { ReactNode } from "react";
import { Press_Start_2P, Silkscreen } from "next/font/google";

// Minecraft-inspired pixel fonts used only by the Xenith treasure hunt.
const pixel = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-xenith-pixel",
  display: "swap",
});

const ui = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-xenith-ui",
  display: "swap",
});

export default function TechHuntLayout({ children }: { children: ReactNode }) {
  return <div className={`${pixel.variable} ${ui.variable}`}>{children}</div>;
}
