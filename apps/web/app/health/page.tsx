async function fetchHealth() {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/health`, { cache: "no-store" });
  if (!res.ok) {
    return { status: "error", httpStatus: res.status } as const;
  }
  return res.json();
}

export default async function HealthPage() {
  const health = await fetchHealth();
  return (
    <main style={{ padding: 24 }}>
      <h1>API Health</h1>
      <pre>{JSON.stringify(health, null, 2)}</pre>
    </main>
  );
}


