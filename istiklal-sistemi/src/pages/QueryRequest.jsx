import React, { useState } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';

const QueryRequest = () => {
    const [trackingNo, setTrackingNo] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        if (trackingNo.trim()) {
            // Buraya gerçek sorgulama mantığı gelecek (örn: API isteği)
            console.log("Sorgulanan No:", trackingNo);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-4 min-h-[70vh] animate-fade-in-down">
            <div className="w-full max-w-2xl">
                <Card className="shadow-2xl border-t-8 border-istiklal-red bg-white rounded-2xl py-6 px-4 text-center">
                    <h2 className="text-3xl font-black text-gray-800 tracking-tight mb-8 mt-2">Talep Takip Sistemi</h2>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
                        
                        {/* İNPUT ALANI */}
                        <div className="flex-1 w-full relative">
                            <i className="pi pi-ticket absolute left-4 top-1/2 -translate-y-1/2 text-istiklal-red text-lg z-10"></i>
                            <InputText 
                                value={trackingNo} 
                                onChange={(e) => setTrackingNo(e.target.value.toUpperCase())} 
                                placeholder="Takip No (IST-XXXXXX)" 
                                className="w-full p-3 pl-12 border border-gray-200 rounded-xl font-medium text-gray-700 outline-none h-[52px] focus:border-istiklal-red focus:ring-1 focus:ring-red-100 transition-all" 
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>

                        {/* --- DÜZELTİLEN BÜYÜTEÇLİ BUTON --- */}
                        <Button 
                            label="Sorgula" 
                            icon="pi pi-search" 
                            className="bg-istiklal-red text-white border-none font-bold px-8 h-[52px] rounded-xl shadow-md hover:bg-red-700 transition-all w-full md:w-auto flex items-center justify-center gap-2" 
                            onClick={handleSearch}
                        />

                    </div>
                </Card>
            </div>
        </div>
    );
};

export default QueryRequest;