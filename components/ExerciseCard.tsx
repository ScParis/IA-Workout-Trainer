import React, { useState, useEffect, useMemo } from 'react';
import { Exercise, SetProgress } from '../types';
import { formatRestTime, parseSetsAndReps } from '../constants';
import { CheckIcon, HistoryIcon, SearchIcon, TrashIcon } from './icons';

interface ExerciseCardProps {
    exercise: Exercise;
    progress?: { sets: SetProgress[] };
    isGeneratingSuggestion: boolean;
    onUpdateProgress: (slug: string, sets: SetProgress[]) => void;
    onDelete: (slug: string) => void;
    onGenerateSuggestion: (exercise: Exercise) => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, progress, isGeneratingSuggestion, onUpdateProgress, onDelete, onGenerateSuggestion }) => {
    const { sets: numSets, reps: repsGoal } = useMemo(() => parseSetsAndReps(exercise.name), [exercise.name]);
    
    const createInitialSets = () => Array.from({ length: numSets }, () => ({ weight: '', reps: '' }));

    const [setsData, setSetsData] = useState<SetProgress[]>(progress?.sets || createInitialSets());
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        // Garante que o estado interno seja atualizado se o progresso externo mudar
        // (por exemplo, ao mudar de dia de treino)
        setSetsData(progress?.sets || createInitialSets());
    }, [progress, exercise.slug]);
    
    const isCompleted = !!progress;

    const handleInputChange = (setIndex: number, field: 'weight' | 'reps', value: string) => {
        const newSetsData = [...setsData];
        newSetsData[setIndex] = { ...newSetsData[setIndex], [field]: value };
        setSetsData(newSetsData);
    };

    const handleSaveProgress = () => {
        onUpdateProgress(exercise.slug, setsData);
    };

    const handleDelete = () => {
        onDelete(exercise.slug);
    }
    
    // Lógica de busca refinada
    const exerciseBaseName = exercise.name.split(' (')[0].trim();
    const searchQuery = `"${exerciseBaseName}" execução correta gif`;
    const searchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(searchQuery)}&tbs=itp:animated`;

    return (
        <div className={`p-4 rounded-xl shadow-lg transition-all duration-300 flex flex-col space-y-3 border-2 ${isCompleted ? 'bg-slate-800 border-cyan-500' : 'bg-slate-800/50 border-slate-700'}`}>
            <div className="flex items-start space-x-4">
                <div className="flex-1">
                    <div className="flex justify-between items-start w-full">
                        <button onClick={() => setIsExpanded(!isExpanded)} className="text-left flex-1">
                            <p className={`font-semibold text-lg leading-tight text-slate-200 ${isCompleted ? 'opacity-70' : ''}`}>
                                {exercise.name}
                            </p>
                        </button>
                         <div className="flex items-center flex-shrink-0 ml-2">
                             <span className="text-sm font-bold mt-0.5 text-cyan-300">
                                {formatRestTime(exercise.restTime)}
                            </span>
                             <button onClick={handleDelete} className="p-1 rounded-full text-slate-500 hover:text-red-400 hover:bg-slate-700 ml-1">
                                <TrashIcon className="w-4 h-4" />
                            </button>
                         </div>
                    </div>
                     {isExpanded && (
                         <div className="text-sm mt-2 text-slate-400">
                            <ul className="space-y-1.5">
                                {exercise.method.split('\n').map((line, index) => {
                                    const cleanLine = line.replace(/^[-*]\s+/, '').trim(); 
                                    if (!cleanLine) return null;
                                    return (
                                        <li key={index} className="flex items-start">
                                            <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400"></span>
                                            <span className="flex-1 leading-relaxed">{cleanLine}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                {Array.from({ length: numSets }).map((_, setIndex) => (
                     <div key={setIndex} className="flex items-center justify-between space-x-2">
                        <span className="font-bold text-sm text-slate-400 w-12">Série {setIndex + 1}</span>
                        <div className="flex-1">
                            <label htmlFor={`weight-${exercise.slug}-${setIndex}`} className="sr-only">Peso para a série {setIndex + 1}</label>
                            <input
                                id={`weight-${exercise.slug}-${setIndex}`}
                                type="number"
                                placeholder="kg"
                                value={setsData[setIndex]?.weight || ''}
                                onChange={(e) => handleInputChange(setIndex, 'weight', e.target.value)}
                                className="w-full p-2 text-center bg-slate-700/80 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                            />
                        </div>
                        <span className="font-bold text-slate-500">x</span>
                        <div className="flex-1">
                             <label htmlFor={`reps-${exercise.slug}-${setIndex}`} className="sr-only">Repetições para a série {setIndex + 1}</label>
                            <input
                                id={`reps-${exercise.slug}-${setIndex}`}
                                type="number"
                                placeholder={repsGoal}
                                value={setsData[setIndex]?.reps || ''}
                                onChange={(e) => handleInputChange(setIndex, 'reps', e.target.value)}
                                className="w-full p-2 text-center bg-slate-700/80 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                            />
                        </div>
                    </div>
                ))}
            </div>


            <div className="flex justify-between items-center pt-3 border-t border-slate-700/50">
                <button
                    onClick={handleSaveProgress}
                    className={`px-4 py-1.5 text-sm font-bold rounded-lg transition duration-200 flex items-center space-x-2 ${isCompleted ? 'bg-green-500 text-slate-900 hover:bg-green-400' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                >
                    <CheckIcon className="w-4 h-4" />
                    <span>{isCompleted ? 'Atualizar' : 'Salvar & Descansar'}</span>
                </button>
                <div className="flex items-center space-x-3">
                    <a
                        href={searchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1.5 text-xs font-bold rounded-lg transition duration-200 flex items-center space-x-1.5 text-cyan-300 border border-cyan-500 hover:bg-cyan-500/10"
                        title={`Buscar GIF de demonstração para "${exerciseBaseName}"`}
                    >
                        <SearchIcon className="w-4 h-4" />
                        <span>GIF</span>
                    </a>
                    <button
                        onClick={() => onGenerateSuggestion(exercise)}
                        className="px-4 py-1.5 text-xs font-bold rounded-lg transition duration-200 flex items-center space-x-1.5 bg-cyan-500 text-slate-900 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isGeneratingSuggestion}
                    >
                        <span>Alternativas ✨</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ExerciseCard);