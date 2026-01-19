import React, { useState } from 'react';
import { SparklesIcon } from './icons';

interface PlanAnalyzerProps {
    onPlanAnalyzed: (planText: string, goal: string) => Promise<void>;
    onCancel: () => void;
}

const PlanAnalyzer: React.FC<PlanAnalyzerProps> = ({ onPlanAnalyzed, onCancel }) => {
    const [planText, setPlanText] = useState('');
    const [goal, setGoal] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async () => {
        setError(null);
        if (!goal.trim()) {
            setError('Por favor, defina seu principal objetivo.');
            return;
        }
        if (!planText.trim()) {
            setError('Por favor, cole seu plano de treino na área de texto.');
            return;
        }
        
        setIsLoading(true);
        try {
            await onPlanAnalyzed(planText, goal);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Ocorreu um erro desconhecido ao analisar o plano.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen font-sans flex flex-col items-center justify-center bg-slate-900 text-slate-300 p-4">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
                body { font-family: 'Inter', sans-serif; }
            `}</style>
            <div className="w-full max-w-2xl flex flex-col bg-slate-800 rounded-2xl shadow-2xl border border-slate-700">
                <header className="p-4 border-b border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-cyan-300">Analisar Plano de Treino</h2>
                    <button onClick={onCancel} disabled={isLoading} className="text-sm text-slate-400 hover:text-white disabled:opacity-50">
                        Cancelar
                    </button>
                </header>

                <div className="p-4 space-y-4">
                    <p className="text-sm text-slate-400">
                        Cole seu plano de treino atual abaixo. A IA irá analisá-lo, otimizá-lo de acordo com seu objetivo e reformatá-lo para uso no aplicativo.
                    </p>
                    
                    <div>
                        <label htmlFor="workout-goal" className="block text-sm font-medium text-slate-300 mb-1">
                            Qual é o seu principal objetivo com este treino?
                        </label>
                        <input
                            id="workout-goal"
                            type="text"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            placeholder="Ex: Emagrecimento, ganhar força, condicionamento..."
                            className="w-full p-2 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none disabled:opacity-50"
                            disabled={isLoading}
                        />
                    </div>

                    <textarea
                        value={planText}
                        onChange={(e) => setPlanText(e.target.value)}
                        placeholder="Ex:&#10;Segunda - Peito/Tríceps&#10;- Supino reto 3x10&#10;- Crucifixo inclinado 4x12&#10;..."
                        className="w-full h-56 p-3 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none resize-none disabled:opacity-50"
                        disabled={isLoading}
                    />
                    {error && <div className="p-3 rounded-lg bg-red-500/20 text-red-300 text-sm">{error}</div>}
                </div>

                <footer className="p-4 border-t border-slate-700">
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading || !planText.trim() || !goal.trim()}
                        className="w-full px-6 py-3 text-base font-bold rounded-lg transition duration-200 flex items-center justify-center space-x-2 bg-cyan-500 text-slate-900 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-wait"
                    >
                        {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-900"></div>
                                <span>Analisando...</span>
                            </>
                        ) : (
                            <>
                                <SparklesIcon className="w-5 h-5" />
                                <span>Analisar e Otimizar Plano</span>
                            </>
                        )}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default PlanAnalyzer;