export const metadata = { title: "WebWaka2" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "ui-sans-serif, system-ui", background: "#fafafa" }}>{children}</body>
    </html>
  );
}
