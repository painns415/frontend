"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Role = 'Super Admin' | 'Admin' | 'Viewer';

export interface User {
    name: string;
    email: string;
    role: Role;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string) => void;
    logout: () => void;
    switchRole: (role: Role) => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    // Default logged in for demo purposes
    const [user, setUser] = useState<User | null>({
        name: "Dr. Alex Operations",
        email: "alex@hospital.org",
        role: "Admin"
    });

    const login = (email: string) => {
        setUser({
            name: "Dr. Alex Operations",
            email,
            role: "Admin"
        });
    };

    const logout = () => setUser(null);

    const switchRole = (role: Role) => {
        if (user) {
            setUser({ ...user, role });
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, switchRole, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
