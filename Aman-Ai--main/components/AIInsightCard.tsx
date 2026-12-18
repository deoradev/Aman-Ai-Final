import React, { useState, useEffect, useRef, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';
import { getSponsorInsight, generateSpeech } from '../services/geminiService';
import { MoodEntry, AIInsight, JournalEntry } from '../types';
import { playAndReturnAudio } from '../utils';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

interface SponsorInsightCardProps {
    moods: MoodEntry[];
    journalEntries: JournalEntry[];
    journalStreak: number;
    userName: string;
    currentDay: number;
    completedChallenges: number;
}

const SponsorInsightCard: React.FC<SponsorInsightCardProps> = ({ moods, journalEntries, journalStreak, userName, currentDay, completedChallenges }) => {
    const { t, language } = useLocalization();
    const { getScopedKey } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [insight, setInsight] = useState<AIInsight | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);
    
    const [isEchoLoading, setIsEchoLoading] = useState(false);
    const [isPlayingEcho, setIsPlayingEcho] = useState(false);
    const currentAudioRef = useRef<AudioBufferSourceNode | null>(null);

    useEffect(() => {
        const fetchInsight = async () => {
            setIsLoading(true);
            setHasError(false);
            try {
                const fetchedInsight = await getSponsorInsight({ 
                    moods, 
                    journalEntries, 
                    journalStreak, 
                    userName, 
                    language,
                    currentDay,
                    completedChallenges 
                });
                setInsight(fetchedInsight);
            } catch (error) {
                // Honest error + retry; never dress a failure up as an insight.
                setInsight(null);
                setHasError(true);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInsight();
    }, [moods, journalEntries, journalStreak, userName, language, t, currentDay, completedChallenges, retryCount]);

    const playEcho = async () => {
        // User interaction detected here - safe to unlock AudioContext
        if (isPlayingEcho) {
            currentAudioRef.current?.stop();
            setIsPlayingEcho(false);
            return;
        }

        if (!insight) return;
        
        setIsEchoLoading(true);
        try {
            const audioData = await generateSpeech(insight.text, 'Zephyr');
            currentAudioRef.current = await playAndReturnAudio(audioData, () => {
                setIsPlayingEcho(false);
            });
            setIsPlayingEcho(true);
        } catch (err) {
            console.error("Echo playback failed:", err);
            showToast(t('insight.audio_failed_toast'), 'error');
        } finally {
            setIsEchoLoading(false);
        }
    };

    const getIcon = (type: AIInsight['type']) => {
        switch (type) {
            case 'celebration': return '🎉';
            case 'suggestion': return '💡';
            case 'reflection': return '🧠';
            case 'garden': return '🌱';
            default: return '✨';
        }
    };

    return (
        <section className="aman-card p-8 rounded-3xl shadow-soft border border-white/20 dark:border-base-800 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary-500" />
            <h2 className="text-lg font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-6">{t('insight.heading')}</h2>
            
            {isLoading ? (
                 <div className="flex flex-col gap-4" role="status" aria-label={t('common.loading')}>
                    <div className="flex items-center gap-3"><span className="aman-orb" aria-hidden="true" /><div className="skeleton h-4 w-1/2" /></div>
                    <div className="skeleton h-4 w-3/4" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-4 w-2/3" />
                </div>
            ) : hasError ? (
                <div className="text-center py-2">
                    <p className="text-sm text-base-600 dark:text-base-300">{t('ai.error_retry')}</p>
                    <button onClick={() => setRetryCount(c => c + 1)} className="mt-4 bg-primary-500 text-white font-black py-2.5 px-6 rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all">
                        {t('common.retry')}
                    </button>
                </div>
            ) : insight ? (
                <>
                    <div className="flex items-start gap-5">
                        <div className="text-4xl bg-base-100 dark:bg-base-800 p-3 rounded-2xl shadow-inner">{getIcon(insight.type)}</div>
                        <div className="flex-1">
                            <h3 className="font-bold text-base-900 dark:text-white text-lg leading-tight mb-2">{insight.title}</h3>
                            <p className="text-base-600 dark:text-base-300 text-sm leading-relaxed italic">"{insight.text}"</p>
                        </div>
                    </div>
                     <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button 
                            onClick={playEcho}
                            disabled={isEchoLoading}
                            className={`${isPlayingEcho ? 'bg-warning-500' : 'bg-base-900'} text-white dark:bg-base-100 dark:text-base-900 font-black py-3 px-4 rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-2`}
                        >
                            {isEchoLoading ? (
                                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : isPlayingEcho ? (
                                t('insight.stop_echo')
                            ) : (
                                t('insight.listen_echo')
                            )}
                        </button>
                        <button 
                            onClick={() => navigate('/live-talk')}
                            className="bg-primary-500 text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-primary-500/20"
                        >
                            {t('insight.live_voice_chat')}
                        </button>
                    </div>
                </>
            ) : null}
        </section>
    );
};

export default memo(SponsorInsightCard);
