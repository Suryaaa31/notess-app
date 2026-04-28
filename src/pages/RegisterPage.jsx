import useInput from '../hooks/useInput';
import { register } from '../utils/network-data';
import { useNavigate, Link } from 'react-router-dom';
import { useContext } from 'react';
import { LocaleContext } from '../contexts/LocaleContext';

export default function RegisterPage() {
  const [name, onName] = useInput('');
  const [email, onEmail] = useInput('');
  const [password, onPassword] = useInput('');
  const [confirmPassword, onConfirmPassword] = useInput('');
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
        alert(locale === 'id' ? 'Password dan Confirm Password tidak cocok' : 'Password and Confirm Password do not match');
        return;
    }

    const { error } = await register({ name, email, password });
    if (!error) {
        alert(locale === 'id' ? 'Registrasi berhasil' : 'Registration successful');
        navigate('/');
    }
  }

  return (
    <div className="auth-container">
      <div className="glass-card">
        <h2>{locale === 'id' ? 'Isi form untuk mendaftar akun.' : 'Fill the form to register an account.'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>{locale === 'id' ? 'Nama' : 'Name'}</label>
            <input value={name} onChange={onName} placeholder={locale === 'id' ? 'Nama' : 'Name'} required />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={onEmail} placeholder="Email" required />
          </div>
          <div className="input-group">
            <label>{locale === 'id' ? 'Kata Sandi' : 'Password'}</label>
            <input type="password" value={password} onChange={onPassword} placeholder={locale === 'id' ? 'Kata Sandi' : 'Password'} required />
          </div>
          <div className="input-group">
            <label>{locale === 'id' ? 'Konfirmasi Kata Sandi' : 'Confirm Password'}</label>
            <input type="password" value={confirmPassword} onChange={onConfirmPassword} placeholder={locale === 'id' ? 'Konfirmasi Kata Sandi' : 'Confirm Password'} required />
          </div>

          <button className="btn-primary" type="submit">Register</button>
        </form>

        <div className="auth-link">
          {locale === 'id' ? 'Sudah punya akun? ' : 'Already have an account? '}
          <Link to="/">{locale === 'id' ? 'Login di sini' : 'Login here'}</Link>
        </div>
      </div>
    </div>
  );
}