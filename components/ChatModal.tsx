
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChatMessage, WorkoutDay } from '../types';
import { continueConversation } from '../services/geminiService';
import { SendIcon, CloseIcon } from './icons';

interface ChatModalProps {
    activePlan: WorkoutDay[];
    onClose: () => void;
}

const FormattedMessage: React.FC<{ text: string }> = ({ text }) => {
    const html = useMemo(() => {
        return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    }, [text]);
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

const ChatModal: React.FC<ChatModalProps> = ({ activePlan, onClose }) => {
    const getInitialMessages = (): ChatMessage[] => [
        {
            role: 'model',
            parts: [{ text: `Você é um personal trainer IA. O plano de treino atual do usuário é o seguinte (use isso como contexto para as respostas, mas não mencione que você o recebeu a menos que seja relevante): ${JSON.stringify(activePlan)}` }],
        },
        {
            role: 'model',
            parts: [{ text: "**Olá!** Estou aqui para ajudar. Tem alguma dúvida sobre seu treino, quer sugestões de aquecimento ou precisa ajustar algum exercício? Me diga como posso te auxiliar." }],
        }
    ];

    const [messages, setMessages] = useState<ChatMessage[]>(getInitialMessages);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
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

        try {
            const modelResponse = await continueConversation(newHistory);
            setMessages(prev => [...prev, { role: 'model', parts: [{ text: modelResponse }] }]);
        } catch (e) {
            setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Desculpe, ocorreu um erro. Tente novamente." }] }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    // Filter out the initial system prompt before rendering
    const visibleMessages = messages.filter((_, index) => index > 0);

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end justify-center">
            <div className="bg-slate-900 rounded-t-2xl w-full max-w-2xl h-[85vh] shadow-2xl border-t border-x border-slate-700 transform transition-all duration-300 flex flex-col animate-slide-in-up">
                 <style>{`
                    @keyframes slide-in-up {
                        from { transform: translateY(100%); }
                        to { transform: translateY(0); }
                    }
                    .animate-slide-in-up {
                        animation: slide-in-up 0.3s ease-out forwards;
                    }
                `}</style>
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Converse com seu Treinador IA</h2>
                    <button onClick={onClose} className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700" aria-label="Fechar chat">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div ref={chatContainerRef} className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {visibleMessages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg p-3 rounded-2xl whitespace-pre-wrap ${msg.role === 'user' ? 'bg-cyan-500 text-slate-900' : 'bg-slate-700 text-slate-200'}`}>
                                <FormattedMessage text={msg.parts[0].text} />
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="p-3 rounded-2xl bg-slate-700">
                                <span className="animate-pulse">Digitando...</span>
                            </div>
                        </div>
                    )}
                </div>
                <footer className="p-4 border-t border-slate-700">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Faça uma pergunta..."
                            className="flex-1 p-3 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none disabled:opacity-50"
                            disabled={isLoading}
                        />
                        <button onClick={handleSendMessage} disabled={isLoading || !userInput.trim()} className="p-3 bg-cyan-500 text-slate-900 rounded-lg hover:bg-cyan-400 disabled:opacity-50">
                            <SendIcon className="w-6 h-6" />
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default ChatModal;
