import React from 'react';
import { DailyProgress, WorkoutDay, WorkoutProgress } from '../types';
import { CloseIcon } from './icons';

interface HistoryModalProps {
    history: DailyProgress;
    plan: WorkoutDay[];
    todayDate: string;
    onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ history, plan, todayDate, onClose }) => {
    const pastEntries = (Object.entries(history) as [string, DailyProgress[string]][])
        .filter(([date, data]) => date !== todayDate && data.timerState === 'finished' && Object.keys(data.progress).length > 0)
        .sort(([dateA], [dateB]) => new Date(dateB).getTime() - new Date(dateA).getTime());

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl w-full max-w-lg mt-8 shadow-2xl border border-slate-700 transform transition-all duration-300">
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Histórico de Treinos</h2>
                    <button
                        onClick={onClose}
                        className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700"
                        aria-label="Fechar histórico"
                    >
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
                    {pastEntries.length === 0 ? (
                        <p className="text-center text-slate-400 p-6">Nenhum treino salvo no histórico ainda.</p>
                    ) : (
                        pastEntries.map(([date, data]) => {
                            const workout = plan[data.workoutDayIndex];
                            if (!workout) return null;

                            // Adiciona T00:00:00 para evitar problemas de fuso horário ao formatar
                            const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('pt-BR', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                            });

                            return (
                                <div key={date} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                                    <p className="text-xs text-slate-400 font-semibold capitalize">{formattedDate}</p>
                                    <h3 className="text-lg font-bold text-cyan-400 mt-1">{workout.title}</h3>
                                    
                                    {data.summary && (
                                        <blockquote className="mt-3 pl-3 border-l-4 border-slate-600">
                                            <p className="text-sm italic text-slate-300 whitespace-pre-line">{data.summary}</p>
                                        </blockquote>
                                    )}

                                    <div className="mt-4 space-y-3">
                                        {workout.exercises.map(exercise => {
                                            const exerciseProgress = data.progress[exercise.slug];
                                            if (!exerciseProgress || exerciseProgress.sets.length === 0) return null;

                                            return (
                                                <div key={exercise.slug}>
                                                    <p className="text-sm font-semibold text-slate-200">{exercise.name.split(' (')[0]}</p>
                                                    <ul className="text-xs text-slate-400 mt-1 space-y-0.5">
                                                        {exerciseProgress.sets.map((set, i) => (
                                                            <li key={i} className='pl-2'>
                                                                <span className='font-mono'>Série {i+1}: </span> 
                                                                <span className='font-bold text-slate-300'>{set.weight || '0'} kg</span> x <span className='font-bold text-slate-300'>{set.reps || '0'} reps</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default HistoryModal;