import React, { useState, useEffect, useRef } from 'react';
import { safeParse } from '../safeParse';
import { useLocalization } from '../hooks/useLocalization';
import { useConnectivity } from '../hooks/useConnectivity';
import { useAuth } from '../hooks/useAuth';
import { Chat } from '@google/genai';
import { ai, getConversationFeedback } from '../services/geminiService';
import { CONVERSATION_SCENARIOS } from '../constants';
import { ChatMessage, ConversationPracticeScenario, RolePlayPersona } from '../types';
import SEOMeta from '../components/SEOMeta';
import SimpleMarkdownRenderer from '../components/SimpleMarkdownRenderer';
import { scenarioTitle, scenarioDescription, rolePersonaName, rolePersonaDescription } from '../utils';

type Step = 'selection' | 'chat' | 'feedback';

const ConversationPracticePage: React.FC = () => {
    const { t } = useLocalization();
    const [step, setStep] = useState<Step>('selection');
    const [selectedScenario, setSelectedScenario] = useState<ConversationPracticeScenario | null>(null);
    const [selectedPersona, setSelectedPersona] = useState<RolePlayPersona | null>(null);

    const handleStart = (scenario: ConversationPracticeScenario, persona: RolePlayPersona) => {
        setSelectedScenario(scenario);
        setSelectedPersona(persona);
        setStep('chat');
    };

    const handleEnd = (transcript: ChatMessage[]) => {
        sessionStorage.setItem('temp-transcript', JSON.stringify(transcript));
        sessionStorage.setItem('temp-scenario', selectedScenario ? scenarioTitle(t, selectedScenario) : '');
        sessionStorage.setItem('temp-persona', selectedPersona ? rolePersonaName(t, selectedPersona) : '');
        setStep('feedback');
    };

    const handleRestart = () => {
        setSelectedScenario(null);
        setSelectedPersona(null);
        setStep('selection');
    };
    
    const renderStep = () => {
        switch(step) {
            case 'selection':
                return <SelectionScreen key="selection" onStart={handleStart} />;
            case 'chat':
                return selectedScenario && selectedPersona && (
                    <ChatScreen key="chat" scenario={selectedScenario} persona={selectedPersona} onEnd={handleEnd} onBack={handleRestart} />
                );
            case 'feedback':
                return <FeedbackScreen key="feedback" onRestart={handleRestart} />;
            default:
                return null;
        }
    }

    return (
        <>
            <SEOMeta
                title={t('seo.conversation_practice.title')}
                description={t('seo.conversation_practice.description')}
                noIndex={true}
            />
            <div className="py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="page-fade-in">
                      {renderStep()}
                    </div>
                </div>
            </div>
             <style>{`
                @keyframes page-fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .page-fade-in {
                    animation: page-fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </>
    );
};

const SelectionScreen: React.FC<{ onStart: (scenario: ConversationPracticeScenario, persona: RolePlayPersona) => void }> = ({ onStart }) => {
    const { t } = useLocalization();
    const [expandedScenario, setExpandedScenario] = useState<string | null>(null);

    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">{t('conversation_practice.title')}</h1>
                <p className="mt-3 text-lg text-base-600 dark:text-base-300">{t('conversation_practice.subtitle')}</p>
            </div>
            <div className="space-y-4">
                {CONVERSATION_SCENARIOS.map(scenario => (
                    <div key={scenario.id} className="aman-card rounded-2xl shadow-soft overflow-hidden border border-base-200 dark:border-base-700">
                        <button onClick={() => setExpandedScenario(expandedScenario === scenario.id ? null : scenario.id)} className="w-full text-left p-6">
                            <h2 className="text-xl font-bold text-primary-500">{scenarioTitle(t, scenario)}</h2>
                            <p className="text-base-600 dark:text-base-300 mt-1">{scenarioDescription(t, scenario)}</p>
                        </button>
                        {expandedScenario === scenario.id && (
                            <div className="p-6 bg-base-50/50 dark:bg-base-900/30 border-t border-base-200 dark:border-base-700">
                                <h3 className="font-semibold text-base-800 dark:text-base-200 mb-3">{t('conversation_practice.select_persona')}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {scenario.personas.map(persona => (
                                        <button key={persona.id} onClick={() => onStart(scenario, persona)} className="text-left p-4 bg-base-100 dark:bg-base-700/50 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/40 hover:ring-2 hover:ring-primary-500 transition-all flex items-center gap-3">
                                            <span className="text-2xl">{persona.icon}</span>
                                            <div>
                                                <p className="font-bold text-base-800 dark:text-base-100">{rolePersonaName(t, persona)}</p>
                                                <p className="text-sm text-base-600 dark:text-base-400">{rolePersonaDescription(t, persona)}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const ChatScreen: React.FC<{
    scenario: ConversationPracticeScenario;
    persona: RolePlayPersona;
    onEnd: (transcript: ChatMessage[]) => void;
    onBack: () => void;
}> = ({ scenario, persona, onEnd, onBack }) => {
    const { t } = useLocalization();
    const { isOnline } = useConnectivity();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const chatSessionRef = useRef<Chat | null>(null);

    useEffect(() => {
        const systemInstruction = `${scenario.systemPrompt}\n\nYour persona: ${persona.systemPrompt}\n\nStart the conversation now by introducing yourself in character.`;
        
        chatSessionRef.current = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: { systemInstruction }
        });

        const startConversation = async () => {
            setIsLoading(true);
            try {
                let fullText = "";
                for (let attempt = 0; attempt < 2; attempt++) {
                    try {
                        const stream = await chatSessionRef.current!.sendMessageStream({ message: "Hello." });
                        for await (const chunk of stream) fullText += chunk.text;
                        break;
                    } catch (e) {
                        if (fullText || attempt === 1) throw e;
                        await new Promise(r => setTimeout(r, 900));
                    }
                }
                setMessages([{ role: 'model', text: fullText }]);
            } catch (error) {
                console.error("Error starting conversation:", error);
                setMessages([{ role: 'model', text: t('chatbot.error_message'), isError: true }]);
            } finally {
                setIsLoading(false);
            }
        };
        startConversation();
    }, [scenario, persona, t]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    
    const handleSend = async () => {
        const textToSend = input.trim();
        if (textToSend === '' || isLoading || !isOnline) return;

        setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
        setInput('');
        setIsLoading(true);
        
        setMessages(prev => [...prev, { role: 'model', text: '' }]);
        
        try {
            if (!chatSessionRef.current) throw new Error("Chat session not initialized.");
            for (let attempt = 0; attempt < 2; attempt++) {
                let fullText = "";
                try {
                    const stream = await chatSessionRef.current.sendMessageStream({ message: textToSend });
                    for await (const chunk of stream) {
                        fullText += chunk.text;
                        setMessages(prev => {
                            const newMessages = [...prev];
                            const last = newMessages[newMessages.length - 1];
                            if (last && last.role === 'model' && !last.isError) last.text = fullText;
                            return newMessages;
                        });
                    }
                    break;
                } catch (e) {
                    if (fullText || attempt === 1) throw e;
                    await new Promise(r => setTimeout(r, 900));
                }
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => {
                const newMessages = [...prev];
                const last = newMessages[newMessages.length - 1];
                if (last && last.role === 'model') {
                    last.text = t('chatbot.error_message');
                    last.isError = true;
                }
                return newMessages;
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-10rem)] aman-card rounded-2xl shadow-soft-lg overflow-hidden border border-base-200 dark:border-base-700">
            <div className="p-4 border-b border-base-200 dark:border-base-700 text-center relative">
                 <button onClick={onBack} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500 hover:text-primary-700 text-sm font-semibold">
                    &larr; {t('conversation_practice.back_to_scenarios')}
                </button>
                <h2 className="text-lg font-bold text-primary-600 dark:text-primary-400">{scenarioTitle(t, scenario)}</h2>
                <p className="text-xs text-base-500 dark:text-base-400">{t('conversation_extra.with_persona', { name: rolePersonaName(t, persona) })}</p>
            </div>
            <div className="flex-grow p-4 overflow-y-auto bg-base-50/50 dark:bg-base-900/30" role="log" aria-live="polite">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                         <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-base-200 dark:bg-base-700 flex items-center justify-center flex-shrink-0 mt-1 text-lg">{persona.icon}</div>}
                            <div className={`px-4 py-2 rounded-2xl max-w-[85%] ${msg.role === 'user' ? 'bg-base-800 dark:bg-base-600 text-white rounded-br-none' : 'bg-white dark:bg-base-700 text-base-800 dark:text-base-200 rounded-bl-none'}`}>
                               <div className="flex items-end">
                                    <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                                    {isLoading && index === messages.length - 1 && msg.text === '' && (
                                    <div className="flex space-x-1 ml-2 mb-1 shrink-0">
                                        <div className="w-1.5 h-1.5 bg-base-400 dark:bg-base-500 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                                        <div className="w-1.5 h-1.5 bg-base-400 dark:bg-base-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-1.5 h-1.5 bg-base-400 dark:bg-base-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <div className="p-4 bg-white/80 dark:bg-base-800/80 border-t border-base-200 dark:border-base-700">
                <div className="flex items-center space-x-2">
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={handleKeyPress} placeholder={t('chatbot.placeholder')} disabled={isLoading || !isOnline} className="flex-grow px-4 py-2 bg-base-100 dark:bg-base-700 border border-base-300 dark:border-base-600 text-base-800 dark:text-white rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    <button onClick={handleSend} disabled={isLoading || input.trim() === '' || !isOnline} className="bg-primary-500 text-white p-3 rounded-full hover:bg-primary-600 disabled:bg-base-400 dark:disabled:bg-base-600 transition-colors" aria-label={t('common.send')}><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg></button>
                </div>
                 <div className="text-center mt-3">
                    <button onClick={() => onEnd(messages)} disabled={isLoading} className="text-sm font-semibold text-primary-600 hover:underline disabled:opacity-50">
                        {t('conversation_practice.end_session')}
                    </button>
                </div>
            </div>
        </div>
    );
};

const FeedbackScreen: React.FC<{ onRestart: () => void }> = ({ onRestart }) => {
    const { t, language } = useLocalization();
    const [feedback, setFeedback] = useState<{ well: string, improve: string } | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFeedback = async () => {
            const transcript: ChatMessage[] = safeParse(sessionStorage.getItem('temp-transcript'), []);
            const scenarioTitle = sessionStorage.getItem('temp-scenario') || '';
            const personaName = sessionStorage.getItem('temp-persona') || '';
            
            if (transcript.length === 0) {
                setError(t('chatbot.error_message'));
                setIsLoading(false);
                return;
            }

            try {
                const formattedTranscript = transcript.map(msg => ({ speaker: msg.role, text: msg.text }));
                const response = await getConversationFeedback(formattedTranscript, scenarioTitle, personaName, language);
                
                const wellMatch = response.match(/\*\*What Went Well\*\*\n([\s\S]*?)(?=\*\*Things to Try Next Time\*\*|$)/);
                const improveMatch = response.match(/\*\*Things to Try Next Time\*\*\n([\s\S]*)/);
                
                setFeedback({
                    well: wellMatch ? wellMatch[1].trim() : t('conversation_extra.fallback_well'),
                    improve: improveMatch ? improveMatch[1].trim() : t('conversation_extra.fallback_improve')
                });
            } catch (err) {
                console.error("Error getting feedback:", err);
                setError(t('chatbot.error_message'));
            } finally {
                setIsLoading(false);
                sessionStorage.removeItem('temp-transcript');
                sessionStorage.removeItem('temp-scenario');
                sessionStorage.removeItem('temp-persona');
            }
        };
        fetchFeedback();
    }, [t, language]);

    return (
        <div className="max-w-2xl mx-auto aman-card rounded-2xl shadow-soft-lg p-6 border border-base-200 dark:border-base-700">
            <h2 className="text-2xl font-bold text-primary-500 mb-4 text-center">{t('conversation_practice.feedback_title')}</h2>
            {isLoading && (
                <div className="flex justify-center items-center space-x-2 py-8">
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    <span className="text-base-600 dark:text-base-300">{t('conversation_practice.generating_feedback')}</span>
                </div>
            )}
            {error && <p className="text-warning-500 text-center py-8">{error}</p>}
            {feedback && (
                <div className="space-y-6">
                    <div className="bg-accent-50 dark:bg-accent-900/20 p-4 rounded-lg border-l-4 border-accent-500">
                        <div className="flex items-center gap-3 mb-2">
                           <span className="text-2xl">👍</span>
                           <h3 className="text-lg font-bold text-accent-800 dark:text-accent-200">{t('conversation_extra.feedback_well')}</h3>
                        </div>
                        <SimpleMarkdownRenderer content={feedback.well} />
                    </div>
                     <div className="bg-secondary-50 dark:bg-secondary-900/20 p-4 rounded-lg border-l-4 border-secondary-500">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl">💡</span>
                            <h3 className="text-lg font-bold text-secondary-800 dark:text-secondary-200">{t('conversation_extra.feedback_improve')}</h3>
                        </div>
                        <SimpleMarkdownRenderer content={feedback.improve} />
                    </div>
                </div>
            )}
            <div className="mt-8 text-center">
                <button onClick={onRestart} className="bg-primary-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-600 transition-colors">
                    {t('conversation_practice.practice_again')}
                </button>
            </div>
        </div>
    );
};

export default ConversationPracticePage;