import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Exercise, WorkoutProgress, DailyProgress, WorkoutDay, ExerciseAlternative, SetProgress, StravaConnection } from './types';
import { DEFAULT_WORKOUT_SCHEDULE, getTodayDate, getWorkoutIndexForToday, formatRestTime } from './constants';
import { getExerciseAlternatives, getGeneralTips, generateWorkoutSummary, generateNewExercise, analyzeAndImproveWorkoutPlan } from './services/geminiService';
import { uploadWorkoutToStrava } from './services/stravaService';
import Header from './components/Header';
import ProgressTracker from './components/ProgressTracker';
import ExerciseCard from './components/ExerciseCard';
import FullScheduleModal from './components/FullScheduleModal';
import SuggestionModal from './components/SuggestionModal';
import Onboarding from './components/Onboarding';
import WorkoutGenerator from './components/WorkoutGenerator';
import TipsModal from './components/TipsModal';
import HistoryModal from './components/HistoryModal';
import RestTimerOverlay from './components/RestTimerOverlay';
import ChatModal from './components/ChatModal';
import AddExerciseModal from './components/AddExerciseModal';
import { ChatIcon, SparklesIcon } from './components/icons';
import PlanAnalyzer from './components/PlanAnalyzer';
import SettingsModal from './components/SettingsModal';

type AppState = 'loading' | 'onboarding' | 'generating' | 'analyzing' | 'tracking';
type WorkoutTimerState = 'idle' | 'running' | 'paused' | 'finished';

