import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import './index.css'

function Shell({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>
				<Link to="/">Dashboard</Link>
				<Link to="/settings">Settings</Link>
			</nav>
			<main>{children}</main>
		</div>
	)
}

const router = createBrowserRouter([
	{ path: '/', element: <Shell><Dashboard /></Shell> },
	{ path: '/settings', element: <Shell><Settings /></Shell> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>,
)
