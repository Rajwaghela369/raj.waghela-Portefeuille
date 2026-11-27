import "./style.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
export const metadata = {
  title: "Raj Waghela · Applied AI Engineer",
  description:
    "Explore Raj Waghela’s work in applied AI, document automation and agentic systems design.",
};
export default function Layout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable + " " + GeistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
