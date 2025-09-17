import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import { fetchStats, requestNudge, StatsResponse, NudgeResponse } from '../api';
import { ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

export default function Dashboard() {
	const [stats, setStats] = useState<StatsResponse | null>(null);
	const [nudge, setNudge] = useState<NudgeResponse | null>(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		fetchStats().then(setStats).catch(console.error);
	}, []);

	const handleTestNudge = async () => {
		setLoading(true);
		try {
			const data = await requestNudge('demo-user', 'Feeling overwhelmed with social feeds', 'doomscrolling');
			setNudge(data);
		} finally {
			setLoading(false);
		}
	};

	const sentimentValue = stats?.avg_sentiment ?? 0;
	const chartData = [{ name: 'Sentiment', value: Math.max(0, (sentimentValue + 1) * 50) }];

	return (
		<div style={{ padding: 24, display: 'grid', gap: 16 }}>
			<h2>Wellbeing Dashboard</h2>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
				<Card title="Total Events">
					<div style={{ fontSize: 28, fontWeight: 700 }}>{stats?.total_events ?? '—'}</div>
				</Card>
				<Card title="Avg Sentiment">
					<div style={{ height: 200 }}>
						<ResponsiveContainer width="100%" height="100%">
							<RadialBarChart innerRadius="60%" outerRadius="100%" data={chartData} startAngle={180} endAngle={0}>
								<RadialBar minAngle={15} background clockWise dataKey="value" fill="#8884d8" />
							</RadialBarChart>
						</ResponsiveContainer>
					</div>
					<div style={{ marginTop: 8 }}>{sentimentValue?.toFixed(2)}</div>
				</Card>
				<Card title="Patterns">
					<ul>
						{(stats?.patterns ?? []).length === 0 && <li>None detected</li>}
						{stats?.patterns.map(p => (<li key={p}>{p}</li>))}
					</ul>
				</Card>
			</div>

			<Card title="Try a Nudge">
				<button onClick={handleTestNudge} disabled={loading} style={{ padding: '8px 12px' }}>
					{loading ? 'Requesting…' : 'Request Nudge'}
				</button>
				{nudge && (
					<div style={{ marginTop: 12 }}>
						<div><strong>Message:</strong> {nudge.message}</div>
						<div><strong>Reason:</strong> {nudge.reason}</div>
						{nudge.mood && <div><strong>Mood:</strong> {nudge.mood}</div>}
					</div>
				)}
			</Card>
		</div>
	);
}
