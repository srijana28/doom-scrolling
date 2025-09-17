import React from 'react';

interface CardProps {
	children: React.ReactNode;
	title?: string;
}

export default function Card({ children, title }: CardProps) {
	return (
		<div style={{
			border: '1px solid #e5e7eb',
			borderRadius: 8,
			padding: 16,
			background: 'white',
			boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
		}}>
			{title && <div style={{ fontWeight: 600, marginBottom: 8 }}>{title}</div>}
			{children}
		</div>
	);
}
