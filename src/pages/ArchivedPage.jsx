import { useEffect, useState, useContext } from 'react';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/network-data';
import { Link } from 'react-router-dom';
import { LocaleContext } from '../contexts/LocaleContext';

export default function ArchivedPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const { locale } = useContext(LocaleContext);

  async function fetchNotes() {
    setLoading(true);
    const { data } = await getArchivedNotes();
    setNotes(data || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  async function handleDelete(id) {
    await deleteNote(id);
    fetchNotes();
  }

  async function handleUnarchive(id) {
    await unarchiveNote(id);
    fetchNotes();
  }

  const filtered = notes.filter(n => n.title.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <div>
      <div className="notes-header">
        <h2>{locale === 'id' ? 'Catatan Terarsip' : 'Archived Notes'}</h2>
      </div>

      <input
        className="search-bar"
        placeholder={locale === 'id' ? 'Cari berdasarkan judul ...' : 'Search by title...'}
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {loading ? (
        <div className="loading">{locale === 'id' ? 'Memuat catatan...' : 'Loading notes...'}</div>
      ) : (
        <div className="notes-grid">
          {notes.length === 0 ? (
            <div className="note-card">
              <p className="note-body">{locale === 'id' ? 'Tidak ada catatan terarsip.' : 'No archived notes.'}</p>
            </div>
          ) : (
            filtered.map(note => (
              <div className="note-card" key={note.id}>
                <Link to={`/notes/${note.id}`} className="note-title">
                  {note.title}
                </Link>
                <div className="note-date">
                  {new Date(note.createdAt).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <div className="note-body">{note.body}</div>
                <div className="note-actions">
                  <button className="archive" onClick={() => handleUnarchive(note.id)}>
                    {locale === 'id' ? 'Batal Arsip' : 'Unarchive'}
                  </button>
                  <button className="delete" onClick={() => handleDelete(note.id)}>
                    {locale === 'id' ? 'Hapus' : 'Delete'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
