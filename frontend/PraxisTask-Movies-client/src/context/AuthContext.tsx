import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface User {
    email: string;
    role: 'Admin' | 'Employee' | 'User';
}

interface AuthContextType {
    user: User | null;
    login: (email: string, role: 'Admin' | 'Employee' | 'User') => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('auth_user');
        return saved ? JSON.parse(saved) : null;
    });

    const login = (email: string, role: 'Admin' | 'Employee' | 'User') => {
        const newUser: User = { email, role };
        setUser(newUser);
        localStorage.setItem('auth_user', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('auth_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
