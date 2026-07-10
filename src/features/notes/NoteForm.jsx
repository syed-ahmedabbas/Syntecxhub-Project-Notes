import { useState } from 'react';

const TAG_OPTIONS = ['Work', 'Personal', 'Ideas', 'Other'];

const NoteForm = ({ onAddNote, characterLimit }) => {
	const [noteText, setNoteText] = useState('');
	const [selectedTag, setSelectedTag] = useState('Work');

	const handleChange = (event) => {
		if (characterLimit - event.target.value.length >= 0) {
			setNoteText(event.target.value);
		}
	};

	const handleSaveClick = () => {
		if (noteText.trim().length > 0) {
			onAddNote(noteText, selectedTag);
			setNoteText('');
		}
	};

	return (
		<div className="note new">
			<textarea
				rows="6"
				placeholder="Type to add a note..."
				value={noteText}
				onChange={handleChange}
			></textarea>
			
			<div className="tag-selector">
				{TAG_OPTIONS.map((tag) => (
					<button
						key={tag}
						type="button"
						className={`tag-pill ${selectedTag === tag ? 'selected' : ''}`}
						onClick={() => setSelectedTag(tag)}
					>
						{tag}
					</button>
				))}
			</div>

			<div className="note-footer">
				<small className="note-date">
					{characterLimit - noteText.length} Remaining
				</small>
				<button
					className="save"
					onClick={handleSaveClick}
					disabled={noteText.trim().length === 0}
				>
					Save
				</button>
			</div>
		</div>
	);
};

export default NoteForm;
