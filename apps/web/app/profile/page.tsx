'use client';

import { useState } from 'react';

export default function ProfilePage() {
	const [userId, setUserId] = useState('user-123');
	const [displayName, setDisplayName] = useState('');
	const [interests, setInterests] = useState('');
	const [budgetMin, setBudgetMin] = useState('');
	const [budgetMax, setBudgetMax] = useState('');
	const [location, setLocation] = useState('');
	const [message, setMessage] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setMessage(null);
		setError(null);
		try {
			const payload: any = {
				userId,
				displayName,
				interests: interests.split(',').map(s => s.trim()).filter(Boolean),
			};
			if (budgetMin && budgetMax) {
				payload.budgetRange = { min: Number(budgetMin), max: Number(budgetMax) };
			}
			if (location) payload.location = location;
			const base = process.env.NEXT_PUBLIC_API_URL || '';
			const res = await fetch(`${base}/profiles`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			if (!res.ok) throw new Error(`Failed: ${res.status}`);
			const data = await res.json();
			setMessage(`Saved profile for ${data.userId}`);
		} catch (err: any) {
			setError(err?.message || 'Unknown error');
		}
	}

	return (
		<div style={{ padding: 24 }}>
			<h1>Profile</h1>
			<form onSubmit={onSubmit}>
				<div>
					<label>User ID</label>
					<input value={userId} onChange={e => setUserId(e.target.value)} />
				</div>
				<div>
					<label>Display Name</label>
					<input value={displayName} onChange={e => setDisplayName(e.target.value)} />
				</div>
				<div>
					<label>Interests (comma-separated)</label>
					<input value={interests} onChange={e => setInterests(e.target.value)} />
				</div>
				<div>
					<label>Budget min/max</label>
					<input value={budgetMin} onChange={e => setBudgetMin(e.target.value)} style={{ width: 60 }} />
					<input value={budgetMax} onChange={e => setBudgetMax(e.target.value)} style={{ width: 60, marginLeft: 8 }} />
				</div>
				<div>
					<label>Location</label>
					<input value={location} onChange={e => setLocation(e.target.value)} />
				</div>
				<button type="submit">Save</button>
			</form>
			{message && <p>{message}</p>}
			{error && <p style={{ color: 'red' }}>{error}</p>}
		</div>
	);
}
