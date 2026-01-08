'use client';

import { useState, useEffect } from 'react';
import NoteCard from '@/app/components/NoteCard';
import NoteForm from '@/app/components/NoteForm';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await fetch('/api/notes');
      const data = await res.json();
      if (data.success) {
        setNotes(data.data);
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this note?')) return;

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
      });
      
      if (res.ok) {
        fetchNotes();
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingNote(null);
    fetchNotes();
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">My Notes</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            + New Note
          </button>
        </div>

        {showForm && (
          <NoteForm
            note={editingNote}
            onClose={handleFormClose}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={() => handleEdit(note)}
              onDelete={() => handleDelete(note._id)}
            />
          ))}
        </div>

        {notes.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-xl">No notes yet. Create your first note!</p>
          </div>
        )}
      </div>
    </main>
  );
}
