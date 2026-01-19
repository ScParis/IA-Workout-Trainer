import React from 'react';
import { SparklesIcon, SearchIcon } from './icons';

interface OnboardingProps {
    onStart: () => void;
    onAnalyze: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onStart, onAnalyze }) => {
    return (
        <div className="min-h-screen font-sans flex flex-col items-center justify-center bg-slate-900 text-white p-4 text-center">
             <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
                body { font-family: 'Inter', sans-serif; }
            `}</style>
            <div className="max-w-md">
                <h1 className="text-4xl font-extrabold text-cyan-400">
                    Bem-vindo ao seu Personal Trainer IA
                </h1>
                <p className="mt-4 text-lg text-slate-300">
                    Crie um plano de hipertrofia do zero ou analise e aprimore sua rotina atual com o poder da IA.
                </p>
                <div className="mt-8 space-y-4">
                    <button
                        onClick={onStart}
                        className="w-full px-8 py-4 text-lg font-bold rounded-lg transition duration-200 flex items-center justify-center space-x-2 bg-cyan-500 text-slate-900 hover:bg-cyan-400"
                    >
                        <SparklesIcon className="w-6 h-6" />
                        <span>Criar meu Plano do Zero</span>
                    </button>
                    <button
                        onClick={onAnalyze}
                        className="w-full px-8 py-4 text-lg font-bold rounded-lg transition duration-200 flex items-center justify-center space-x-2 bg-transparent border-2 border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-slate-500"
                    >
                        <SearchIcon className="w-6 h-6" />
                        <span>Analisar meu Plano Atual</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
