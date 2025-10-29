'use client';

import { useEffect, useState } from 'react';

export default function AdminFeedbackPage() {
	const [planId, setPlanId] = useState('');
	const [rows, setRows] = useState<any[]>([]);
	const [error, setError] = useState<string | null>(null);
	const base = process.env.NEXT_PUBLIC_API_URL || '';

	async function load() {
		setError(null);
		try {
			if (!planId) return;
			const res = await fetch(`${base}/plans/${planId}/feedback`, { cache: 'no-store' });
			if (!res.ok) throw new Error(`Failed: ${res.status}`);
			setRows(await res.json());
		} catch (e: any) {
			setError(e?.message || 'Failed');
		}
	}

	async function del(id: string) {
		setError(null);
		try {
			const res = await fetch(`${base}/feedback/${id}`, { method: 'DELETE' });
			if (!res.ok && res.status !== 204) throw new Error(`Failed: ${res.status}`);
			setRows(rows.filter(r => r.id !== id));
		} catch (e: any) {
			setError(e?.message || 'Failed');
		}
	}

	useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [planId]);

	return (
		<div style={{ padding: 24 }}>
			<h1>Admin: Feedback moderation</h1>
			<div>
				<label>Plan ID</label>
				<input value={planId} onChange={e => setPlanId(e.target.value)} />
				<button onClick={load}>Load</button>
			</div>
			{error && <p style={{ color: 'red' }}>{error}</p>}
			<ul>
				{rows.map(r => (
					<li key={r.id}>
						{r.rating}★ {r.comment || ''}
						<button onClick={() => del(r.id)} style={{ marginLeft: 8 }}>Delete</button>
					</li>
				))}
			</ul>
		</div>
	);
}
