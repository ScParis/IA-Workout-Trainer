
import React, { useState } from 'react';
import { CloseIcon, SparklesIcon } from './icons';

interface AddExerciseModalProps {
    onClose: () => void;
    onGenerate: (muscleFocus: string) => void;
    isLoading: boolean;
}

const AddExerciseModal: React.FC<AddExerciseModalProps> = ({ onClose, onGenerate, isLoading }) => {
    const [muscleFocus, setMuscleFocus] = useState('');
    const [error, setError] = useState('');

    const handleGenerate = () => {
        setError('');
        if (!muscleFocus.trim()) {
            setError('Por favor, especifique um grupo muscular.');
            return;
        }
        onGenerate(muscleFocus);
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl w-full max-w-lg mt-8 shadow-2xl border border-slate-700 transform transition-all duration-300 flex flex-col">
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Adicionar Exercício com IA</h2>
                    <button onClick={onClose} disabled={isLoading} className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700 disabled:opacity-50" aria-label="Fechar">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-4 space-y-4">
                    <div>
                        <label htmlFor="muscle-focus" className="block text-sm font-medium text-slate-300 mb-1">Qual grupo muscular você quer focar?</label>
                        <input
                            id="muscle-focus"
                            type="text"
                            value={muscleFocus}
                            onChange={(e) => setMuscleFocus(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleGenerate()}
                            placeholder="Ex: Peito superior, posterior de ombro..."
                            className="w-full p-2 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                            disabled={isLoading}
                        />
                         <p className="text-xs text-slate-500 mt-1">A IA irá sugerir um exercício coerente com seu treino atual.</p>
                    </div>
                    {error && <p className="text-sm text-red-400 bg-red-500/10 p-2 rounded-md">{error}</p>}
                </div>
                <footer className="p-4 border-t border-slate-700 flex justify-end">
                     <button 
                        onClick={handleGenerate} 
                        disabled={isLoading || !muscleFocus.trim()}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-bold rounded-lg transition duration-200 bg-cyan-500 text-slate-900 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-wait"
                    >
                        {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-slate-900"></div>
                                <span>Gerando...</span>
                            </>
                        ) : (
                            <>
                                <SparklesIcon className="w-4 h-4" />
                                <span>Gerar Exercício</span>
                            </>
                        )}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default AddExerciseModal;
