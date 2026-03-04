import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Toast } from 'primereact/toast';
import { Tag } from 'primereact/tag';

const AdminPanel = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const toast = useRef(null);

    // --- DUYURU STATE'LERİ ---
    const [announcements, setAnnouncements] = useState([]);
    const [dialogVisible, setDialogVisible] = useState(false);
    const [duyuruBaslik, setDuyuruBaslik] = useState('');
    const [duyuruIcerik, setDuyuruIcerik] = useState('');

    // --- SİSTEM İSTATİSTİKLERİ (Simüle Edilmiş Veri) ---
    const sistemStatistikleri = {
        toplamTalep: 1250,
        cevaplananTalep: 980,
        islemBekleyen: 150,
        yeniGelen: 120
    };

    // YETKİ KONTROLÜ VE SAHTE VERİ YÜKLEME
    useEffect(() => {
        if (!user) return;
        
        if (user.role !== 'ADMIN') {
            navigate('/');
            return;
        }

        // Başlangıçta görünecek sahte duyurular
        setAnnouncements([
            { id: 1, baslik: 'Sistem Planlı Bakımı', icerik: 'Bu hafta sonu 02:00 - 04:00 arası sistemde iyileştirme çalışmaları yapılacaktır.', tarih: '12.05.2024', durum: 'YAYINDA' },
            { id: 2, baslik: 'Talep Formları Hk.', icerik: 'Kullanıcıların talep oluştururken görsel ekleme özelliği devreye alınmıştır.', tarih: '05.05.2024', durum: 'YAYINDA' }
        ]);
    }, [user, navigate]);

    // YENİ DUYURU YAYINLAMA MANTIĞI
    const handleYayinla = () => {
        if (!duyuruBaslik.trim() || !duyuruIcerik.trim()) {
            toast.current.show({ severity: 'warn', summary: 'Eksik Bilgi', detail: 'Lütfen başlık ve içerik alanlarını doldurun.', life: 3000 });
            return;
        }

        const yeniDuyuru = {
            id: announcements.length + 1,
            baslik: duyuruBaslik,
            icerik: duyuruIcerik,
            tarih: new Date().toLocaleDateString('tr-TR'),
            durum: 'YAYINDA'
        };

        setAnnouncements([yeniDuyuru, ...announcements]); // En başa ekler
        toast.current.show({ severity: 'success', summary: 'Başarılı', detail: 'Sistem duyurusu yayınlandı.', life: 3000 });
        
        setDialogVisible(false);
        setDuyuruBaslik('');
        setDuyuruIcerik('');
    };

    // TABLO TASARIMLARI
    const durumBodyTemplate = (row) => {
        return <Tag value={row.durum} severity="success" className="font-bold px-3 py-1" />;
    };

    const islemBodyTemplate = (row) => {
        return <Button icon="pi pi-trash" severity="danger" text title="Duyuruyu Kaldır" onClick={() => toast.current.show({ severity: 'info', summary: 'Bilgi', detail: 'Duyuru silme işlemi örnektir.' })} />;
    };

    // --- DUYURU PANELİ BAŞLIĞI (İÇ İÇE GEÇME SORUNU ÇÖZÜLDÜ) ---
    const duyuruHeader = (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full px-6 py-4 gap-4 bg-white border-b border-gray-100">
            <span className="font-black text-gray-800 text-2xl tracking-tight">Sistem Duyuruları</span>
            <Button 
                label="Yeni Duyuru Yayınla" 
                icon="pi pi-megaphone" 
                className="bg-blue-600 text-white border-none font-bold shadow-md hover:bg-blue-700 px-6 py-3 rounded-xl transition-all whitespace-nowrap flex-shrink-0" 
                onClick={() => setDialogVisible(true)} 
            />
        </div>
    );

    return (
        <div className="p-4 md:p-8 animate-fade-in-down max-w-7xl mx-auto">
            <Toast ref={toast} />

            {/* --- PROJE İSMİ BURAYA EKLENDİ --- */}
            <div className="flex items-center justify-between mb-8 bg-gray-800 text-white p-6 rounded-3xl shadow-xl border-b-4 border-istiklal-red">
                <div>
                    <h1 className="text-3xl font-black uppercase tracking-widest text-istiklal-red drop-shadow-md">TAYSİS <span className="text-white font-bold text-2xl">Admin Paneli</span></h1>
                    <p className="text-gray-400 text-sm mt-2 font-medium tracking-wider">Talep Yönetim Sistemi Genel Analizleri ve Yönetimi</p>
                </div>
                <i className="pi pi-shield text-6xl text-istiklal-red opacity-80"></i>
            </div>

            {/* --- 1. BÖLÜM: SİSTEM İSTATİSTİKLERİ --- */}
            <h2 className="text-xl font-bold text-gray-700 mb-4 ml-2"><i className="pi pi-chart-bar mr-2 text-istiklal-red"></i>Sistem Analizleri</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                <Card className="text-center shadow-xl border-b-8 border-gray-500 rounded-3xl hover:scale-105 transition-transform duration-300 cursor-default"> 
                    <h3 className="text-gray-400 font-bold uppercase text-xs mb-2 tracking-widest">Toplam Oluşturulan</h3> 
                    <p className="text-5xl font-black text-gray-800 drop-shadow-sm">{sistemStatistikleri.toplamTalep}</p> 
                </Card>
                <Card className="text-center shadow-xl border-b-8 border-green-500 rounded-3xl hover:scale-105 transition-transform duration-300 cursor-default bg-green-50/50"> 
                    <h3 className="text-green-700 font-bold uppercase text-xs mb-2 tracking-widest">Çözülen / Cevaplanan</h3> 
                    <p className="text-5xl font-black text-green-600 drop-shadow-sm">{sistemStatistikleri.cevaplananTalep}</p> 
                </Card>
                <Card className="text-center shadow-xl border-b-8 border-yellow-500 rounded-3xl hover:scale-105 transition-transform duration-300 cursor-default"> 
                    <h3 className="text-gray-400 font-bold uppercase text-xs mb-2 tracking-widest">Şu An İşlemde</h3> 
                    <p className="text-5xl font-black text-gray-800 drop-shadow-sm">{sistemStatistikleri.islemBekleyen}</p> 
                </Card>
                <Card className="text-center shadow-xl border-b-8 border-red-500 rounded-3xl hover:scale-105 transition-transform duration-300 cursor-default"> 
                    <h3 className="text-gray-400 font-bold uppercase text-xs mb-2 tracking-widest">Yeni / Bekleyen</h3> 
                    <p className="text-5xl font-black text-gray-800 drop-shadow-sm">{sistemStatistikleri.yeniGelen}</p> 
                </Card>
            </div>

            {/* --- 2. BÖLÜM: DUYURU YÖNETİMİ --- */}
            {/* Kartın kendi iç padding'ini sıfırladık (pt-0 px-0) ki header tam otursun */}
            <Card header={duyuruHeader} className="shadow-2xl overflow-hidden rounded-3xl border-t-[8px] border-blue-600 p-0">
                <DataTable value={announcements} paginator rows={5} className="p-datatable-lg mt-2" emptyMessage="Henüz bir duyuru yayınlanmamış.">
                    <Column field="tarih" header="Yayın Tarihi" className="font-bold text-gray-600 w-40 pl-6" />
                    <Column field="baslik" header="Duyuru Başlığı" className="font-black text-gray-800" />
                    <Column field="icerik" header="İçerik" className="text-gray-600" />
                    <Column header="Durum" body={durumBodyTemplate} className="w-32" />
                    <Column header="İşlem" body={islemBodyTemplate} className="w-24 text-center pr-4" />
                </DataTable>
            </Card>

            {/* YENİ DUYURU EKLEME PENCERESİ */}
            <Dialog header="Yeni Sistem Duyurusu Yayınla" visible={dialogVisible} style={{ width: '600px' }} onHide={() => setDialogVisible(false)} className="rounded-3xl shadow-2xl border-t-[10px] border-blue-600">
                <div className="flex flex-col gap-6 mt-4">
                    
                    <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 flex items-start gap-4">
                        <i className="pi pi-info-circle text-blue-600 text-2xl mt-1"></i>
                        <p className="text-sm text-blue-800 font-medium leading-relaxed">Bu alandan yayınlayacağınız duyurular, sisteme giriş yapan tüm personel ve öğrencilerin ana sayfasında veya duyurular sekmesinde anında görünecektir.</p>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-widest">Duyuru Başlığı</label>
                        <InputText 
                            value={duyuruBaslik} 
                            onChange={(e) => setDuyuruBaslik(e.target.value)} 
                            placeholder="Örn: Hafta Sonu Bakım Çalışması" 
                            className="w-full p-4 border-gray-300 rounded-xl font-bold text-lg bg-gray-50 focus:bg-white transition-colors" 
                            autoFocus
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-widest">Duyuru İçeriği</label>
                        <InputTextarea 
                            value={duyuruIcerik} 
                            onChange={(e) => setDuyuruIcerik(e.target.value)} 
                            rows={6} 
                            className="w-full border border-gray-300 p-4 rounded-xl text-base bg-gray-50 focus:bg-white transition-colors" 
                            placeholder="Kullanıcılara iletilmek istenen mesajı buraya yazınız..." 
                        />
                    </div>

                    <div className="flex justify-end gap-4 mt-4 border-t border-gray-100 pt-6">
                        <Button label="Vazgeç" severity="secondary" text className="font-bold px-6 py-3 rounded-xl hover:bg-gray-100" onClick={() => setDialogVisible(false)} />
                        <Button label="Hemen Yayınla" icon="pi pi-send" className="bg-blue-600 text-white border-none font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-1" onClick={handleYayinla} />
                    </div>
                </div>
            </Dialog>

        </div>
    );
};

export default AdminPanel;