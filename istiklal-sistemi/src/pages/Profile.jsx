import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Güvenlik: Kullanıcı yoksa anasayfaya at
    if (!user) {
        navigate('/');
        return null;
    }

    return (
        <div className="flex items-center justify-center min-h-[75vh] px-4 animate-fade-in-down">
            <Card className="w-full max-w-lg shadow-2xl border-t-[8px] border-istiklal-red rounded-2xl bg-white overflow-hidden">
                
                {/* ÜST GÖRSEL VE AVATAR */}
                <div className="flex flex-col items-center mt-4 mb-8">
                    <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center text-white font-black text-4xl shadow-lg border-4 border-white z-10">
                        {user.ad.charAt(0).toUpperCase()}
                    </div>
                    <h2 className="text-3xl font-black mt-4 text-gray-800">{user.ad}</h2>
                    <span className="bg-red-100 text-istiklal-red font-black text-xs px-3 py-1 rounded-full uppercase tracking-widest mt-2">
                        {user.role.replace('_', ' ')}
                    </span>
                </div>

                {/* KULLANICI BİLGİLERİ */}
                <div className="flex flex-col gap-4 bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                        <span className="text-sm font-bold text-gray-400">E-Posta Adresi</span>
                        <span className="font-medium text-gray-800">{user.email}</span>
                    </div>
                    
                    {/* Sadece birimi olanlarda (Müdür/Personel) görünür */}
                    {user.birim && (
                        <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                            <span className="text-sm font-bold text-gray-400">Bağlı Olduğu Birim</span>
                            <span className="font-bold text-blue-600">{user.birim}</span>
                        </div>
                    )}

                    <div className="flex justify-between items-center pb-1">
                        <span className="text-sm font-bold text-gray-400">Hesap Durumu</span>
                        <span className="font-bold text-green-600 flex items-center gap-1">
                            <i className="pi pi-check-circle"></i> Aktif
                        </span>
                    </div>
                </div>

                {/* BUTONLAR */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <Button 
                        label="Şifremi Değiştir" 
                        icon="pi pi-lock" 
                        severity="secondary" 
                        className="w-full bg-gray-800 text-white border-none font-bold" 
                        onClick={() => alert("Şifre değiştirme modülü yakında eklenecek.")}
                    />
                    <Button 
                        label="Güvenli Çıkış" 
                        icon="pi pi-power-off" 
                        className="w-full bg-istiklal-red text-white border-none font-bold hover:bg-red-700" 
                        onClick={() => { logout(); navigate('/'); }}
                    />
                </div>
            </Card>
        </div>
    );
};

export default Profile;