
import React, { useMemo } from 'react';
import { CloseIcon } from './icons';

interface TipsModalProps {
    tips: string;
    isLoading: boolean;
    onClose: () => void;
}

const TipsModal: React.FC<TipsModalProps> = ({ tips, isLoading, onClose }) => {
    const formattedTips = useMemo(() => {
        if (!tips) return [];
        return tips.split('\n').map((line, index) => {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('## ')) {
                return <h3 key={index} className="text-xl font-bold mt-4 mb-1 text-cyan-300">{trimmedLine.substring(3)}</h3>;
            }
            if (trimmedLine) {
                return <p key={index} className="text-slate-300 my-2">{trimmedLine}</p>;
            }
            return null;
        });
    }, [tips]);

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl w-full max-w-lg mt-8 shadow-2xl border border-slate-700 transform transition-all duration-300">
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Dicas Essenciais de Treino</h2>
                    <button
                        onClick={onClose}
                        className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700"
                        aria-label="Fechar dicas"
                    >
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-4 max-h-[70vh] overflow-y-auto">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center p-10">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                            <p className="mt-3 font-medium text-cyan-300">Carregando dicas...</p>
                        </div>
                    )}
                    {!isLoading && tips && <div className="prose prose-invert max-w-none">{formattedTips}</div>}
                    {!isLoading && !tips && <p className="p-4 rounded-lg bg-red-500/20 text-red-300">Erro ao carregar as dicas.</p>}
                </div>
            </div>
        </div>
    );
};

export default TipsModal;