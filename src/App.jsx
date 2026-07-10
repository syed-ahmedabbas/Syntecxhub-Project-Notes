import { useState, useEffect } from 'react';
import { useNotes } from './hooks/useNotes';
import Header from './features/notes/Header';
import SearchInput from './components/ui/SearchInput';
import NoteGrid from './features/notes/NoteGrid';

const App = () => {
	const [darkMode, setDarkMode] = useState(() => {
		const savedMode = localStorage.getItem('react-notes-app-dark-mode');
		return savedMode === 'true';
	});

	const {
		notes,
		allNotesCount,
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
		characterLimit,
	} = useNotes();

	useEffect(() => {
		localStorage.setItem('react-notes-app-dark-mode', darkMode);
		if (darkMode) {
			document.body.classList.add('dark-mode');
		} else {
			document.body.classList.remove('dark-mode');
		}
	}, [darkMode]);

	return (
		<div className="container">
			<Header
				darkMode={darkMode}
				setDarkMode={setDarkMode}
				activeView={activeView}
				setActiveView={setActiveView}
				allNotesCount={allNotesCount}
				onEmptyTrash={emptyTrash}
			/>
			<SearchInput value={searchText} onChange={setSearchText} />
			<NoteGrid
				notes={notes}
				activeView={activeView}
				onAddNote={addNote}
				onDeleteNote={deleteNote}
				onRestoreNote={restoreNote}
				onPermanentlyDeleteNote={permanentlyDelete}
				onTogglePin={togglePin}
				characterLimit={characterLimit}
			/>
		</div>
	);
};

export default App;
