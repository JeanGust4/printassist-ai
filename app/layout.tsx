import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {title: "PrintAssist AI | Suporte de impressoras", description: "Consulte manuais oficiais de impressoras e confira as fontes de cada resposta."};

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
