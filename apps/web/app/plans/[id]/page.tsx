import Link from 'next/link';
import React from 'react';

async function fetchPlan(id: string) {
	const base = process.env.NEXT_PUBLIC_API_URL || '';
	const res = await fetch(`${base}/plans/${id}`, { cache: 'no-store' });
	if (!res.ok) return null;
	return res.json();
}

async function fetchFeedback(id: string) {
	const base = process.env.NEXT_PUBLIC_API_URL || '';
	const res = await fetch(`${base}/plans/${id}/feedback`, { cache: 'no-store' });
	if (!res.ok) return [];
	return res.json();
}

function FeedbackClient({ planId, initial }: { planId: string; initial: any[] }) {
	'use client';
	const [rating, setRating] = React.useState('5');
	const [comment, setComment] = React.useState('');
	const [rows, setRows] = React.useState<any[]>(initial);
	const [error, setError] = React.useState<string | null>(null);
	const userId = 'user-123';
	async function submit() {
		setError(null);
		try {
			const base = process.env.NEXT_PUBLIC_API_URL || '';
			const res = await fetch(`${base}/feedback`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ datePlanId: planId, userId, rating: Number(rating), comment: comment || undefined }),
			});
			if (!res.ok) throw new Error(`Failed: ${res.status}`);
			const data = await res.json();
			setRows([data, ...rows]);
			setComment('');
		} catch (e: any) {
			setError(e?.message || 'Failed');
		}
	}
	return (
		<div>
			<h3>Feedback</h3>
			<div>
				<label>Rating</label>
				<select value={rating} onChange={e => setRating(e.target.value)}>
					<option>5</option>
					<option>4</option>
					<option>3</option>
					<option>2</option>
					<option>1</option>
				</select>
			</div>
			<div>
				<label>Comment</label>
				<textarea value={comment} onChange={e => setComment(e.target.value)} />
			</div>
			<button type="button" onClick={submit}>Submit</button>
			{error && <p style={{ color: 'red' }}>{error}</p>}
			<ul>
				{rows.map((r) => (
					<li key={r.id}>{r.rating}★ {r.comment || ''}</li>
				))}
			</ul>
		</div>
	);
}

export default async function PlanDetail({ params }: { params: { id: string } }) {
	const plan = await fetchPlan(params.id);
	if (!plan) return <div style={{ padding: 24 }}>Plan not found</div>;
	const feedback = await fetchFeedback(params.id);
	return (
		<div style={{ padding: 24 }}>
			<h1>{plan.title}</h1>
			<p>{plan.summary}</p>
			<h3>Steps</h3>
			<ol>
				{plan.steps?.map((s: string, i: number) => (
					<li key={i}>{s}</li>
				))}
			</ol>
			<p>Tags: {plan.tags?.join(', ')}</p>
			<p>
				<Link href="/plans/new">Create another</Link>
			</p>
			<FeedbackClient planId={params.id} initial={feedback} />
		</div>
	);
}
