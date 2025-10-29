'use client';

import { useState } from 'react';

export default function NewPlanPage() {
	const [userId, setUserId] = useState('user-123');
	const [title, setTitle] = useState('');
	const [summary, setSummary] = useState('');
	const [steps, setSteps] = useState('');
	const [tags, setTags] = useState('');
	const [result, setResult] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setResult(null);
		try {
			const res = await fetch(process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/plans` : '/api/plans', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					userId,
					title,
					summary,
					steps: steps.split('\n').filter(Boolean),
					tags: tags.split(',').map(s => s.trim()).filter(Boolean),
				}),
			});
			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				throw new Error(data?.message || `Request failed: ${res.status}`);
			}
			const data = await res.json();
			setResult(data.id);
			const stored = JSON.parse(localStorage.getItem('created_plan_ids') || '[]');
			stored.unshift(data.id);
			localStorage.setItem('created_plan_ids', JSON.stringify(stored.slice(0, 20)));
		} catch (err: any) {
			setError(err.message || 'Unknown error');
		}
	}

	return (
		<div style={{ padding: 24 }}>
			<h1>Create a Date Plan</h1>
			<form onSubmit={onSubmit}>
				<div>
					<label>User ID</label>
					<input value={userId} onChange={e => setUserId(e.target.value)} />
				</div>
				<div>
					<label>Title</label>
					<input value={title} onChange={e => setTitle(e.target.value)} />
				</div>
				<div>
					<label>Summary</label>
					<textarea value={summary} onChange={e => setSummary(e.target.value)} />
				</div>
				<div>
					<label>Steps (one per line)</label>
					<textarea value={steps} onChange={e => setSteps(e.target.value)} />
				</div>
				<div>
					<label>Tags (comma-separated)</label>
					<input value={tags} onChange={e => setTags(e.target.value)} />
				</div>
				<button type="submit">Create</button>
			</form>
			{result && <p>Created plan id: {result}</p>}
			{error && <p style={{ color: 'red' }}>{error}</p>}
		</div>
	);
}
