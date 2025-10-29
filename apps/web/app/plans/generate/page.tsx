'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function GeneratePlanPage() {
	const [userId, setUserId] = useState('user-123');
	const [titleHint, setTitleHint] = useState('');
	const [summaryContext, setSummaryContext] = useState('');
	const [interests, setInterests] = useState('');
	const [draft, setDraft] = useState<any | null>(null);
	const [savedId, setSavedId] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	async function onGenerate(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setSavedId(null);
		setDraft(null);
		try {
			const base = process.env.NEXT_PUBLIC_API_URL || '';
			const res = await fetch(`${base}/plans/generate`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					userId,
					titleHint: titleHint || undefined,
					summaryContext: summaryContext || undefined,
					interests: interests ? interests.split(',').map(s => s.trim()).filter(Boolean) : undefined,
				}),
			});
			if (!res.ok) throw new Error(`Failed: ${res.status}`);
			const data = await res.json();
			setDraft(data);
		} catch (err: any) {
			setError(err?.message || 'Unknown error');
		}
	}

	async function onSave() {
		if (!draft) return;
		setError(null);
		try {
			const base = process.env.NEXT_PUBLIC_API_URL || '';
			const res = await fetch(`${base}/plans`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ userId, title: draft.title, summary: draft.summary, steps: draft.steps, tags: draft.tags }),
			});
			if (!res.ok) throw new Error(`Failed: ${res.status}`);
			const data = await res.json();
			setSavedId(data.id);
			const stored = JSON.parse(localStorage.getItem('created_plan_ids') || '[]');
			stored.unshift(data.id);
			localStorage.setItem('created_plan_ids', JSON.stringify(stored.slice(0, 20)));
		} catch (err: any) {
			setError(err?.message || 'Unknown error');
		}
	}

	return (
		<div style={{ padding: 24 }}>
			<h1>Generate a Date Plan</h1>
			<form onSubmit={onGenerate}>
				<div>
					<label>User ID</label>
					<input value={userId} onChange={e => setUserId(e.target.value)} />
				</div>
				<div>
					<label>Title hint</label>
					<input value={titleHint} onChange={e => setTitleHint(e.target.value)} />
				</div>
				<div>
					<label>Context</label>
					<textarea value={summaryContext} onChange={e => setSummaryContext(e.target.value)} />
				</div>
				<div>
					<label>Interests (comma-separated)</label>
					<input value={interests} onChange={e => setInterests(e.target.value)} />
				</div>
				<button type="submit">Generate</button>
			</form>

			{draft && (
				<div style={{ marginTop: 16 }}>
					<h3>Draft</h3>
					<input value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} />
					<textarea value={draft.summary} onChange={e => setDraft({ ...draft, summary: e.target.value })} />
					<textarea value={draft.steps.join('\n')} onChange={e => setDraft({ ...draft, steps: e.target.value.split('\n').filter(Boolean) })} />
					<input value={draft.tags.join(', ')} onChange={e => setDraft({ ...draft, tags: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean) })} />
					<div>
						<button onClick={onSave} type="button">Save</button>
					</div>
				</div>
			)}

			{savedId && <p>Saved! <Link href={`/plans/${savedId}`}>View</Link> or <Link href={`/share/${savedId}`}>Share link</Link></p>}
			{error && <p style={{ color: 'red' }}>{error}</p>}
		</div>
	);
}
