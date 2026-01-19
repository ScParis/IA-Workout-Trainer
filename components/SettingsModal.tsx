import React, { useState } from 'react';
import { CloseIcon, ClipboardIcon, StravaIcon } from './icons';
import { StravaConnection } from '../types';

interface SettingsModalProps {
    apiKey: string | null;
    webhookUrl: string;
    webhookToken: string;
    stravaConnection: StravaConnection | null;
    onClose: () => void;
    onGenerateApiKey: () => void;
    onRevokeApiKey: () => void;
    onSaveWebhook: (url: string, token: string) => void;
    onConnectStrava: () => void;
    onDisconnectStrava: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
    apiKey,
    webhookUrl,
    webhookToken,
    stravaConnection,
    onClose,
    onGenerateApiKey,
    onRevokeApiKey,
    onSaveWebhook,
    onConnectStrava,
    onDisconnectStrava
}) => {
    const [localUrl, setLocalUrl] = useState(webhookUrl);
    const [localToken, setLocalToken] = useState(webhookToken);
    const [showToken, setShowToken] = useState(false);
    const [copied, setCopied] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleCopy = () => {
        if (apiKey) {
            navigator.clipboard.writeText(apiKey);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    const handleSave = () => {
        setIsSaving(true);
        onSaveWebhook(localUrl, localToken);
        setTimeout(() => {
            setIsSaving(false);
        }, 500);
    };

    const webhookPayloadExample = `{
  "id": "00000000-0000-0000-0000-000000000001",
  "payload": {
    "workoutId": "${new Date().toISOString().split('T')[0]}"
  }
}`;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl w-full max-w-2xl mt-8 shadow-2xl border border-slate-700 transform transition-all duration-300 flex flex-col">
                <header className="p-4 rounded-t-2xl flex justify-between items-center sticky top-0 z-10 bg-slate-800 border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-300">Configurações</h2>
                    <button onClick={onClose} className="transition duration-150 p-2 rounded-full text-slate-400 hover:bg-slate-700" aria-label="Fechar configurações">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="p-6 space-y-8 max-h-[70vh] overflow-y-auto">
                    
                    {/* Integrations Section */}
                    <div>
                        <h3 className="text-lg font-bold text-slate-200">Integrações</h3>
                        <p className="text-sm text-slate-400 mt-1">Conecte-se com seus aplicativos favoritos para sincronizar seus treinos.</p>
                        <div className="mt-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                            {stravaConnection ? (
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <StravaIcon className="w-8 h-8 text-[#FC4C02]" />
                                        <div>
                                            <p className="font-bold text-slate-100">Conectado ao Strava</p>
                                            <p className="text-sm text-slate-400">como {stravaConnection.athlete.firstname} {stravaConnection.athlete.lastname}</p>
                                        </div>
                                    </div>
                                    <button onClick={onDisconnectStrava} className="px-3 py-1 text-sm font-bold rounded-md bg-red-600 text-white hover:bg-red-500 transition-colors">
                                        Desconectar
                                    </button>
                                </div>
                            ) : (
                                <button onClick={onConnectStrava} className="w-full flex items-center justify-center space-x-3 px-4 py-2 text-sm font-bold rounded-lg transition duration-200 bg-[#FC4C02] text-white hover:bg-opacity-90">
                                    <StravaIcon className="w-5 h-5" />
                                    <span>Conectar com Strava</span>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Developer Section */}
                    <div className="border-t border-slate-700 pt-8">
                        <h3 className="text-lg font-bold text-slate-200">Desenvolvedor</h3>
                        <p className="text-sm text-slate-400 mt-1">Gere uma chave de API para criar suas próprias maneiras de acessar seus dados de treino.</p>
                        
                        <div className="mt-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                            {apiKey ? (
                                <>
                                    <p className="text-xs text-slate-400">Sua Chave de API Pessoal:</p>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <code className="flex-1 text-slate-200 font-mono bg-slate-700 p-2 rounded-md overflow-x-auto">{apiKey}</code>
                                        <button onClick={handleCopy} className="p-2 rounded-md hover:bg-slate-700 text-slate-400">
                                            {copied ? <span className="text-xs text-green-400">Copiado!</span> : <ClipboardIcon className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    <button onClick={onRevokeApiKey} className="mt-3 px-4 py-1.5 text-sm font-bold rounded-lg transition duration-200 bg-red-600 text-white hover:bg-red-500">
                                        Revogar Chave
                                    </button>
                                </>
                            ) : (
                                <button onClick={onGenerateApiKey} className="px-4 py-2 text-sm font-bold rounded-lg transition duration-200 bg-cyan-500 text-slate-900 hover:bg-cyan-400">
                                    Gerar Chave de API
                                </button>
                            )}
                        </div>
                    </div>
                    
                    {/* Webhooks Section */}
                    <div className="border-t border-slate-700 pt-8">
                        <h3 className="text-lg font-bold text-slate-200">Webhooks</h3>
                        <p className="text-sm text-slate-400 mt-1">
                            Use isto para integrações customizadas ou com serviços como o <strong>Hevy</strong>. Quando um novo treino é salvo, enviaremos uma solicitação POST para a URL fornecida.
                        </p>
                        
                        <pre className="mt-4 p-3 rounded-lg bg-slate-900 border border-slate-600 text-xs text-slate-300 overflow-x-auto">
                            <code>{webhookPayloadExample}</code>
                        </pre>

                        <div className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="webhook-url" className="block text-sm font-medium text-slate-300 mb-1">URL de destino:</label>
                                <input id="webhook-url" type="url" value={localUrl} onChange={e => setLocalUrl(e.target.value)} placeholder="https://meuwebhook.com/notificar" className="w-full p-2 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                            </div>
                            <div>
                                <label htmlFor="webhook-token" className="block text-sm font-medium text-slate-300 mb-1">Cabeçalho de autorização (opcional):</label>
                                <div className="relative">
                                    <input id="webhook-token" type={showToken ? 'text' : 'password'} value={localToken} onChange={e => setLocalToken(e.target.value)} placeholder="Bearer meutokensecreto" className="w-full p-2 bg-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none pr-16" />
                                    <button onClick={() => setShowToken(!showToken)} className="absolute inset-y-0 right-0 px-3 text-xs text-slate-400 hover:text-white">
                                        {showToken ? 'ocultar' : 'mostrar'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button onClick={handleSave} disabled={isSaving} className="px-6 py-2 text-sm font-bold rounded-lg transition duration-200 bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-wait">
                                {isSaving ? 'Salvando...' : 'Salvar Webhook'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
