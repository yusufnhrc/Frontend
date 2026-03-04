import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { FloatLabel } from 'primereact/floatlabel';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        
        if (login(email, password)) {
            // --- AKILLI YÖNLENDİRME SİSTEMİ ---
            if (email === 'admin@istiklal.edu.tr') {
                navigate('/admin'); // Admin kendi paneline gider
            } else if (email === 'ogrenci@istiklal.edu.tr') {
                navigate('/'); // Öğrenci ana sayfaya gider
            } else {
                navigate('/panel'); // Müdür ve Personel görev paneline gider
            }
        } else {
            setError('Giriş bilgileri hatalı!');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh] animate-fade-in-down px-4">
            {/* Kartın içine p-fluid eklendi: İçindeki tüm form elemanlarını zorla %100 genişliğe çeker */}
            <Card className="w-full max-w-sm shadow-xl border-t-[8px] border-istiklal-red text-center rounded-2xl bg-white p-fluid">
                
                {/* Logo */}
                <div className="w-16 h-16 bg-istiklal-red rounded-full flex items-center justify-center text-white font-black text-2xl mx-auto mb-4 shadow-md border-4 border-white">
                    İÜ
                </div>
                
                <h2 className="text-2xl font-black mb-1 text-gray-800">Sisteme Giriş</h2>
                <p className="text-gray-400 mb-8 text-sm font-medium">TAYSİS - Talep Yönetim Sistemi</p>

                <form onSubmit={handleLogin} className="flex flex-col gap-6 w-full">
                    {error && <Message severity="error" text={error} className="w-full text-xs" />}

                    {/* E-POSTA ALANI */}
                    <div className="w-full">
                        <FloatLabel className="w-full" style={{ width: '100%' }}>
                            <InputText 
                                id="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                className="w-full p-3 border border-gray-200 rounded-lg focus:border-istiklal-red transition-all text-base shadow-sm" 
                                style={{ width: '100%' }}
                            />
                            <label htmlFor="email" className="text-sm font-medium text-gray-500">E-Posta Adresi</label>
                        </FloatLabel>
                    </div>

                    {/* ŞİFRE ALANI - Tüm katmanlara %100 genişlik zorlaması eklendi */}
                    <div className="w-full">
                        <FloatLabel className="w-full" style={{ width: '100%' }}>
                            <Password 
                                id="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                feedback={false} 
                                toggleMask 
                                className="w-full" 
                                inputClassName="w-full p-3 border border-gray-200 rounded-lg focus:border-istiklal-red transition-all text-base shadow-sm" 
                                style={{ width: '100%' }}
                                inputStyle={{ width: '100%' }}
                            />
                            <label htmlFor="password" className="text-sm font-medium text-gray-500">Şifre</label>
                        </FloatLabel>
                    </div>

                    {/* BUTON - İçindeki yazı ve ikon manuel olarak mükemmel hizalandı */}
                    <Button 
                        type="submit"
                        className="w-full bg-istiklal-red text-white border-none h-12 shadow-lg hover:bg-red-700 transform active:scale-95 transition-all mt-2 flex items-center justify-center gap-2 m-0" 
                    >
                        <i className="pi pi-sign-in text-lg"></i>
                        <span className="font-bold text-base">Giriş Yap</span>
                    </Button>
                </form>

                <div className="mt-6 flex flex-col gap-1 text-gray-400 text-xs font-medium">
                    <p>Öğrenci: ogrenci@istiklal.edu.tr / 123</p>
                    <p>Admin: admin@istiklal.edu.tr / 123</p>
                </div>
            </Card>
        </div>
    );
};

export default Login;