import { createContext, useState, useEffect } from 'react';
import { getUserLogged, putAccessToken } from '../utils/network-data';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [authUser, setAuthUser] = useState(null);

    useEffect(() => {
        async function fetchUser() {
        const { data } = await getUserLogged();
        setAuthUser(data);
        }
        fetchUser();
    }, []);

    async function onLoginSuccess(token) {
        putAccessToken(token);
        const { data } = await getUserLogged();
        setAuthUser(data);
    }

    function onLogout() {
        putAccessToken('');
        setAuthUser(null);
    }

    return (
        <AuthContext.Provider value={{ authUser, onLoginSuccess, onLogout }}>
        {children}
        </AuthContext.Provider>
    );
}