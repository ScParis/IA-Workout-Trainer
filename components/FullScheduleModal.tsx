import React from 'react';
import { WorkoutDay } from '../types';
import { CloseIcon, RefreshIcon, DownloadIcon } from './icons';

interface FullScheduleModalProps {
    schedule: WorkoutDay[];
    currentSelectedIndex: number;
    todayIndex: number;
    onClose: () => void;
    onSelectDay: (index: number) => void;
    onGenerateNewPlan: () => void;
    onExportPlan: () => void;
}

const FullScheduleModal: React.FC<FullScheduleModalProps> = ({ schedule, currentSelectedIndex, todayIndex, onClose, onSelectDay, onGenerateNewPlan, onExportPlan }) => {
    
    const handleGenerateClick = () => {
        if (window.confirm('Tem certeza de que deseja gerar um novo plano de treino? Seu plano atual será substituído.')) {
            onGenerateNewPlan();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl w-full max-w-lg mt-8 shadow-2xl border border-slate-700 transform transition-all duration-300 flex flex-col">
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Cronograma Semanal</h2>
                    <button
                        onClick={onClose}
                        className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700"
                        aria-label="Fechar cronograma"
                    >
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
                    {schedule.map((day, index) => (
                        <div
                            key={index}
                            className={`p-4 rounded-xl shadow-lg transition duration-300 cursor-pointer border-2 ${index === currentSelectedIndex ? 'bg-slate-800 border-cyan-500' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'}`}
                            onClick={() => onSelectDay(index)}
                        >
                            <h3 className="text-lg font-bold text-cyan-400">
                                {day.title}
                                {index === todayIndex && <span className="text-xs ml-2 text-slate-400">(Hoje)</span>}
                            </h3>
                            <p className="text-sm mb-2 text-slate-400">{day.focus}</p>
                        </div>
                    ))}
                </div>
                <footer className="p-4 border-t border-slate-700 flex flex-col space-y-3">
                     <button
                        onClick={onExportPlan}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-bold rounded-lg transition duration-200 text-slate-900 bg-cyan-500 hover:bg-cyan-400"
                        aria-label="Baixar plano de treino em TXT"
                    >
                        <DownloadIcon className="w-4 h-4" />
                        <span>Baixar Plano Completo (TXT)</span>
                    </button>

                    <button
                        onClick={handleGenerateClick}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-bold rounded-lg transition duration-200 text-yellow-300 border border-yellow-500 hover:bg-yellow-500/10"
                        aria-label="Gerar um novo plano de treino"
                    >
                        <RefreshIcon className="w-4 h-4" />
                        <span>Gerar Novo Plano</span>
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default FullScheduleModal;