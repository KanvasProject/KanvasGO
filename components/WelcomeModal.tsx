
import React from 'react';

interface WelcomeModalProps {
    onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal" onClick={onClose}>
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 modal-content" onClick={e => e.stopPropagation()}>
                <div className="text-center mb-8">
                    <div className="inline-block p-3 bg-gray-900 rounded-xl mb-4">
                        <svg width="32" height="32" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22 18V46" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M42 18L30 32L42 46" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Selamat Datang di KanvasGo</h2>
                    <p className="text-gray-600 mt-1">Generator Konsep Visual AI Anda</p>
                    <p className="text-sm text-gray-500 mt-2 italic">Sebuah karya dari Rohmat Hadi Wijaya</p>
                </div>
                
                <div className="space-y-6 text-gray-700">
                    <div>
                        <h3 className="font-semibold text-lg mb-3 text-gray-800 text-center">Fitur Unggulan</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <li className="flex flex-col items-center"><svg className="w-8 h-8 mb-2 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14a2 2 0 100-4 2 2 0 000 4z"/></svg><strong className="text-gray-800 font-medium">Fidelitas Tinggi</strong><span className="text-sm">Hasil berkualitas terbaik yang mirip dengan referensi Anda.</span></li>
                            <li className="flex flex-col items-center"><svg className="w-8 h-8 mb-2 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg><strong className="text-gray-800 font-medium">Konsep AI Cerdas</strong><span className="text-sm">AI menuliskan prompt deskriptif dari gambar konsep Anda.</span></li>
                            <li className="flex flex-col items-center"><svg className="w-8 h-8 mb-2 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"></path></svg><strong className="text-gray-800 font-medium">Kustomisasi Mudah</strong><span className="text-sm">Ubah pose dan terapkan gaya visual dengan satu klik.</span></li>
                        </ul>
                    </div>
                </div>

                <button onClick={onClose} className="w-full mt-10 btn-primary font-bold py-3 px-4 rounded-lg flex items-center justify-center text-base">
                    Mulai Berkarya
                </button>
            </div>
        </div>
    );
};