import React from 'react';
import NoteCard from './NoteCard';
import NoteForm from './NoteForm';

const NoteGrid = ({
	notes,
	activeView,
	onAddNote,
	onDeleteNote,
	onRestoreNote,
	onPermanentlyDeleteNote,
	onTogglePin,
	characterLimit,
}) => {
	// Separate active and archived notes
	if (activeView === 'trash') {
		if (notes.length === 0) {
			return (
				<div className="empty-state">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="48"
						height="48"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M3 6h18" />
						<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
						<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
						<line x1="10" y1="11" x2="10" y2="17" />
						<line x1="14" y1="11" x2="14" y2="17" />
					</svg>
					<p>Your trash bin is empty!</p>
				</div>
			);
		}

		return (
			<div className="notes-list">
				{notes.map((note) => (
					<NoteCard
						key={note.id}
						note={note}
						onDelete={onDeleteNote}
						onRestore={onRestoreNote}
						onPermanentlyDelete={onPermanentlyDeleteNote}
						onTogglePin={onTogglePin}
					/>
				))}
			</div>
		);
	}

	// Active view: group by pinned vs others
	const pinnedNotes = notes.filter((note) => note.isPinned);
	const otherNotes = notes.filter((note) => !note.isPinned);

	return (
		<div className="grid-wrapper">
			{pinnedNotes.length > 0 && (
				<div>
					<h2 className="section-title">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="currentColor"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M5 17h14v-1.76a2 2 0 0 0-.44-1.24l-2.78-3.5A2 2 0 0 1 15 9.24V5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v4.24c0 .43-.14.85-.4 1.2l-2.8 3.5a2 2 0 0 0-.44 1.25V17Z" />
						</svg>
						Pinned
					</h2>
					<div className="notes-list" style={{ marginBottom: '1.5rem' }}>
						{pinnedNotes.map((note) => (
							<NoteCard
								key={note.id}
								note={note}
								onDelete={onDeleteNote}
								onRestore={onRestoreNote}
								onPermanentlyDelete={onPermanentlyDeleteNote}
								onTogglePin={onTogglePin}
							/>
						))}
					</div>
				</div>
			)}

			<div>
				{pinnedNotes.length > 0 && (
					<h2 className="section-title">Other Notes</h2>
				)}
				<div className="notes-list">
					{otherNotes.map((note) => (
						<NoteCard
							key={note.id}
							note={note}
							onDelete={onDeleteNote}
							onRestore={onRestoreNote}
							onPermanentlyDelete={onPermanentlyDeleteNote}
							onTogglePin={onTogglePin}
						/>
					))}
					<NoteForm onAddNote={onAddNote} characterLimit={characterLimit} />
				</div>
			</div>
		</div>
	);
};

export default NoteGrid;
