import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        // Sadece öğrenci rolündeki kullanıcılar için örnek veriler yüklenir
        if (user && user.role === 'NORMAL') {
            const dummyData = [
                { id: 'IST-8821', baslik: 'Laboratuvar Malzemeleri', durum: 'YENI', birim: 'Bilgi İşlem' },
                { id: 'IST-4412', baslik: 'Ders Programı Hk.', durum: 'INCELENIYOR', birim: 'Öğrenci İşleri' }
            ];
            setRequests(dummyData);
        }
    }, [user]);

    return (
        <div className="flex flex-col items-center p-4 animate-fade-in-down gap-10">
            {/* ÜST BAŞLIK - Tüm kullanıcılar ve misafirler ortak görür */}
            <div className="text-center mt-6">
                <h1 className="text-6xl md:text-8xl font-black text-istiklal-red mb-2 tracking-tighter drop-shadow-sm">TAYSİS</h1>
                <p className="text-gray-800 text-2xl font-bold tracking-widest uppercase mb-2">Talep Yönetim Sistemi</p>
                <p className="text-gray-600 text-xl font-medium italic">Geleceğe dair her görüşünüz bizim için değerli.</p>
            </div>

            {/* --- BÖLÜM 1: SADECE ÖĞRENCİ (NORMAL) VE MİSAFİRLER (!user) GÖRÜR --- */}
            {(user?.role === 'NORMAL' || !user) && (
                <>
                    {/* ÖĞRENCİ TAKİP TABLOSU - İstediğin gibi en üstte duruyor */}
                    {user?.role === 'NORMAL' && (
                        <div className="w-full max-w-6xl mt-4">
                            <Card title="Talep Takip Tablosu" className="shadow-2xl border-t-4 border-blue-500 overflow-hidden rounded-2xl">
                                <DataTable value={requests} className="p-datatable-sm mt-4" responsiveLayout="scroll">
                                    <Column field="id" header="Takip No" className="font-bold text-gray-700" />
                                    <Column field="baslik" header="Konu" />
                                    <Column field="birim" header="Birim" />
                                    <Column header="Durum" body={(r) => <Tag value={r.durum} severity={r.durum === 'YENI' ? 'danger' : 'warning'} className="font-bold" />} />
                                    <Column header="İşlemler" body={() => <Button icon="pi pi-eye" text severity="secondary" />} />
                                </DataTable>
                            </Card>
                        </div>
                    )}

                    {/* ANA AKSİYON KARTLARI - Tablonun altına alındı */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mt-4">
                        <Card className="hover-card border-t-8 border-istiklal-red shadow-2xl p-4 text-center rounded-2xl">
                            <i className="pi pi-pencil text-6xl text-istiklal-red mb-6"></i>
                            <h2 className="text-2xl font-bold mb-3 text-gray-800 uppercase">Talep Oluştur</h2>
                            <p className="text-gray-500 mb-8 min-h-[3rem]">Hızlıca bildirimde bulunmak için tıklayın.</p>
                            <Button 
                                label={user ? "Formu Aç" : "Giriş Yaparak Başla"} 
                                className="w-full bg-istiklal-red text-white border-none h-14 font-black text-lg shadow-lg hover:bg-red-700 transition-all rounded-xl"
                                onClick={() => navigate(user ? '/talep-olustur' : '/giris')}
                            />
                        </Card>

                        <Card className="hover-card border-t-8 border-blue-900 shadow-2xl p-4 text-center rounded-2xl">
                            <i className="pi pi-folder-open text-6xl text-blue-900 mb-6"></i>
                            <h2 className="text-2xl font-bold mb-3 text-gray-800 uppercase">Bilgi & Dokümanlar</h2>
                            <p className="text-gray-500 mb-8 min-h-[3rem]">Resmi formlar ve rehberlere ulaşın.</p>
                            <Button 
                                label="Dokümanlara Git" 
                                className="w-full bg-blue-900 text-white border-none h-14 font-black text-lg shadow-lg hover:bg-blue-950 transition-all rounded-xl"
                                onClick={() => navigate('/dokumanlar')}
                            />
                        </Card>
                    </div>
                </>
            )}

            {/* --- BÖLÜM 2: ADMİN, YÖNETİCİ VE PERSONEL İÇİN ÖZET PANELİ --- */}
            {/* Şartı güncelledik: Admin de artık bu paneli görebilecek */}
            {(user?.role === 'BIRIM_YONETICISI' || user?.role === 'BIRIM_YETKILISI' || user?.role === 'ADMIN') && (
                <div className="w-full max-w-6xl flex flex-col gap-8 animate-fade-in-up mt-4">
                    
                    {/* KARŞILAMA VE GÖREV PANELİNE YÖNLENDİRME */}
                    <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6 text-center md:text-left">
                            <div className="w-20 h-20 bg-istiklal-red rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-200">
                                <i className="pi pi-user text-4xl font-bold"></i>
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-gray-800">Hoş Geldin, {user.ad}!</h2>
                                <p className="text-gray-400 font-medium uppercase tracking-widest text-sm mt-1">{user.role.replace('_', ' ')} Paneli</p>
                            </div>
                        </div>
                        <Button 
                            label="Görev Paneline Git" 
                            icon="pi pi-arrow-right" 
                            iconPos="right" 
                            className="bg-gray-800 text-white border-none px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-black transition-all" 
                            onClick={() => navigate('/panel')} 
                        />
                    </div>

                    {/* SİSTEM GENEL İSTATİSTİKLERİ */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <Card className="text-center shadow-lg border-b-8 border-red-500 rounded-2xl hover:scale-105 transition-transform"> 
                            <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Yeni Bekleyen</h3> 
                            <p className="text-5xl font-black text-gray-800">4</p> 
                        </Card>
                        <Card className="text-center shadow-lg border-b-8 border-yellow-500 rounded-2xl hover:scale-105 transition-transform"> 
                            <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">İşlemde Olan</h3> 
                            <p className="text-5xl font-black text-gray-800">12</p> 
                        </Card>
                        <Card className="text-center shadow-lg border-b-8 border-green-500 rounded-2xl hover:scale-105 transition-transform"> 
                            <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Sonuçlanan</h3> 
                            <p className="text-5xl font-black text-gray-800">45</p> 
                        </Card>
                        <Card className="text-center shadow-lg border-b-8 border-gray-400 rounded-2xl hover:scale-105 transition-transform"> 
                            <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Toplam Görev</h3> 
                            <p className="text-5xl font-black text-gray-800">61</p> 
                        </Card>
                    </div>

                    {/* BİLGİLENDİRME (İPUCU) KUTUSU */}
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-4">
                        <i className="pi pi-info-circle text-blue-600 text-2xl mt-1"></i>
                        <div>
                            <h4 className="font-bold text-blue-900 uppercase text-sm">Hızlı İpucu</h4>
                            <p className="text-blue-700 text-sm mt-1">Görev Paneli üzerinden üzerinize atanan talepleri cevaplayabilir veya yetkiniz dahilinde diğer personele atama yapabilirsiniz.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;