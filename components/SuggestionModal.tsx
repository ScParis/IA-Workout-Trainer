
import React from 'react';
import { Exercise, ExerciseAlternative } from '../types';
import { CloseIcon, RefreshIcon } from './icons';
import { formatRestTime } from '../constants';

interface SuggestionModalProps {
    exercise: Exercise | null;
    alternatives: ExerciseAlternative[];
    isGenerating: boolean;
    onClose: () => void;
    onReplace: (newExercise: ExerciseAlternative) => void;
    onRegenerate: () => void;
}

const SuggestionModal: React.FC<SuggestionModalProps> = ({ exercise, alternatives, isGenerating, onClose, onReplace, onRegenerate }) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl w-full max-w-lg mt-8 shadow-2xl border border-cyan-500/50 transform transition-all duration-300 flex flex-col">
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Alternativas para {exercise?.name.split(' (')[0]}</h2>
                    <button onClick={onClose} className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700" aria-label="Fechar sugestões">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-4 max-h-[60vh] overflow-y-auto">
                    {isGenerating && alternatives.length === 0 && (
                        <div className="flex flex-col items-center justify-center p-10">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-400"></div>
                            <p className="mt-3 font-medium text-cyan-300">Buscando alternativas...</p>
                        </div>
                    )}
                    {!isGenerating && alternatives.length === 0 && (
                        <p className="p-4 rounded-lg bg-red-500/20 text-red-300 text-center">
                            Não foi possível carregar as sugestões. Tente regerar.
                        </p>
                    )}
                    <div className="space-y-3">
                        {alternatives.map((alt, index) => (
                            <div key={index} className="p-3 rounded-lg bg-slate-800 border border-slate-700">
                                <div className="flex justify-between items-start">
                                    <p className="font-bold text-slate-100">{alt.name}</p>
                                    <span className="text-xs font-semibold text-cyan-300 ml-2 flex-shrink-0">{formatRestTime(alt.restTime)}</span>
                                </div>
                                <p className="text-sm text-slate-400 mt-1">{alt.method}</p>
                                <div className="flex justify-end mt-2">
                                    <button
                                        onClick={() => onReplace(alt)}
                                        className="px-3 py-1 text-xs font-bold rounded-md bg-cyan-500 text-slate-900 hover:bg-cyan-400 transition-colors"
                                    >
                                        Substituir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <footer className="p-4 border-t border-slate-700">
                    <button
                        onClick={onRegenerate}
                        disabled={isGenerating}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-bold rounded-lg transition duration-200 text-cyan-300 border border-cyan-500 hover:bg-cyan-500/10 disabled:opacity-50 disabled:cursor-wait"
                    >
                        <RefreshIcon className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                        <span>Regerar Sugestões</span>
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default SuggestionModal;