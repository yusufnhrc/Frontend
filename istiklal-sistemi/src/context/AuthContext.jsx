import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (email, password) => {
        if (password !== '123') return false;
        
        const accounts = {
            'admin@istiklal.edu.tr': { 
                ad: 'Yusuf Admin', 
                role: 'ADMIN', 
                email: 'admin@istiklal.edu.tr' // <-- Sadece bu eklendi
            },
            'yonetici@istiklal.edu.tr': { 
                ad: 'Birim Müdürü', 
                role: 'BIRIM_YONETICISI', 
                birim: 'Bilgi İşlem', 
                email: 'yonetici@istiklal.edu.tr' // <-- Sadece bu eklendi
            },
            'personel@istiklal.edu.tr': { 
                ad: 'Teknik Personel', 
                role: 'BIRIM_YETKILISI', 
                birim: 'Bilgi İşlem', 
                email: 'personel@istiklal.edu.tr' 
            },
            'ogrenci@istiklal.edu.tr': { 
                ad: 'Öğrenci Kullanıcı', 
                role: 'NORMAL', 
                email: 'ogrenci@istiklal.edu.tr' 
            }
        };

        if (accounts[email]) {
            setUser(accounts[email]);
            return true;
        }
        return false;
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);