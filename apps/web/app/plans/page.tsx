'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

async function fetchPlans(userId: string) {
	const base = process.env.NEXT_PUBLIC_API_URL || '';
	const res = await fetch(`${base}/plans?userId=${encodeURIComponent(userId)}`, { cache: 'no-store' });
	if (!res.ok) return [];
	return res.json();
}

export default async function PlansIndex({ searchParams }: { searchParams?: { userId?: string } }) {
	const userId = searchParams?.userId || 'user-123';
	const plans = await fetchPlans(userId);
	return (
		<div style={{ padding: 24 }}>
			<h1>Plans for {userId}</h1>
			<p>
				<Link href="/plans/generate">Generate</Link> · <Link href="/plans/new">Create manually</Link>
			</p>
			{plans.length === 0 ? (
				<p>No plans yet.</p>
			) : (
				<ul>
					{plans.map((p: any) => (
						<li key={p.id}>
							<Link href={`/plans/${p.id}`}>{p.title}</Link> — <Link href={`/share/${p.id}`}>Share</Link>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
