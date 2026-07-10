import React from 'react';
import ThemeToggle from '../../components/ui/ThemeToggle';

const Header = ({
	darkMode,
	setDarkMode,
	activeView,
	setActiveView,
	allNotesCount,
	onEmptyTrash,
}) => {
	return (
		<header className="header">
			<div className="header-top">
				<div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<img
						src={process.env.PUBLIC_URL + '/logo.jpg'}
						alt="Notes App Logo"
						style={{
							width: '2.25rem',
							height: '2.25rem',
							borderRadius: '8px',
							objectFit: 'cover',
							border: '1px solid var(--accent-line)'
						}}
					/>
					<h1>Notes</h1>
				</div>
				<div className="header-controls">
					<ThemeToggle darkMode={darkMode} onToggle={setDarkMode} />
				</div>
			</div>
			<div className="tabs">
				<div className="tab-buttons">
					<button
						className={`tab-btn ${activeView === 'active' ? 'active' : ''}`}
						onClick={() => setActiveView('active')}
					>
						<span>Active</span>
						<span style={{ opacity: 0.8 }}>({allNotesCount.active})</span>
					</button>
					<button
						className={`tab-btn ${activeView === 'trash' ? 'active' : ''}`}
						onClick={() => setActiveView('trash')}
					>
						<span>Trash</span>
						{allNotesCount.trash > 0 && (
							<span className="badge">{allNotesCount.trash}</span>
						)}
					</button>
				</div>
				{activeView === 'trash' && allNotesCount.trash > 0 && (
					<button className="clear-btn" onClick={onEmptyTrash}>
						Empty Trash
					</button>
				)}
			</div>
		</header>
	);
};

export default Header;
