import React, { useState, useRef } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { FloatLabel } from 'primereact/floatlabel';
import { FileUpload } from 'primereact/fileupload';
import { useAuth } from '../context/AuthContext';

const CreateRequest = () => {
    const { user } = useAuth();
    const toast = useRef(null);
    const [formData, setFormData] = useState({ baslik: '', tur: null, detay: '', iletisim: user?.email || '' });

    // Dokümandaki resmi 5 kategori
    const talepTurleri = [
        { label: 'Bilgi', value: 'Bilgi' },
        { label: 'İstek', value: 'İstek' },
        { label: 'Memnuniyet', value: 'Memnuniyet' },
        { label: 'Öneri', value: 'Öneri' },
        { label: 'Şikâyet', value: 'Şikâyet' }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        // Zorunlu alan kontrolü
        if (!formData.baslik || !formData.tur || !formData.detay) {
            toast.current.show({ severity: 'error', summary: 'Hata', detail: 'Lütfen tüm zorunlu alanları doldurunuz.' });
            return;
        }
        // Başarılı gönderim mesajı ve takip numarası simülasyonu
        toast.current.show({ 
            severity: 'success', 
            summary: 'Başarılı', 
            detail: `Talebiniz alındı. Takip No: IST-${Math.floor(Math.random() * 900000 + 100000)}` 
        });
    };

    return (
        <div className="flex justify-center p-4 animate-fade-in-down">
            <Toast ref={toast} />
            <Card title="Yeni Talep Oluştur" subTitle="Görüş ve önerilerinizi kurumsal standartlarda iletin" 
                  className="w-full max-w-2xl shadow-2xl border-t-[8px] border-istiklal-red rounded-2xl p-2 md:p-6">
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-8 mt-6">
                    {/* Talep Kategorisi */}
                    <FloatLabel>
                        <Dropdown id="tur" value={formData.tur} options={talepTurleri} 
                                  onChange={(e) => setFormData({...formData, tur: e.value})} 
                                  className="w-full border border-gray-200 rounded-lg h-12 flex items-center px-2" />
                        <label htmlFor="tur">Talep Türü Seçiniz *</label>
                    </FloatLabel>

                    {/* Konu Başlığı */}
                    <FloatLabel>
                        <InputText id="baslik" value={formData.baslik} 
                                   onChange={(e) => setFormData({...formData, baslik: e.target.value})} 
                                   className="w-full p-3 border border-gray-200 rounded-lg text-base" />
                        <label htmlFor="baslik">Kısa Başlık (Konu) *</label>
                    </FloatLabel>

                    {/* Detaylı Açıklama */}
                    <FloatLabel>
                        <InputTextarea id="detay" value={formData.detay} 
                                       onChange={(e) => setFormData({...formData, detay: e.target.value})} 
                                       rows={5} className="w-full p-3 border border-gray-200 rounded-lg text-base" />
                        <label htmlFor="detay">Talebinizin Detayı *</label>
                    </FloatLabel>

                    {/* Dosya Yükleme */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-500">Varsa Ek Dosya (PDF, Görsel)</label>
                        <FileUpload mode="basic" name="demo[]" chooseLabel="Dosya Seç" className="w-full" />
                    </div>

                    {/* --- DÜZELTİLEN BUTON BÖLÜMÜ --- */}
                    {/* flex, items-center, justify-center ve gap-3 ile ikon taşması sorunu çözüldü */}
                    <Button 
                        type="submit"
                        className="w-full bg-istiklal-red text-white border-none font-black h-14 text-lg shadow-xl hover:bg-red-700 transition-all active:scale-95 rounded-xl flex items-center justify-center gap-3 m-0"
                    >
                        <i className="pi pi-send text-2xl"></i> {/* İkon boyutu text-2xl ile dengelendi */}
                        <span>Talebi Kaydet ve Gönder</span>
                    </Button>
                    {/* ------------------------------ */}
                </form>
            </Card>
        </div>
    );
};

export default CreateRequest;