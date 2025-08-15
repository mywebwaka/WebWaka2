'use client';
import { useState } from 'react';
export default function Start() {
  const [out, setOut] = useState('');
  async function run() {
    const r = await fetch('/api/orchestrate/start', { method: 'POST' });
    const j = await r.json();
    setOut(JSON.stringify(j, null, 2));
    alert(JSON.stringify(j));
  }
  return (
    <main style={{ padding: 24 }}>
      <h1>Start Implementation</h1>
      <button onClick={run} style={{ padding:'8px 12px', background:'#2563eb', color:'#fff', borderRadius:8 }}>
        Start
      </button>
      <pre style={{ marginTop:16, background:'#f6f6f6', padding:12, borderRadius:8 }}>{out}</pre>
    </main>
  );
}
