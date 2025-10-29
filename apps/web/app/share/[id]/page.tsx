async function fetchShare(id: string) {
	const base = process.env.NEXT_PUBLIC_API_URL || '';
	const res = await fetch(`${base}/share/${id}`, { cache: 'no-store' });
	if (!res.ok) return null;
	return res.json();
}

export default async function SharePage({ params }: { params: { id: string } }) {
	const data = await fetchShare(params.id);
	if (!data) return <div style={{ padding: 24 }}>Not found</div>;
	return (
		<div style={{ padding: 24 }}>
			<h1>{data.title}</h1>
			<p>{data.summary}</p>
			<ol>
				{data.steps?.map((s: string, i: number) => (
					<li key={i}>{s}</li>
				))}
			</ol>
			<p>Tags: {data.tags?.join(', ')}</p>
		</div>
	);
}
