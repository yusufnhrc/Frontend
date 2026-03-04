import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Card } from 'primereact/card';
import { Dialog } from 'primereact/dialog';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const toast = useRef(null);
    const [requests, setRequests] = useState([]);
    const [dialogVisible, setDialogVisible] = useState(false);
    const [viewDialogVisible, setViewDialogVisible] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);

    const [assignee, setAssignee] = useState(null); 
    const [responseText, setResponseText] = useState(''); 

    const personelListesi = [
        { label: 'Ahmet Teknik (personel@istiklal.edu.tr)', value: 'personel@istiklal.edu.tr' },
        { label: 'Ayşe Destek (destek@istiklal.edu.tr)', value: 'destek@istiklal.edu.tr' }
    ];

    useEffect(() => {
        if (!user) return; 

        if (user.role === 'NORMAL') {
            navigate('/');
            return;
        }

        const dummy = [
            { id: 'IST-8821', baslik: 'Laboratuvar Malzemeleri', detay: 'Mikroskoplar arızalı.', durum: 'YENI', birim: 'Bilgi İşlem', sahibi: 'ogrenci@istiklal.edu.tr', atanan: null, cevap: null },
            { id: 'IST-4412', baslik: 'Ders Programı Hk.', detay: 'Saat çakışması var.', durum: 'INCELENIYOR', birim: 'Öğrenci İşleri', sahibi: 'ogrenci@istiklal.edu.tr', atanan: 'personel@istiklal.edu.tr', cevap: null },
            { id: 'IST-9901', baslik: 'Yemekhane Kalitesi', detay: 'Porsiyonlar az.', durum: 'SONUCLANDI', birim: 'SKS', sahibi: 'personel@istiklal.edu.tr', atanan: null, cevap: 'Düzeltildi.' }
        ];
        
        if (user.role === 'ADMIN') setRequests(dummy);
        else if (user.role === 'BIRIM_YONETICISI') setRequests(dummy.filter(r => r.birim === user.birim));
        else if (user.role === 'BIRIM_YETKILISI') setRequests(dummy.filter(r => r.atanan === user.email));
        else setRequests(dummy.filter(r => r.sahibi === user.email));
    }, [user, navigate]);

    const statusBody = (row) => (
        <Tag value={row.durum} severity={row.durum === 'SONUCLANDI' ? 'success' : row.durum === 'YENI' ? 'danger' : 'warning'} className="px-3 py-1 font-bold" />
    );

    // --- DİKEY (VERTICAL) ANİMASYONLU BUTONLAR ---
    const actionBody = (row) => {
        return (
            // flex-col ve gap-3 ile butonları alt alta dizdik
            <div className="flex flex-col items-start gap-3 py-2">
                
                {/* 1. İNCELE BUTONU */}
                <div className="relative" style={{ height: '40px', width: '40px' }}>
                    <button 
                        onClick={() => { setSelectedRequest(row); setViewDialogVisible(true); }}
                        className="absolute group flex items-center bg-gray-700 text-white rounded-xl p-2.5 shadow-md hover:bg-black transition-all duration-300 ease-out outline-none overflow-hidden z-20"
                    >
                        <i className="pi pi-eye text-lg"></i>
                        <span className="max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 group-hover:ml-2 group-hover:mr-1 transition-all duration-300 ease-out whitespace-nowrap font-bold text-sm">
                            İncele
                        </span>
                    </button>
                </div>

                {/* 2. AKSİYON BUTONU (Ata veya Cevapla) */}
                {((user?.role === 'BIRIM_YONETICISI' && row.durum === 'YENI') || 
                  (user?.role === 'BIRIM_YETKILISI' && row.durum === 'INCELENIYOR')) && (
                    <div className="relative" style={{ height: '40px', width: '40px' }}>
                        <button 
                            onClick={() => { setSelectedRequest(row); setDialogVisible(true); }}
                            className={`absolute group flex items-center ${user?.role === 'BIRIM_YONETICISI' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'} text-white rounded-xl p-2.5 shadow-md transition-all duration-300 ease-out outline-none overflow-hidden z-10`}
                        >
                            <i className={`pi ${user?.role === 'BIRIM_YONETICISI' ? 'pi-user-plus' : 'pi-reply'} text-lg`}></i>
                            <span className="max-w-0 opacity-0 group-hover:max-w-[130px] group-hover:opacity-100 group-hover:ml-2 group-hover:mr-1 transition-all duration-300 ease-out whitespace-nowrap font-bold text-sm">
                                {user?.role === 'BIRIM_YONETICISI' ? 'Personele Ata' : 'Cevapla'}
                            </span>
                        </button>
                    </div>
                )}
            </div>
        );
    };

    const handleActionSubmit = () => {
        toast.current.show({ severity: 'success', summary: 'Başarılı', detail: 'İşlem sisteme kaydedildi.', life: 3000 });
        setDialogVisible(false);
        setAssignee(null);
        setResponseText('');
    };

    const panelHeader = (
        <div className="flex justify-between items-center w-full select-none px-6 pt-3 pb-1">
            <span className="font-black text-gray-800 text-2xl tracking-tight">Görev Paneli</span>
        </div>
    );

    return (
        <div className="p-4 md:p-8 animate-fade-in-down max-w-7xl mx-auto">
            <Toast ref={toast} />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-center">
                <Card className="shadow-lg border-b-4 border-red-500 rounded-xl"> <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Yeni</h3> <p className="text-4xl font-black text-gray-800">4</p> </Card>
                <Card className="shadow-lg border-b-4 border-yellow-500 rounded-xl"> <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">İşlemde</h3> <p className="text-4xl font-black text-gray-800">12</p> </Card>
                <Card className="shadow-lg border-b-4 border-green-500 rounded-xl"> <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Biten</h3> <p className="text-4xl font-black text-gray-800">45</p> </Card>
                <Card className="shadow-lg border-b-4 border-gray-500 rounded-xl"> <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Toplam</h3> <p className="text-4xl font-black text-gray-800">61</p> </Card>
            </div>

            <Card header={panelHeader} className="shadow-2xl overflow-hidden rounded-2xl border-t-[8px] border-gray-800">
                <DataTable value={requests} paginator rows={10} className="p-datatable-lg mt-2 border-t" responsiveLayout="scroll">
                    <Column field="id" header="Takip No" className="font-bold text-gray-600 pl-6" sortable />
                    <Column field="baslik" header="Konu" className="font-medium text-gray-800" sortable />
                    <Column field="birim" header="Birim" />
                    <Column header="Durum" body={statusBody} />
                    {/* Dikey butonlar için genişlik ayarlandı */}
                    <Column header="İşlemler" body={actionBody} style={{ width: '150px' }} />
                </DataTable>
            </Card>

            {/* PENCERE: DETAY İNCELEME */}
            <Dialog header="Talep Detayları" visible={viewDialogVisible} style={{ width: '600px' }} onHide={() => setViewDialogVisible(false)} className="rounded-2xl">
                {selectedRequest && (
                    <div className="flex flex-col gap-4">
                        <div className="bg-gray-50 p-4 rounded-xl border">
                            <span className="text-xs font-bold text-gray-400 uppercase">Konu</span>
                            <p className="font-black text-lg text-gray-800">{selectedRequest.baslik}</p>
                        </div>
                        <div className="bg-white border p-4 rounded-xl">
                            <span className="text-xs font-bold text-gray-400 uppercase">Detay</span>
                            <p className="text-gray-700 italic mt-2">"{selectedRequest.detay}"</p>
                        </div>
                        {selectedRequest.cevap && (
                            <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                                <span className="text-xs font-bold text-green-600 uppercase">Resmi Yanıt</span>
                                <p className="font-bold text-gray-800 mt-1">{selectedRequest.cevap}</p>
                            </div>
                        )}
                        <Button label="Kapat" className="mt-4 w-full h-12" severity="secondary" text onClick={() => setViewDialogVisible(false)} />
                    </div>
                )}
            </Dialog>

            {/* PENCERE: ATAMA / CEVAPLAMA */}
            <Dialog header="Talep İşlemleri" visible={dialogVisible} style={{ width: '500px' }} onHide={() => setDialogVisible(false)} className="rounded-2xl">
                {selectedRequest && (
                    <div className="flex flex-col gap-6 mt-4">
                        {user?.role === 'BIRIM_YONETICISI' && (
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">Personel Ata:</label>
                                <Dropdown value={assignee} options={personelListesi} onChange={(e) => setAssignee(e.value)} placeholder="Seçiniz" className="w-full border-gray-300" />
                            </div>
                        )}
                        {user?.role === 'BIRIM_YETKILISI' && (
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">Yanıtınız:</label>
                                <InputTextarea value={responseText} onChange={(e) => setResponseText(e.target.value)} rows={5} className="w-full border" />
                            </div>
                        )}
                        <div className="flex justify-end gap-3 mt-4">
                            <Button label="İptal" severity="secondary" text onClick={() => setDialogVisible(false)} />
                            <Button label="İşlemi Tamamla" className="bg-istiklal-red text-white border-none font-bold px-6 h-12 rounded-xl" onClick={handleActionSubmit} />
                        </div>
                    </div>
                )}
            </Dialog>
        </div>
    );
};

export default Dashboard;