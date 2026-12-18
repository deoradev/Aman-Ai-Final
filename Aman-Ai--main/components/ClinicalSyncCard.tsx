import React, { useState, memo } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { getClinicalDoctorReport } from '../services/geminiService';
import { MoodEntry, JournalEntry, DoctorReport } from '../types';
import SimpleMarkdownRenderer from './SimpleMarkdownRenderer';
import ModalShell from './ModalShell';

interface ClinicalSyncCardProps {
    moods: MoodEntry[];
    journals: JournalEntry[];
    programName: string;
}

const ClinicalSyncCard: React.FC<ClinicalSyncCardProps> = ({ moods, journals, programName }) => {
    const { t, language } = useLocalization();
    const [report, setReport] = useState<DoctorReport | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [hasError, setHasError] = useState(false);

    const generateReport = async () => {
        setIsLoading(true);
        setHasError(false);
        try {
            const data = await getClinicalDoctorReport(moods, journals, programName, language);
            setReport(data);
            setIsOpen(true);
        } catch (error) {
            console.error(error);
            setHasError(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="aman-card p-8 rounded-[2.5rem] shadow-soft border border-white/40 dark:border-base-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
                <div className="bg-primary-500/10 text-primary-600 dark:text-primary-400 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                    {t('clinical.badge')}
                </div>
            </div>
            
            <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-primary-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <div>
                    <h2 className="text-xl font-black text-base-900 dark:text-white uppercase tracking-tight">{t('clinical.title')}</h2>
                    <p className="text-sm text-base-500 dark:text-base-400">{t('clinical.subtitle')}</p>
                </div>
            </div>

            {hasError && !report && (
                <p className="text-sm text-warning-600 dark:text-warning-400 mb-4 text-center">{t('ai.error_retry')}</p>
            )}
            {!report ? (
                <button 
                    onClick={generateReport}
                    disabled={isLoading}
                    className="w-full bg-base-900 text-white dark:bg-base-100 dark:text-base-900 font-black py-4 rounded-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-base-900/30 dark:border-t-base-900 rounded-full animate-spin" />
                     ) : hasError ? t('common.retry') : t('clinical.prepare_button')}
                </button>
            ) : (
                <button 
                    onClick={() => setIsOpen(true)}
                    className="w-full border-2 border-primary-500 text-primary-600 dark:text-primary-400 font-black py-4 rounded-2xl hover:bg-primary-500 hover:text-white transition-all"
                >
                    {t('clinical.view_button')}
                </button>
            )}

            {isOpen && report && (
                <ModalShell onClose={() => setIsOpen(false)} zClass="z-[200]" backdropClass="bg-base-900/90 backdrop-blur-md" panelClassName="bg-white dark:bg-base-800 max-w-2xl rounded-[3rem] flex flex-col shadow-2xl">
                        <div className="p-8 border-b border-base-100 dark:border-base-700 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-black text-base-900 dark:text-white">{t('clinical.report_title')}</h3>
                                <p className="text-xs font-bold text-primary-500 uppercase tracking-widest mt-1">{t('clinical.report_subtitle')}</p>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 bg-base-100 dark:bg-base-700 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-8 overflow-y-auto space-y-8">
                            <section>
                                <h4 className="text-[10px] font-black uppercase text-base-400 tracking-[0.2em] mb-3">{t('clinical.situation_heading')}</h4>
                                <p className="text-base text-base-800 dark:text-base-200 leading-relaxed">{report.summary}</p>
                            </section>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <section>
                                    <h4 className="text-[10px] font-black uppercase text-base-400 tracking-[0.2em] mb-3">{t('clinical.triggers_heading')}</h4>
                                    <ul className="space-y-2">
                                        {report.topTriggers.map((trigger, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-base-700 dark:text-base-300">
                                                <span className="w-1.5 h-1.5 rounded-full bg-warning-500" /> {trigger}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                                <section>
                                    <h4 className="text-[10px] font-black uppercase text-base-400 tracking-[0.2em] mb-3">{t('clinical.positives_heading')}</h4>
                                    <ul className="space-y-2">
                                        {report.positives.map((p, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-base-700 dark:text-base-300">
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" /> {p}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            </div>

                            <section className="p-6 bg-base-50 dark:bg-base-950 rounded-3xl border border-base-200 dark:border-base-800">
                                <h4 className="text-[10px] font-black uppercase text-base-400 tracking-[0.2em] mb-3">{t('clinical.concerns_heading')}</h4>
                                <ul className="space-y-2">
                                    {report.concerns.map((c, i) => (
                                        <li key={i} className="text-sm font-bold text-base-800 dark:text-base-200">• {c}</li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                        <div className="p-8 bg-base-100 dark:bg-base-950/50 text-center">
                            <p className="text-[9px] font-bold text-base-500 uppercase tracking-widest">{t('clinical.footer')}</p>
                        </div>
                </ModalShell>
            )}
        </section>
    );
};

export default memo(ClinicalSyncCard);