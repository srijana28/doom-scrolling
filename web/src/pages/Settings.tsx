import React, { useEffect, useState } from 'react';

export default function Settings() {
	const [apiBase, setApiBase] = useState<string>('');
	const [userId, setUserId] = useState<string>('demo-user');
	const [theme, setTheme] = useState<'light' | 'dark'>('light');
	const [quietStart, setQuietStart] = useState<string>('22:00');
	const [quietEnd, setQuietEnd] = useState<string>('07:00');
	const [cooldownMinutes, setCooldownMinutes] = useState<number>(15);

	useEffect(() => {
		setApiBase(localStorage.getItem('apiBase') || 'http://localhost:8000');
		setUserId(localStorage.getItem('userId') || 'demo-user');
		setTheme((localStorage.getItem('theme') as 'light' | 'dark') || 'light');
		setQuietStart(localStorage.getItem('quietStart') || '22:00');
		setQuietEnd(localStorage.getItem('quietEnd') || '07:00');
		setCooldownMinutes(parseInt(localStorage.getItem('cooldownMinutes') || '15', 10));
	}, []);

	const save = () => {
		localStorage.setItem('apiBase', apiBase);
		localStorage.setItem('userId', userId);
		localStorage.setItem('theme', theme);
		localStorage.setItem('quietStart', quietStart);
		localStorage.setItem('quietEnd', quietEnd);
		localStorage.setItem('cooldownMinutes', String(cooldownMinutes));
		alert('Saved');
		document.documentElement.dataset.theme = theme;
	};

	return (
		<div style={{ padding: 24, display: 'grid', gap: 12 }}>
			<h2>Settings</h2>
			<label>
				<div>API Base URL</div>
				<input value={apiBase} onChange={e => setApiBase(e.target.value)} style={{ width: 360 }} />
			</label>
			<label>
				<div>User ID</div>
				<input value={userId} onChange={e => setUserId(e.target.value)} style={{ width: 360 }} />
			</label>
			<label>
				<div>Theme</div>
				<select value={theme} onChange={e => setTheme(e.target.value as any)}>
					<option value="light">Light</option>
					<option value="dark">Dark</option>
				</select>
			</label>
			<label>
				<div>Quiet Hours Start</div>
				<input type="time" value={quietStart} onChange={e => setQuietStart(e.target.value)} />
			</label>
			<label>
				<div>Quiet Hours End</div>
				<input type="time" value={quietEnd} onChange={e => setQuietEnd(e.target.value)} />
			</label>
			<label>
				<div>Nudge Cooldown (minutes)</div>
				<input type="number" min={5} max={120} value={cooldownMinutes} onChange={e => setCooldownMinutes(parseInt(e.target.value, 10))} />
			</label>
			<button onClick={save} style={{ width: 120, padding: '8px 12px' }}>Save</button>
		</div>
	);
}