const App: React.FC = () => {
    const todayDate = useMemo(getTodayDate, []);
    const todayWorkoutIndex = useMemo(getWorkoutIndexForToday, []);

    const [appState, setAppState] = useState<AppState>('loading');
    const [activePlan, setActivePlan] = useState<WorkoutDay[]>(DEFAULT_WORKOUT_SCHEDULE);
    const [allProgress, setAllProgress] = useState<DailyProgress>({});
    const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState(todayWorkoutIndex);
    
    // Modals State
    const [isScheduleModalOpen, setScheduleModalOpen] = useState(false);
    const [isSuggestionModalOpen, setSuggestionModalOpen] = useState(false);
    const [isTipsModalOpen, setTipsModalOpen] = useState(false);
    const [isHistoryModalOpen, setHistoryModalOpen] = useState(false);
    const [isChatModalOpen, setIsChatModalOpen] = useState(false);
    const [isAddExerciseModalOpen, setIsAddExerciseModalOpen] = useState(false);
    const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);


    // Suggestions State
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
    const [suggestionResult, setSuggestionResult] = useState<ExerciseAlternative[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
    const [isAddingExercise, setIsAddingExercise] = useState(false);
    const [isUploadingToStrava, setIsUploadingToStrava] = useState(false);
    
    // Tips State
    const [tipsContent, setTipsContent] = useState('');
    const [isFetchingTips, setIsFetchingTips] = useState(false);

    // Timers State
    const [workoutTimerState, setWorkoutTimerState] = useState<WorkoutTimerState>('idle');
    const [workoutStartTime, setWorkoutStartTime] = useState<number>(0);
    const [accumulatedDuration, setAccumulatedDuration] = useState(0);
    const [displayDuration, setDisplayDuration] = useState(0);
    const [activeRestTimer, setActiveRestTimer] = useState<{ slug: string; duration: number; key: number } | null>(null);

    // Integrations & Developer State
    const [apiKey, setApiKey] = useState<string | null>(null);
    const [webhookUrl, setWebhookUrl] = useState('');
    const [webhookToken, setWebhookToken] = useState('');
    const [stravaConnection, setStravaConnection] = useState<StravaConnection | null>(null);


    useEffect(() => {
        try {
            const savedPlan = localStorage.getItem('workoutAppActivePlan');
            const savedProgress = localStorage.getItem('workoutAppProgress');
            
            if (savedPlan) {
                setActivePlan(JSON.parse(savedPlan));
                setAppState('tracking');
            } else {
                setAppState('onboarding');
            }

            const parsedProgress = savedProgress ? JSON.parse(savedProgress) : {};
            setAllProgress(parsedProgress);

            const todayProgress = parsedProgress[todayDate];
            if (todayProgress) {
                setSelectedWorkoutIndex(todayProgress.workoutDayIndex);
                if (todayProgress.startTime && todayProgress.timerState !== 'finished') {
                    setWorkoutTimerState(todayProgress.timerState || 'paused');
                    setAccumulatedDuration(todayProgress.accumulatedDuration || 0);
                    setWorkoutStartTime(todayProgress.startTime || 0);
                    setDisplayDuration(todayProgress.accumulatedDuration || 0);
                }
                 if (todayProgress.timerState === 'finished') {
                    setWorkoutTimerState('finished');
                    setDisplayDuration(todayProgress.accumulatedDuration || 0);
                }
            }

        } catch (error) {
            console.error("Failed to load data from localStorage:", error);
            setAppState('onboarding');
        }
    }, [todayDate]);

    useEffect(() => {
        try {
            const savedApiKey = localStorage.getItem('workoutAppApiKey');
            const savedWebhookUrl = localStorage.getItem('workoutAppWebhookUrl');
            const savedWebhookToken = localStorage.getItem('workoutAppWebhookToken');
            const savedStrava = localStorage.getItem('workoutAppStrava');

            if (savedApiKey) setApiKey(savedApiKey);
            if (savedWebhookUrl) setWebhookUrl(savedWebhookUrl);
            if (savedWebhookToken) setWebhookToken(savedWebhookToken);
            if (savedStrava) setStravaConnection(JSON.parse(savedStrava));

        } catch (error) {
            console.error("Failed to load settings from localStorage:", error);
        }
    }, []);
    
    const currentWorkout = activePlan[selectedWorkoutIndex];
    const currentProgress: WorkoutProgress = allProgress[todayDate]?.progress || {};
    const completedCount = Object.keys(currentProgress).length;
    const totalCount = currentWorkout?.exercises.length ?? 0;

    useEffect(() => {
        let interval: number | undefined;
        if (workoutTimerState === 'running') {
            interval = window.setInterval(() => {
                const elapsed = Math.floor((Date.now() - workoutStartTime) / 1000);
                setDisplayDuration(accumulatedDuration + elapsed);
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [workoutTimerState, workoutStartTime, accumulatedDuration]);

    const saveProgress = useCallback((newState: Partial<DailyProgress[string]>) => {
        setAllProgress(prev => {
            const updatedProgress = {
                ...prev,
                [todayDate]: {
                    ...prev[todayDate],
                    workoutDayIndex: selectedWorkoutIndex,
                    progress: currentProgress,
                    ...newState
                }
            };
            localStorage.setItem('workoutAppProgress', JSON.stringify(updatedProgress));
            return updatedProgress;
        });
    }, [todayDate, selectedWorkoutIndex, currentProgress]);

    const handleStartWorkout = () => {
        const startTime = Date.now();
        setWorkoutStartTime(startTime);
        setAccumulatedDuration(0);
        setDisplayDuration(0);
        setWorkoutTimerState('running');
        saveProgress({ startTime, accumulatedDuration: 0, timerState: 'running' });
    };

    const handlePauseWorkout = () => {
        const elapsed = Math.floor((Date.now() - workoutStartTime) / 1000);
        const newAccumulated = accumulatedDuration + elapsed;
        setAccumulatedDuration(newAccumulated);
        setWorkoutTimerState('paused');
        saveProgress({ accumulatedDuration: newAccumulated, timerState: 'paused' });
    };

    const handleResumeWorkout = () => {
        const newStartTime = Date.now();
        setWorkoutStartTime(newStartTime);
        setWorkoutTimerState('running');
        saveProgress({ startTime: newStartTime, timerState: 'running' });
    };
    
    const handleFinishWorkout = async () => {
        if (workoutTimerState === 'finished') return;

        const isWorkoutIncomplete = completedCount < totalCount;
        if (isWorkoutIncomplete) {
            if (!window.confirm("Você ainda não completou todos os exercícios. Tem certeza que deseja finalizar e salvar o treino?")) {
                return; 
            }
        }

        let finalDuration = accumulatedDuration;
        if (workoutTimerState === 'running') {
            const elapsed = Math.floor((Date.now() - workoutStartTime) / 1000);
            finalDuration += elapsed;
        }
        
        setAccumulatedDuration(finalDuration);
        setDisplayDuration(finalDuration);
        setWorkoutTimerState('finished');
        setIsGeneratingSummary(true);

        let summary = "Treino concluído com sucesso!";
        try {
            summary = await generateWorkoutSummary(currentWorkout, currentProgress, finalDuration);
            saveProgress({ accumulatedDuration: finalDuration, timerState: 'finished', summary });
        } catch (error) {
            console.error("Failed to generate workout summary:", error);
            saveProgress({ accumulatedDuration: finalDuration, timerState: 'finished', summary });
        } finally {
            setIsGeneratingSummary(false);
        }

        // Webhook logic
        if (webhookUrl) {
            const eventId = crypto.randomUUID();
            const payload = { id: eventId, payload: { workoutId: todayDate }};
            const headers: HeadersInit = { 'Content-Type': 'application/json' };
            if (webhookToken) headers['Authorization'] = webhookToken;
            
            fetch(webhookUrl, { method: 'POST', headers, body: JSON.stringify(payload) })
                .then(res => console.log(`Webhook sent, status: ${res.status}`))
                .catch(err => console.error("Error sending webhook:", err));
        }

        // Strava Upload Logic
        if (stravaConnection) {
            setIsUploadingToStrava(true);
            try {
                await uploadWorkoutToStrava(currentWorkout, summary, finalDuration, stravaConnection);
            } catch (error) {
                console.error("Strava upload failed:", error);
            } finally {
                setIsUploadingToStrava(false);
            }
        }
    };

    const handleRestartWorkout = () => {
        setWorkoutTimerState('idle');
        setAccumulatedDuration(0);
        setDisplayDuration(0);
        setWorkoutStartTime(0);
        saveProgress({ 
            startTime: undefined, 
            accumulatedDuration: 0, 
            timerState: 'idle',
            summary: undefined,
        });
    };

    const handlePlanGenerated = (plan: WorkoutDay[]) => {
        setActivePlan(plan);
        localStorage.setItem('workoutAppActivePlan', JSON.stringify(plan));
        const newProgress = { ...allProgress };
        delete newProgress[todayDate];
        setAllProgress(newProgress);
        localStorage.setItem('workoutAppProgress', JSON.stringify(newProgress));
        setSelectedWorkoutIndex(todayWorkoutIndex);
        setAppState('tracking');
        setWorkoutTimerState('idle');
        setAccumulatedDuration(0);
        setDisplayDuration(0);
    };

    const handleStartNewPlanGeneration = () => {
        setAppState('generating');
        setScheduleModalOpen(false);
    };

    const handleStartAnalysis = () => {
        setAppState('analyzing');
    };

    const handleAnalyzeAndGenerate = async (planText: string, goal: string): Promise<void> => {
        const plan = await analyzeAndImproveWorkoutPlan(planText, goal);
        handlePlanGenerated(plan);
    };


    const handleSelectDay = (index: number) => {
        setSelectedWorkoutIndex(index);
        const newProgressData = { ...allProgress };
        if (!newProgressData[todayDate] || newProgressData[todayDate].workoutDayIndex !== index) {
            newProgressData[todayDate] = {
                workoutDayIndex: index,
                progress: {}, 
            };
        }
        setAllProgress(newProgressData);
        localStorage.setItem('workoutAppProgress', JSON.stringify(newProgressData));
        setScheduleModalOpen(false);
    };

    const handleStartRest = useCallback((exercise: Exercise) => {
        if (exercise.restTime > 0) {
            setActiveRestTimer({ slug: exercise.slug, duration: exercise.restTime, key: Date.now() });
        }
    }, []);

    const handleUpdateExerciseProgress = useCallback((slug: string, sets: SetProgress[]) => {
        setAllProgress(prevAllProgress => {
            const currentDayProgress = prevAllProgress[todayDate] || {
                workoutDayIndex: selectedWorkoutIndex,
                progress: {},
            };
            const newProgress = {
                ...currentDayProgress.progress,
                [slug]: { sets },
            };
    
            const newAllProgress = {
                ...prevAllProgress,
                [todayDate]: {
                    ...currentDayProgress,
                    progress: newProgress,
                },
            };
            localStorage.setItem('workoutAppProgress', JSON.stringify(newAllProgress));
            
            const exercise = currentWorkout.exercises.find(ex => ex.slug === slug);
            if (exercise) handleStartRest(exercise);

            return newAllProgress;
        });
    }, [todayDate, selectedWorkoutIndex, currentWorkout, handleStartRest]);

    const handleDeleteExercise = useCallback((slugToDelete: string) => {
        if (!window.confirm("Tem certeza que deseja remover este exercício do treino de hoje?")) return;
    
        const newActivePlan = activePlan.map((day, index) => 
            index === selectedWorkoutIndex 
                ? { ...day, exercises: day.exercises.filter(ex => ex.slug !== slugToDelete) }
                : day
        );
        setActivePlan(newActivePlan);
        localStorage.setItem('workoutAppActivePlan', JSON.stringify(newActivePlan));
    
        setAllProgress(prev => {
            const todayProgress = prev[todayDate];
            if (todayProgress?.progress?.[slugToDelete]) {
                const newProgress = { ...todayProgress.progress };
                delete newProgress[slugToDelete];
                const updatedAllProgress = { ...prev, [todayDate]: { ...todayProgress, progress: newProgress } };
                localStorage.setItem('workoutAppProgress', JSON.stringify(updatedAllProgress));
                return updatedAllProgress;
            }
            return prev;
        });
    }, [activePlan, selectedWorkoutIndex, todayDate]);

    const allExistingExercises = useMemo(() => {
        return Array.from(new Set(activePlan.flatMap(day => day.exercises.map(ex => ex.name.split(' (')[0].trim()))));
    }, [activePlan]);

    const handleGenerateSuggestion = useCallback(async (exercise: Exercise, isRegenerating = false) => {
        if (!isRegenerating) {
            setSelectedExercise(exercise);
            setSuggestionResult([]);
            setSuggestionModalOpen(true);
        }
        setIsGenerating(true);
        try {
            const result = await getExerciseAlternatives(exercise, allExistingExercises);
            setSuggestionResult(result);
        } catch (error) { console.error(error); } finally { setIsGenerating(false); }
    }, [allExistingExercises]);

    const handleReplaceExercise = (oldSlug: string, newExerciseData: ExerciseAlternative) => {
        const newSlug = newExerciseData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + `-${Date.now()}`;
        const newExercise: Exercise = { ...newExerciseData, slug: newSlug };

        const newActivePlan = activePlan.map(day => {
            const exerciseIndex = day.exercises.findIndex(ex => ex.slug === oldSlug);
            if (exerciseIndex > -1) {
                const newExercises = [...day.exercises];
                newExercises[exerciseIndex] = newExercise;
                return { ...day, exercises: newExercises };
            }
            return day;
        });

        setActivePlan(newActivePlan);
        localStorage.setItem('workoutAppActivePlan', JSON.stringify(newActivePlan));
        setSuggestionModalOpen(false);
    };

    const handleGenerateNewExercise = async (muscleFocus: string) => {
        setIsAddExerciseModalOpen(false);
        setIsAddingExercise(true);
        try {
            const existingNames = currentWorkout.exercises.map(ex => ex.name.split(' (')[0].trim());
            const newExerciseData = await generateNewExercise(currentWorkout, existingNames, muscleFocus);
            const slug = newExerciseData.name.toLowerCase().replace(/ \(\d+x[\d-]+\)/, '').trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + `-${Date.now()}`;
            const newExercise: Exercise = { ...newExerciseData, slug };
            const newActivePlan = activePlan.map((day, index) => 
                index === selectedWorkoutIndex ? { ...day, exercises: [...day.exercises, newExercise] } : day
            );
            setActivePlan(newActivePlan);
            localStorage.setItem('workoutAppActivePlan', JSON.stringify(newActivePlan));
        } catch (error) {
            console.error("Failed to add new exercise:", error);
            alert("Não foi possível adicionar um novo exercício.");
        } finally { setIsAddingExercise(false); }
    };

    const handleExportPlan = () => {
        let textContent = "PLANO DE TREINO - PERSONAL TRAINER IA\n=======================================\n\n";
        activePlan.forEach(day => {
            textContent += `>>> ${day.title.toUpperCase()}\nFoco: ${day.focus}\n---------------------------------------\n`;
            day.exercises.forEach((ex, idx) => {
                textContent += `${idx + 1}. ${ex.name}\n   Descanso: ${formatRestTime(ex.restTime)}\n`;
                const cleanMethod = ex.method.split('\n').map(l => `   ${l.trim()}`).filter(l => l.length > 3).join('\n');
                textContent += `   Dicas:\n${cleanMethod}\n\n`;
            });
            textContent += "\n";
        });
        const blob = new Blob([textContent], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `plano-de-treino-${todayDate}.txt`;
        a.click();
        URL.revokeObjectURL(a.href);
    };
    
    const handleShowTips = useCallback(async () => {
        setTipsModalOpen(true);
        if (tipsContent) return;
        setIsFetchingTips(true);
        const tips = await getGeneralTips();
        setTipsContent(tips);
        setIsFetchingTips(false);
    }, [tipsContent]);

    // Settings Handlers
    const handleGenerateApiKey = () => {
        const newKey = crypto.randomUUID();
        setApiKey(newKey);
        localStorage.setItem('workoutAppApiKey', newKey);
    };
    const handleRevokeApiKey = () => {
        if (window.confirm("Tem certeza que deseja revogar sua chave de API?")) {
            setApiKey(null);
            localStorage.removeItem('workoutAppApiKey');
        }
    };
    const handleSaveWebhook = (url: string, token: string) => {
        setWebhookUrl(url); setWebhookToken(token);
        localStorage.setItem('workoutAppWebhookUrl', url);
        localStorage.setItem('workoutAppWebhookToken', token);
    };
    const handleConnectStrava = () => {
        const mockConnection: StravaConnection = {
            accessToken: `mock_strava_token_${crypto.randomUUID()}`,
            athlete: { firstname: "Atleta", lastname: "IA" }
        };
        setStravaConnection(mockConnection);
        localStorage.setItem('workoutAppStrava', JSON.stringify(mockConnection));
        alert("Conectado ao Strava com sucesso! (Simulação)");
    };
    const handleDisconnectStrava = () => {
        setStravaConnection(null);
        localStorage.removeItem('workoutAppStrava');
    };

    if (appState === 'loading' || !currentWorkout) return <div className="min-h-screen bg-slate-900"></div>;
    if (appState === 'onboarding') return <Onboarding onStart={() => setAppState('generating')} onAnalyze={handleStartAnalysis} />;
    if (appState === 'generating') return <WorkoutGenerator onPlanGenerated={handlePlanGenerated} onCancel={() => setAppState(activePlan === DEFAULT_WORKOUT_SCHEDULE ? 'onboarding' : 'tracking')} />;
    if (appState === 'analyzing') return <PlanAnalyzer onPlanAnalyzed={handleAnalyzeAndGenerate} onCancel={() => setAppState('onboarding')} />;

    return (
        <div className="min-h-screen font-sans p-4 sm:p-6 flex flex-col items-center bg-slate-900 text-slate-300">
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap'); body { font-family: 'Inter', sans-serif; }`}</style>

            {isScheduleModalOpen && <FullScheduleModal schedule={activePlan} currentSelectedIndex={selectedWorkoutIndex} todayIndex={todayWorkoutIndex} onClose={() => setScheduleModalOpen(false)} onSelectDay={handleSelectDay} onGenerateNewPlan={handleStartNewPlanGeneration} onExportPlan={handleExportPlan} />}
            {isSettingsModalOpen && <SettingsModal apiKey={apiKey} webhookUrl={webhookUrl} webhookToken={webhookToken} stravaConnection={stravaConnection} onClose={() => setSettingsModalOpen(false)} onGenerateApiKey={handleGenerateApiKey} onRevokeApiKey={handleRevokeApiKey} onSaveWebhook={handleSaveWebhook} onConnectStrava={handleConnectStrava} onDisconnectStrava={handleDisconnectStrava} />}
            {isTipsModalOpen && <TipsModal tips={tipsContent} isLoading={isFetchingTips} onClose={() => setTipsModalOpen(false)} />}
            {isHistoryModalOpen && <HistoryModal history={allProgress} plan={activePlan} todayDate={todayDate} onClose={() => setHistoryModalOpen(false)} />}
            {isSuggestionModalOpen && selectedExercise && <SuggestionModal exercise={selectedExercise} alternatives={suggestionResult} isGenerating={isGenerating} onClose={() => setSuggestionModalOpen(false)} onReplace={(newExercise) => handleReplaceExercise(selectedExercise.slug, newExercise)} onRegenerate={() => handleGenerateSuggestion(selectedExercise, true)} />}
            {activeRestTimer && <RestTimerOverlay timerData={activeRestTimer} onClose={() => setActiveRestTimer(null)} />}
            {isChatModalOpen && <ChatModal activePlan={activePlan} onClose={() => setIsChatModalOpen(false)} />}
            {isAddExerciseModalOpen && <AddExerciseModal onClose={() => setIsAddExerciseModalOpen(false)} onGenerate={handleGenerateNewExercise} isLoading={isAddingExercise} />}

            <Header currentWorkout={currentWorkout} onShowSchedule={() => setScheduleModalOpen(true)} onShowTips={handleShowTips} onShowHistory={() => setHistoryModalOpen(true)} onShowSettings={() => setSettingsModalOpen(true)} />
            <ProgressTracker completedCount={completedCount} totalCount={totalCount} workoutDuration={displayDuration} timerState={workoutTimerState} isGeneratingSummary={isGeneratingSummary} isUploadingToStrava={isUploadingToStrava} onStart={handleStartWorkout} onPause={handlePauseWorkout} onResume={handleResumeWorkout} onFinish={handleFinishWorkout} onRestart={handleRestartWorkout} />

            <main className="w-full max-w-2xl space-y-3 pb-28 sm:pb-8">
                <h3 className="text-xl font-bold text-slate-200 border-b border-slate-700 pb-2">Exercícios do Dia</h3>
                {currentWorkout.exercises.map((exercise) => (
                    <ExerciseCard key={exercise.slug} exercise={exercise} progress={currentProgress[exercise.slug]} isGeneratingSuggestion={isGenerating && selectedExercise?.slug === exercise.slug} onUpdateProgress={handleUpdateExerciseProgress} onDelete={handleDeleteExercise} onGenerateSuggestion={handleGenerateSuggestion} />
                ))}
                 <button onClick={() => setIsAddExerciseModalOpen(true)} disabled={isAddingExercise} className="w-full text-center py-3 font-bold text-cyan-300 bg-transparent border-2 border-dashed border-slate-600 rounded-lg hover:bg-slate-800 hover:border-cyan-500 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-wait" aria-label="Adicionar novo exercício com IA">
                    {isAddingExercise ? (<><div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-cyan-300"></div><span>Gerando...</span></>) : (<><SparklesIcon className="w-5 h-5" /><span>Adicionar Exercício com IA</span></>)}
                </button>
            </main>

            {appState === 'tracking' && (
                <div className="fixed bottom-6 right-6 z-40">
                    <button onClick={() => setIsChatModalOpen(true)} className="p-4 rounded-full transition duration-200 shadow-lg flex items-center justify-center bg-cyan-500 text-slate-900 hover:bg-cyan-400" aria-label="Converse com o Treinador IA">
                        <ChatIcon className="w-8 h-8" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default App;
