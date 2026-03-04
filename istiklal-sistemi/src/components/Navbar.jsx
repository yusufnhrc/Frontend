import React, { useState } from 'react';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Avatar } from 'primereact/avatar';
import { Dialog } from 'primereact/dialog';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    
    // --- PROFİL PENCERESİ İÇİN STATE ---
    const [profileVisible, setProfileVisible] = useState(false);

    // AKILLI MENÜ ÖĞELERİ: Roller arası mantık hataları giderildi
    const items = [
        // Ana Sayfa ve Dokümanlar artık her roldeki kullanıcı için görünür
        { label: 'Ana Sayfa', icon: 'pi pi-home', command: () => navigate('/') },
        { label: 'Dokümanlar', icon: 'pi pi-folder-open', command: () => navigate('/dokumanlar') },
        
        // Talep Sorgula: Giriş yapmayanlar veya NORMAL kullanıcılar (öğrenciler) görsün
        (!user || user?.role === 'NORMAL') && { label: 'Talep Sorgula', icon: 'pi pi-search', command: () => navigate('/talep-sorgula') },
        
        // Talep Oluştur: SADECE giriş yapmış ÖĞRENCİ (NORMAL) görebilir
        user?.role === 'NORMAL' && { label: 'Talep Oluştur', icon: 'pi pi-pencil', command: () => navigate('/talep-olustur') },

        // Görev Paneli: ADMİN, YÖNETİCİ ve PERSONEL artık ortaklaşa burayı görebilir (Dashboard)
        (user?.role === 'ADMIN' || user?.role === 'BIRIM_YONETICISI' || user?.role === 'BIRIM_YETKILISI') && 
        { label: 'Görev Paneli', icon: 'pi pi-briefcase', command: () => navigate('/panel') },
        
        // Sistem Yönetimi: Sadece ADMİN'e özel kalmaya devam eder
        user?.role === 'ADMIN' && { label: 'Sistem Yönetimi', icon: 'pi pi-shield', command: () => navigate('/admin') }
    ].filter(Boolean);

    // LOGO YÖNLENDİRMESİ
    const start = (
        <div className="flex items-center gap-3 mr-6 cursor-pointer select-none" onClick={() => navigate(user?.role === 'ADMIN' ? '/admin' : '/')}>
            <div className="w-11 h-11 bg-istiklal-red rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-md text-xl">T</div>
            <div className="flex flex-col">
                <span className="font-extrabold text-2xl text-gray-800 tracking-tighter leading-none">TAYSİS</span>
                <span className="text-[9px] font-bold text-gray-500 tracking-widest mt-1">TALEP YÖNETİM SİSTEMİ</span>
            </div>
        </div>
    );

    const end = user ? (
        <div className="flex items-center gap-4">
            <button 
                type="button"
                className="flex items-center gap-3 bg-transparent border-none cursor-pointer hover:bg-gray-100 p-2 rounded-xl transition-all outline-none select-none"
                onClick={() => setProfileVisible(true)}
            >
                <div className="text-right hidden sm:block pointer-events-none">
                    <span className="block text-sm font-bold text-gray-800 uppercase leading-none">{user.ad}</span>
                    <span className="block text-[10px] text-istiklal-red font-black uppercase tracking-wider mt-1">
                        {user.role.replace('_', ' ')}
                    </span>
                </div>
                <Avatar 
                    label={user?.ad?.charAt(0).toUpperCase()} 
                    shape="circle" 
                    size="large" 
                    className="bg-gray-800 text-white font-black border-2 border-white shadow-sm pointer-events-none"
                />
            </button>
            <Button icon="pi pi-power-off" severity="danger" rounded text onClick={() => { logout(); navigate('/'); }} title="Güvenli Çıkış" />
        </div>
    ) : (
        <Button 
            label="Giriş Yap" 
            icon="pi pi-user" 
            className="bg-istiklal-red text-white border-none font-bold px-6 py-3 shadow-md hover:bg-red-700 transition-all" 
            onClick={() => navigate('/giris')} 
        />
    );

    return (
        <>
            <div className="sticky top-0 z-50 bg-white border-b-4 border-istiklal-red shadow-lg">
                <Menubar model={items} start={start} end={end} className="border-none bg-transparent px-6 h-20" />
            </div>

            <Dialog 
                header="Kullanıcı Kartı" 
                visible={profileVisible} 
                style={{ width: '380px' }} 
                onHide={() => setProfileVisible(false)} 
                className="rounded-3xl border-t-[10px] border-istiklal-red shadow-2xl"
            >
                {user && (
                    <div className="flex flex-col items-center py-4">
                        <Avatar label={user.ad.charAt(0).toUpperCase()} shape="circle" size="xlarge" className="bg-gray-800 text-white font-black mb-4 shadow-xl border-4 border-gray-100" />
                        <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight">{user.ad}</h2>
                        <span className="bg-red-50 text-istiklal-red font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest mt-2 mb-8 border border-red-100">
                            {user.role.replace('_', ' ')}
                        </span>
                        <div className="w-full bg-gray-50 p-6 rounded-2xl border flex flex-col gap-3 shadow-inner">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-[10px] font-black text-gray-400 uppercase italic">E-Posta</span>
                                <span className="font-bold text-gray-700 text-sm">{user.email}</span>
                            </div>
                            {user.birim && (
                                <div className="flex justify-between pt-1">
                                    <span className="text-[10px] font-black text-gray-400 uppercase italic">Birim</span>
                                    <span className="font-bold text-blue-600 text-sm">{user.birim}</span>
                                </div>
                            )}
                        </div>
                        <Button label="Kapat" className="w-full mt-8 bg-gray-800 text-white border-none font-black text-xs h-12 rounded-xl hover:bg-black transition-colors" onClick={() => setProfileVisible(false)} />
                    </div>
                )}
            </Dialog>
        </>
    );
};

export default Navbar;