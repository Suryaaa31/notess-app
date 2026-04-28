import { useContext } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext';
import { ThemeContext } from './contexts/ThemeContext';
import { LocaleContext } from './contexts/LocaleContext';

import HomePage from './pages/HomePage';
import ArchivedPage from './pages/ArchivedPage';
import DetailPage from './pages/DetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AddPage from './pages/AddPage';

export default function App() {
  const { authUser, onLogout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale } = useContext(LocaleContext);

  if (!authUser) {
    return (
      <div className="app-container">
        <header>
          <div className="header-content">
            <h1 className="header-title">
              <Link to="/">Aplikasi Catatan</Link>
            </h1>
            <nav>
              <button className="icon-btn" onClick={toggleLocale}>
                G文
              </button>
              <button className="icon-btn" onClick={toggleTheme}>
                {theme === 'light' ? '☾' : '☼'}
              </button>
            </nav>
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header>
        <div className="header-content">
          <h1 className="header-title">
            <Link to="/">Aplikasi Catatan</Link>
          </h1>
          <nav>
            <Link to="/archived">{locale === 'id' ? 'Terarsip' : 'Archived'}</Link>
            <button className="icon-btn" onClick={toggleLocale}>
              G文
            </button>
            <button className="icon-btn" onClick={toggleTheme}>
              {theme === 'light' ? '☾' : '☼'}
            </button>
            <button className="icon-btn" onClick={onLogout} title="Logout">
              [→ {authUser?.name}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archived" element={<ArchivedPage />} />
          <Route path="/notes/:id" element={<DetailPage />} />
          <Route path="/notes/new" element={<AddPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}
