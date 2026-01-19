import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChatMessage, WorkoutDay } from '../types';
import { continueConversation, finalizeWorkoutPlan } from '../services/geminiService';
import { SendIcon, SparklesIcon } from './icons';

interface WorkoutGeneratorProps {
    onPlanGenerated: (plan: WorkoutDay[]) => void;
    onCancel: () => void;
}

const initialMessages: ChatMessage[] = [
    {
        role: 'model',
        parts: [{ text: "Olá! Sou seu Personal Trainer IA. Para criar o plano de treino ideal para você, preciso fazer algumas perguntas.\n\n**Primeiro, qual é o seu principal objetivo?** (Ex: ganhar massa muscular, definir o corpo, aumentar a força, etc.)" }]
    }
];

const FormattedMessage: React.FC<{ text: string }> = ({ text }) => {
    const html = useMemo(() => {
        // Converte **bold** para <strong>bold</strong> e mantém as quebras de linha
        return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    }, [text]);

    return <div dangerouslySetInnerHTML={{ __html: html }} />;
};


const WorkoutGenerator: React.FC<WorkoutGeneratorProps> = ({ onPlanGenerated, onCancel }) => {
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        if (!userInput.trim() || isLoading) return;

        const newHistory: ChatMessage[] = [...messages, { role: 'user', parts: [{ text: userInput }] }];
        setMessages(newHistory);
        setUserInput('');
        setIsLoading(true);
        setError(null);

        try {
            const modelResponse = await continueConversation(newHistory);
            setMessages(prev => [...prev, { role: 'model', parts: [{ text: modelResponse }] }]);
        } catch (e) {
            setError("Ocorreu um erro ao comunicar com a IA. Tente novamente.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleFinalize = async () => {
        setIsLoading(true);
        setError(null);
        
        // Adiciona uma mensagem amigável na UI em vez do prompt técnico
        const finalizingMessage: ChatMessage = { role: 'model', parts: [{ text: "Excelente! Reuni todas as informações. **Estou montando seu plano de treino personalizado agora mesmo.**\n\nIsso pode levar um minutinho... 🏋️‍♂️" }] };
        const historyForApi = [...messages]; // Salva o histórico atual para a API
        
        setMessages(prev => [...prev, finalizingMessage]);

        try {
            // Passa o histórico original, sem a mensagem de finalização
            const plan = await finalizeWorkoutPlan(historyForApi);
            onPlanGenerated(plan);
        } catch (e) {
             setError("Não foi possível gerar seu plano. Por favor, tente a conversa novamente, fornecendo mais detalhes.");
             // Remove a mensagem de "gerando..." e volta ao estado anterior
             setMessages(historyForApi); 
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen font-sans flex flex-col items-center justify-center bg-slate-900 text-slate-300 p-4">
             <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
                body { font-family: 'Inter', sans-serif; }
            `}</style>
            <div className="w-full max-w-2xl h-[90vh] sm:h-[80vh] flex flex-col bg-slate-800 rounded-2xl shadow-2xl border border-slate-700">
                <header className="p-4 border-b border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-cyan-300 text-center flex-1">Criando seu Plano</h2>
                    <button onClick={onCancel} className="text-sm text-slate-400 hover:text-white">Cancelar</button>
                </header>

                <div ref={chatContainerRef} className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg p-3 rounded-2xl whitespace-pre-wrap ${msg.role === 'user' ? 'bg-cyan-500 text-slate-900' : 'bg-slate-700 text-slate-200'}`}>
                                <FormattedMessage text={msg.parts[0].text} />
                            </div>
                        </div>
                    ))}
                    {isLoading && !messages.some(m => m.parts[0].text.includes("Estou montando seu plano")) && (
                        <div className="flex justify-start">
                            <div className="p-3 rounded-2xl bg-slate-700">
                                <span className="animate-pulse">Digitando...</span>
                            </div>
                        </div>
                    )}
                    {error && <div className="p-3 rounded-lg bg-red-500/20 text-red-300 text-sm">{error}</div>}
                </div>
                
                {messages.length > 5 && (
                     <div className="p-4 border-t border-slate-700">
                        <button 
                            onClick={handleFinalize} 
                            disabled={isLoading}
                            className="w-full px-6 py-3 text-base font-bold rounded-lg transition duration-200 flex items-center justify-center space-x-2 bg-cyan-500 text-slate-900 hover:bg-cyan-400 disabled:opacity-50"
                        >
                            <SparklesIcon className="w-5 h-5" />
                           <span>Gerar Plano de Treino</span>
                        </button>
                    </div>
                )}

                <div className="p-4 border-t border-slate-700">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Digite sua resposta..."
                            className="flex-1 p-3 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none disabled:opacity-50"
                            disabled={isLoading}
                        />
                        <button onClick={handleSendMessage} disabled={isLoading || !userInput.trim()} className="p-3 bg-cyan-500 text-slate-900 rounded-lg hover:bg-cyan-400 disabled:opacity-50">
                            <SendIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkoutGenerator;