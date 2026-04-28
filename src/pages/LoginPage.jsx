import useInput from '../hooks/useInput';
import { login } from '../utils/network-data';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { LocaleContext } from '../contexts/LocaleContext';
import { Link } from 'react-router-dom';

export default function LoginPage() {
    const [email, onEmail] = useInput('');
    const [password, onPassword] = useInput('');
    const { onLoginSuccess } = useContext(AuthContext);
    const { locale } = useContext(LocaleContext);

    async function handleSubmit(e) {
        e.preventDefault();
        const { data } = await login({ email, password });

        if (data) {
            onLoginSuccess(data.accessToken);
        }
    }

    return (
        <div className="auth-container">
            <div className="glass-card">
                <h2>{locale === 'id' ? 'Yuk, login untuk menggunakan aplikasi.' : 'Login to use the application.'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>{locale === 'id' ? 'Email' : 'Email'}</label>
                        <input type="email" value={email} onChange={onEmail} placeholder="Email" required />
                    </div>
                    <div className="input-group">
                        <label>{locale === 'id' ? 'Kata Sandi' : 'Password'}</label>
                        <input type="password" value={password} onChange={onPassword} placeholder="Password" required />
                    </div>
                    <button className="btn-primary" type="submit">Login</button>
                </form>
                <div className="auth-link">
                    {locale === 'id' ? 'Belum punya akun? ' : 'Don\'t have an account? '} 
                    <Link to="/register">{locale === 'id' ? 'Daftar di sini' : 'Register here'}</Link>
                </div>
            </div>
        </div>
    );
}