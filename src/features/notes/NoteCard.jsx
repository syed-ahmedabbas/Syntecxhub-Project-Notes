import React from 'react';
import IconButton from '../../components/ui/IconButton';

// Helper to generate a deterministic, high-quality light color palette for different tag names
const getTagStyles = (tag) => {
	const lower = (tag || '').toLowerCase();
	switch (lower) {
		case 'work':
			return {
				backgroundColor: 'rgba(59, 130, 246, 0.1)',
				color: '#3B82F6',
				border: '1px solid rgba(59, 130, 246, 0.2)'
			};
		case 'personal':
			return {
				backgroundColor: 'rgba(16, 185, 129, 0.1)',
				color: '#10B981',
				border: '1px solid rgba(16, 185, 129, 0.2)'
			};
		case 'ideas':
			return {
				backgroundColor: 'rgba(139, 92, 246, 0.1)',
				color: '#8B5CF6',
				border: '1px solid rgba(139, 92, 246, 0.2)'
			};
		case 'other':
		default:
			return {
				backgroundColor: 'rgba(100, 116, 139, 0.1)',
				color: '#64748B',
				border: '1px solid rgba(100, 116, 139, 0.2)'
			};
	}
};

const NoteCard = ({
	note,
	onDelete,
	onRestore,
	onPermanentlyDelete,
	onTogglePin,
}) => {
	const { id, text, date, isPinned, tag, isArchived } = note;
	const tagStyle = getTagStyles(tag);

	return (
		<div className="note">
			{/* Pin button inside note card, only show if not archived */}
			{!isArchived && (
				<IconButton
					onClick={() => onTogglePin(id)}
					className={`pin-btn ${isPinned ? 'pinned' : ''}`}
					title={isPinned ? "Unpin note" : "Pin note"}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill={isPinned ? "currentColor" : "none"}
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<line x1="12" y1="17" x2="12" y2="22" />
						<path d="M5 17h14v-1.76a2 2 0 0 0-.44-1.24l-2.78-3.5A2 2 0 0 1 15 9.24V5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v4.24c0 .43-.14.85-.4 1.2l-2.8 3.5a2 2 0 0 0-.44 1.25V17Z" />
					</svg>
				</IconButton>
			)}

			<div className="note-header">
				<p className="note-text">{text}</p>
			</div>

			<div className="note-footer">
				<div className="note-meta">
					{tag && (
						<span className="tag-badge" style={tagStyle}>
							{tag}
						</span>
					)}
					<span className="note-date">{date}</span>
				</div>
				<div className="note-actions">
					{!isArchived ? (
						<IconButton
							onClick={() => onDelete(id)}
							className="delete-btn"
							title="Move to trash"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M3 6h18" />
								<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
								<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
							</svg>
						</IconButton>
					) : (
						<>
							<IconButton
								onClick={() => onRestore(id)}
								className="restore-btn"
								title="Restore note"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
									<path d="M3 3v5h5" />
								</svg>
							</IconButton>
							<IconButton
								onClick={() => onPermanentlyDelete(id)}
								className="delete-btn"
								title="Delete permanently"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M3 6h18" />
									<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
									<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
									<line x1="10" y1="11" x2="10" y2="17" />
									<line x1="14" y1="11" x2="14" y2="17" />
								</svg>
							</IconButton>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default NoteCard;
