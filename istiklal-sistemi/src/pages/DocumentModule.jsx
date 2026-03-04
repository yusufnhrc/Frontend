import React, { useState } from 'react';
import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { TabView, TabPanel } from 'primereact/tabview';
import { Tag } from 'primereact/tag';
import { InputText } from 'primereact/inputtext';
import { useAuth } from '../context/AuthContext';

const DocumentModule = () => {
    const { user } = useAuth();
    const [globalFilter, setGlobalFilter] = useState('');

    const units = [
        { name: 'Bilgi İşlem Daire Bşk.', gorev: 'Teknik Destek ve Yazılım', konum: 'Rektörlük Kat: 2', iletisim: 'bim@istiklal.edu.tr', icon: 'pi-desktop' },
        { name: 'Öğrenci İşleri Daire Bşk.', gorev: 'Kayıt ve Mezuniyet', konum: 'Merkez Kampüs A Blok', iletisim: 'oidb@istiklal.edu.tr', icon: 'pi-user' },
        { name: 'SKS Daire Bşk.', gorev: 'Beslenme ve Sosyal', konum: 'Öğrenci Merkezi', iletisim: 'sks@istiklal.edu.tr', icon: 'pi-heart' }
    ];

    const documents = [
        { baslik: 'Kayıt Dondurma Dilekçesi', kategori: 'Form', tarih: '2025-09-01', format: 'PDF' },
        { baslik: 'Öğrenci Disiplin Yönetmeliği', kategori: 'Yönetmelik', tarih: '2024-01-15', format: 'PDF' },
        { baslik: 'Staj Başvuru Kılavuzu', kategori: 'Kılavuz', tarih: '2026-02-10', format: 'DOCX' }
    ];

    // İkonlu Birim İsimleri
    const unitNameTemplate = (rowData) => (
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                <i className={`pi ${rowData.icon} text-istiklal-red`}></i>
            </div>
            <span className="font-bold text-gray-700">{rowData.name}</span>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto p-4 animate-fade-in-down">
            {/* Üst Header Kartı */}
            <div className="relative overflow-hidden bg-white p-8 rounded-2xl shadow-xl mb-8 border-l-[12px] border-istiklal-red">
                <div className="relative z-10">
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Doküman ve Bilgi Merkezi</h1>
                    <p className="text-gray-500 mt-2 text-lg font-medium italic">
                        Birim rehberlerine ve resmi formlara hızlı erişim paneli.
                    </p>
                </div>
                <i className="pi pi-file-pdf absolute -right-4 -bottom-4 text-[12rem] text-gray-50 opacity-50"></i>
            </div>

            <TabView className="shadow-2xl rounded-2xl overflow-hidden bg-white">
                {/* BİRİM REHBERİ */}
                <TabPanel header="Birim Rehberi" leftIcon="pi pi-map-marker mr-2">
                    <div className="p-6">
                        <DataTable value={units} stripedRows className="p-datatable-lg border rounded-lg overflow-hidden">
                            <Column header="Birim Adı" body={unitNameTemplate} sortable />
                            <Column field="gorev" header="Görev Alanı" className="text-gray-600" />
                            <Column field="konum" header="Konum / Oda" className="text-gray-600" />
                            <Column field="iletisim" header="E-Posta" className="font-medium text-blue-600" />
                        </DataTable>
                    </div>
                </TabPanel>

                {/* FORMLAR (Hata Düzeltilen Kısım) */}
                <TabPanel header="Formlar ve Yönetmelikler" leftIcon="pi pi-file-pdf mr-2">
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
                            <h3 className="text-2xl font-bold text-gray-800">İndirilebilir İçerikler</h3>
                            
                            {/* Arama Kutusu - İÇ İÇE GEÇME ÇÖZÜMÜ */}
                            <div className="relative w-full md:w-80">
                                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"></i>
                                <InputText 
                                    placeholder="Dokümanlarda Ara..." 
                                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-100 rounded-xl focus:border-istiklal-red transition-all shadow-sm" 
                                    onInput={(e) => setGlobalFilter(e.target.value)} 
                                />
                            </div>
                        </div>

                        <DataTable value={documents} globalFilter={globalFilter} responsiveLayout="scroll">
                            <Column field="baslik" header="Doküman Başlığı" sortable className="font-bold text-gray-700" />
                            <Column field="kategori" header="Kategori" body={(r) => (
                                <Tag value={r.kategori} severity={r.kategori === 'Form' ? 'info' : 'warning'} className="px-3 py-1" />
                            )} />
                            <Column field="format" header="Format" body={(r) => (
                                <b className="text-red-600 font-mono tracking-widest">{r.format}</b>
                            )} />
                            <Column header="İşlem" body={() => (
                                <Button 
                                    icon="pi pi-download" 
                                    label="İndir" 
                                    className="bg-istiklal-red text-white border-none font-bold px-6 py-2 shadow-lg hover:bg-red-700 transform active:scale-95 transition-all" 
                                />
                            )} />
                        </DataTable>
                    </div>
                </TabPanel>
            </TabView>

            {/* Yetkili Notu */}
            <div className="mt-8 text-center text-gray-400 text-sm italic">
                Güncel olmayan dokümanlar için Bilgi İşlem Daire Başkanlığı ile iletişime geçiniz.
            </div>
        </div>
    );
};

export default DocumentModule;