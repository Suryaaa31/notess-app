import { useNavigate } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { addNote } from '../utils/network-data';
import { useContext } from 'react';
import { LocaleContext } from '../contexts/LocaleContext';

export default function AddPage() {
  const [title, onTitle] = useInput('');
  const [body, onBody] = useInput('');
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);

  async function handleSubmit(e) {
    e.preventDefault();
    await addNote({ title, body });
    navigate('/');
  }

  return (
    <div className="auth-container">
      <div className="glass-card" style={{ maxWidth: '600px' }}>
        <h2>{locale === 'id' ? 'Tambah Catatan Baru' : 'Add New Note'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input 
              value={title} 
              onChange={onTitle} 
              placeholder={locale === 'id' ? 'Ketik judul catatan di sini...' : 'Type note title here...'} 
              required 
              style={{ fontSize: '24px', fontWeight: 'bold' }}
            />
          </div>
          <div className="input-group">
            <textarea 
              value={body} 
              onChange={onBody} 
              placeholder={locale === 'id' ? 'Sebenarnya saya adalah ...' : 'Actually I am ...'} 
              required 
            />
          </div>
          <button className="btn-primary" type="submit">
            {locale === 'id' ? 'Simpan' : 'Save'}
          </button>
        </form>
      </div>
    </div>
  );
}