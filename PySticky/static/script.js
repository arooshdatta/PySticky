document.addEventListener('DOMContentLoaded', loadNotes);

// Fetch all notes from Python backend
function loadNotes() {
    fetch('/api/notes')
        .then(response => response.json())
        .then(notes => {
            const board = document.getElementById('board');
            board.innerHTML = ''; // Clear board
            notes.forEach((noteText, index) => {
                createNoteElement(noteText, index);
            });
        });
}

// Send new note to Python backend
function addNote() {
    const input = document.getElementById('noteInput');
    const text = input.value.trim();

    if (text) {
        fetch('/api/notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: text })
        })
        .then(response => response.json())
        .then(data => {
            if(data.status === 'success') {
                loadNotes(); // Refresh board
                input.value = ''; // Clear input
            }
        });
    }
}

// Create the HTML for a single note
function createNoteElement(text, index) {
    const board = document.getElementById('board');
    
    const note = document.createElement('div');
    note.className = 'note';
    
    note.innerHTML = `
        <button class="delete-btn" onclick="deleteNote(${index})">✕</button>
        <p>${text}</p>
    `;
    
    board.appendChild(note);
}

// Ask Python to delete a note
function deleteNote(index) {
    fetch('/api/notes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index: index })
    })
    .then(() => loadNotes());
}