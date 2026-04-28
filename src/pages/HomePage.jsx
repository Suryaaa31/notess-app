import { useEffect, useState, useContext } from 'react';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/network-data';
import { Link } from 'react-router-dom';
import { LocaleContext } from '../contexts/LocaleContext';
import { AuthContext } from '../contexts/AuthContext';

export default function HomePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const { locale } = useContext(LocaleContext);
  const { authUser } = useContext(AuthContext);

  async function fetchNotes() {
    setLoading(true);
    const { data } = await getActiveNotes();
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

  async function handleArchive(id) {
    await archiveNote(id);
    fetchNotes();
  }

  const filtered = notes.filter(n => n.title.toLowerCase().includes(keyword.toLowerCase()));

  return (
    <div>
      <div className="notes-header">
        <h2>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h2>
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
              <h3 className="note-title">{locale === 'id' ? `Halo, ${authUser?.name}!` : `Hello, ${authUser?.name}!`}</h3>
              <p className="note-body">{locale === 'id' ? 'Catatan Anda kosong. Yuk buat catatan pertama!' : 'Your notes are empty. Let\'s create one!'}</p>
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
                  <button className="archive" onClick={() => handleArchive(note.id)}>
                    {locale === 'id' ? 'Arsipkan' : 'Archive'}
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

      <Link to="/notes/new" className="fab" title="Tambah Catatan">
        +
      </Link>
    </div>
  );
}
