
import React from 'react';
import { WorkoutDay } from '../types';
import { CalendarIcon, LightbulbIcon, HistoryIcon, CogIcon } from './icons';

interface HeaderProps {
    currentWorkout: WorkoutDay;
    onShowSchedule: () => void;
    onShowTips: () => void;
    onShowHistory: () => void;
    onShowSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentWorkout, onShowSchedule, onShowTips, onShowHistory, onShowSettings }) => {
    return (
        <header className="w-full max-w-2xl mb-6">
            <div className="text-center mb-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-cyan-400">
                    Plano Hipertrofia
                </h1>
                <p className="text-sm text-slate-400">Foco em 60 Minutos</p>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl shadow-lg bg-slate-800 border border-slate-700">
                <div className='text-left'>
                    <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">{currentWorkout.title}</h2>
                    <p className="text-sm text-slate-300">{currentWorkout.focus}</p>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={onShowSettings}
                        className="p-3 rounded-full transition duration-200 shadow-md flex items-center justify-center bg-slate-700 text-cyan-300 hover:bg-slate-600"
                        aria-label="Ver configurações"
                    >
                        <CogIcon className="w-6 h-6" />
                    </button>
                    <button
                        onClick={onShowHistory}
                        className="p-3 rounded-full transition duration-200 shadow-md flex items-center justify-center bg-slate-700 text-cyan-300 hover:bg-slate-600"
                        aria-label="Ver histórico de treinos"
                    >
                        <HistoryIcon className="w-6 h-6" />
                    </button>
                    <button
                        onClick={onShowTips}
                        className="p-3 rounded-full transition duration-200 shadow-md flex items-center justify-center bg-slate-700 text-cyan-300 hover:bg-slate-600"
                        aria-label="Ver dicas de treino"
                    >
                        <LightbulbIcon className="w-6 h-6" />
                    </button>
                    <button
                        onClick={onShowSchedule}
                        className="p-3 rounded-full transition duration-200 shadow-md flex items-center justify-center bg-cyan-400 text-slate-900 hover:bg-cyan-300"
                        aria-label="Ver cronograma completo"
                    >
                        <CalendarIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;