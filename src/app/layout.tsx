import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matelor — Parfums de peau",
  description:
    "Découvrez les signatures olfactives Matelor : deux parfums imaginés pour laisser un sillage singulier.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
