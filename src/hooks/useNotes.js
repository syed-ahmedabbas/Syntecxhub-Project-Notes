import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';

const SEED_NOTES = [
	{
		id: nanoid(),
		text: 'Welcome to your new notes app! 🚀 Try pinning this note to keep it at the top.',
		date: new Date().toLocaleDateString(),
		isPinned: true,
		tag: 'Work',
		isArchived: false,
	},
	{
		id: nanoid(),
		text: 'This is a personal note with a badge. You can categorize notes as Work, Personal, Ideas, etc.',
		date: new Date().toLocaleDateString(),
		isPinned: false,
		tag: 'Personal',
		isArchived: false,
	},
	{
		id: nanoid(),
		text: 'Soft deleted notes will be moved to the Trash Bin instead of being deleted instantly. You can access it via the tabs at the top!',
		date: new Date().toLocaleDateString(),
		isPinned: false,
		tag: 'Ideas',
		isArchived: true,
	}
];

export const useNotes = () => {
	const [notes, setNotes] = useState(() => {
		const saved = localStorage.getItem('react-notes-app-data-v2');
		if (saved) {
			try {
				return JSON.parse(saved);
			} catch (e) {
				console.error('Failed to parse notes', e);
			}
		}
		return SEED_NOTES;
	});

	const [searchText, setSearchText] = useState('');
	const [activeView, setActiveView] = useState('active'); // 'active' | 'trash'

	useEffect(() => {
		localStorage.setItem('react-notes-app-data-v2', JSON.stringify(notes));
	}, [notes]);

	const addNote = (text, tag) => {
		const newNote = {
			id: nanoid(),
			text: text.trim(),
			date: new Date().toLocaleDateString(),
			isPinned: false,
			tag: tag || 'Other',
			isArchived: false,
		};
		setNotes((prevNotes) => [newNote, ...prevNotes]);
	};

	const deleteNote = (id) => {
		setNotes((prevNotes) =>
			prevNotes.map((note) =>
				note.id === id ? { ...note, isArchived: true, isPinned: false } : note
			)
		);
	};

	const restoreNote = (id) => {
		setNotes((prevNotes) =>
			prevNotes.map((note) =>
				note.id === id ? { ...note, isArchived: false } : note
			)
		);
	};

	const permanentlyDelete = (id) => {
		setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
	};

	const emptyTrash = () => {
		setNotes((prevNotes) => prevNotes.filter((note) => !note.isArchived));
	};

	const togglePin = (id) => {
		setNotes((prevNotes) =>
			prevNotes.map((note) =>
				note.id === id ? { ...note, isPinned: !note.isPinned } : note
			)
		);
	};

	// Derived states
	const filteredNotes = notes.filter((note) => {
		// Filter by archive state
		const matchArchive = activeView === 'trash' ? note.isArchived : !note.isArchived;
		// Filter by search text
		const matchSearch = note.text.toLowerCase().includes(searchText.toLowerCase()) || 
							(note.tag && note.tag.toLowerCase().includes(searchText.toLowerCase()));
		return matchArchive && matchSearch;
	});

	// Get active count, trash count
	const activeCount = notes.filter((n) => !n.isArchived).length;
	const trashCount = notes.filter((n) => n.isArchived).length;

	return {
		notes: filteredNotes,
		allNotesCount: {
			active: activeCount,
			trash: trashCount,
		},
		searchText,
		setSearchText,
		activeView,
		setActiveView,
		addNote,
		deleteNote,
		restoreNote,
		permanentlyDelete,
		emptyTrash,
		togglePin,
		characterLimit: 200,
	};
};
