import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote } from '../utils/network-data';
import { LocaleContext } from '../contexts/LocaleContext';

export default function DetailPage() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);

  useEffect(() => {
    async function fetchNote() {
      setLoading(true);
      const { data, error } = await getNote(id);
      if (error) {
          alert('Note not found!');
          navigate('/');
      } else {
          setNote(data);
      }
      setLoading(false);
    }
    fetchNote();
  }, [id, navigate]);

  if (loading) return <div className="loading">{locale === 'id' ? 'Memuat...' : 'Loading...'}</div>;
  if (!note) return null;

  return (
    <div className="detail-page">
      <h2 className="detail-title">{note.title}</h2>
      <div className="detail-date">
        {new Date(note.createdAt).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
      <div className="detail-body">
        {note.body}
      </div>
    </div>
  );
}
