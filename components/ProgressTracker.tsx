import React from 'react';
import { HistoryIcon, PlayIcon, PauseIcon, StopIcon, RefreshIcon } from './icons';

interface ProgressTrackerProps {
    completedCount: number;
    totalCount: number;
    workoutDuration: number;
    timerState: 'idle' | 'running' | 'paused' | 'finished';
    isGeneratingSummary: boolean;
    isUploadingToStrava: boolean;
    onStart: () => void;
    onPause: () => void;
    onResume: () => void;
    onFinish: () => void;
    onRestart: () => void;
}

const formatDuration = (seconds: number): string => {
    if (seconds < 0) return '00:00';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    const pad = (num: number) => num.toString().padStart(2, '0');

    if (h > 0) {
        return `${pad(h)}:${pad(m)}:${pad(s)}`;
    }
    return `${pad(m)}:${pad(s)}`;
};

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ completedCount, totalCount, workoutDuration, timerState, isGeneratingSummary, isUploadingToStrava, onStart, onPause, onResume, onFinish, onRestart }) => {
    const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const isWorkoutComplete = totalCount > 0 && completedCount === totalCount;

    const renderTimerControls = () => {
        return (
            <div className="flex items-center space-x-2">
                {timerState === 'idle' && (
                    <button onClick={onStart} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-bold rounded-lg transition duration-200 bg-green-500 text-slate-900 hover:bg-green-400">
                        <PlayIcon className="w-4 h-4" />
                        <span>Iniciar Treino</span>
                    </button>
                )}
                {timerState === 'running' && (
                    <button onClick={onPause} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-bold rounded-lg transition duration-200 bg-yellow-500 text-slate-900 hover:bg-yellow-400">
                        <PauseIcon className="w-4 h-4" />
                        <span>Pausar</span>
                    </button>
                )}
                {timerState === 'paused' && (
                    <button onClick={onResume} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-bold rounded-lg transition duration-200 bg-cyan-500 text-slate-900 hover:bg-cyan-400">
                        <PlayIcon className="w-4 h-4" />
                        <span>Continuar</span>
                    </button>
                )}
                {(timerState === 'running' || timerState === 'paused') && (
                     <button onClick={onFinish} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-bold rounded-lg transition duration-200 bg-red-600 text-white hover:bg-red-500">
                        <StopIcon className="w-4 h-4" />
                        <span>Finalizar</span>
                    </button>
                )}
            </div>
        );
    };

    const getFinishedStateText = () => {
        if (isGeneratingSummary) return 'Gerando resumo do seu treino...';
        if (isUploadingToStrava) return 'Enviando para o Strava...';
        return '🎯 TREINO CONCLUÍDO!';
    };

    return (
        <div className="w-full max-w-2xl mb-6">
            <div className="flex justify-between items-center mb-2 text-slate-300">
                <span className="text-md font-semibold">
                    Progresso Diário ({completedCount}/{totalCount})
                </span>
                <span className={`font-extrabold ${isWorkoutComplete ? 'text-cyan-400' : 'text-cyan-300'}`}>
                    {progressPercentage}%
                </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2.5 mb-3">
                <div
                    className="h-2.5 rounded-full transition-all duration-500 bg-cyan-400"
                    style={{
                        width: `${progressPercentage}%`,
                    }}
                ></div>
            </div>
            <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 flex justify-between items-center">
                <div className="flex items-center space-x-2 text-sm text-slate-400 font-medium">
                    <HistoryIcon className="w-5 h-5 text-cyan-400" />
                    <span className="text-lg font-mono font-bold text-slate-200">{formatDuration(workoutDuration)}</span>
                </div>
                {renderTimerControls()}
            </div>
            {isWorkoutComplete && timerState !== 'finished' && (
                <button onClick={onFinish} className="w-full mt-3 text-center py-2 font-bold text-slate-900 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors animate-pulse">
                     🎯 FINALIZAR E SALVAR TREINO!
                </button>
            )}
            {timerState === 'finished' && (
                 <div className="flex items-center justify-center space-x-4 mt-3">
                    <p className="font-bold text-cyan-400">
                       {getFinishedStateText()}
                    </p>
                    {!isGeneratingSummary && !isUploadingToStrava && (
                        <button onClick={onRestart} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-bold rounded-lg transition duration-200 bg-slate-600 text-cyan-300 hover:bg-slate-500">
                            <RefreshIcon className="w-4 h-4" />
                            <span>Reiniciar</span>
                        </button>
                    )}
                 </div>
            )}
        </div>
    );
};

export default ProgressTracker;
