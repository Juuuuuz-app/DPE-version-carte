import "./globals.css";

export const metadata = {
  title: "DPE Visualiser",
  description: "Alerte DPE – Visualisation et carte",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
