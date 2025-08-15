export default function Admin() {
  const link = (href: string, label: string) => <li><a href={href} style={{ textDecoration: "underline" }}>{label}</a></li>;
  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700 }}>Admin</h1>
      <ul style={{ marginTop: 12, paddingLeft: 20, listStyle: "disc" }}>
        {link("/admin/start", "Start Implementation")}
        {link("/api/diag", "Diagnostics: Env JSON")}
      </ul>
      <p style={{ marginTop: 16, color: "#555" }}>ENV‑ONLY mode. Add env vars in Vercel → Production.</p>
    </main>
  );
}
