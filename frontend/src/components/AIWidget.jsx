import React from 'react';
import { Sparkles, Activity, RefreshCw } from 'lucide-react';

const AIWidget = ({ aiData, loading, onAnalyze }) => {
    return (
        <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-5 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-blue-400 opacity-10 blur-2xl"></div>

            <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/5">
                            <Sparkles className="w-6 h-6 text-blue-300" />
                        </div>
                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">AI Wellness Coach</h2>
                            <p className="text-indigo-200 text-sm mt-0.5">Powered by Google Gemini</p>
                        </div>
                    </div>

                    <button
                        onClick={onAnalyze}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 transition-all rounded-xl px-4 py-2.5 text-sm font-semibold backdrop-blur-md disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {loading ? (
                            <RefreshCw className="w-4 h-4 animate-spin text-blue-200" />
                        ) : (
                            <Activity className="w-4 h-4 text-blue-200 group-hover:scale-110 transition-transform" />
                        )}
                        {loading ? 'Analyzing...' : 'Analyze My Week'}
                    </button>
                </div>

                {aiData ? (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
                        <div className="flex items-end gap-3">
                            <div className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100">
                                {aiData.score}
                            </div>
                            <div className="text-xl font-medium text-indigo-300 mb-1">/ 100</div>
                        </div>

                        <div className="bg-black/20 rounded-2xl p-5 border border-white/5 backdrop-blur-md">
                            <h3 className="text-sm font-semibold text-blue-200 uppercase tracking-wider mb-2">Coach's Insight</h3>
                            <p className="text-indigo-50 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                                {aiData.aiFeedback}
                            </p>
                        </div>

                        {aiData.analysis && aiData.analysis.length > 0 && (
                            <div className="bg-black/20 rounded-2xl p-5 border border-white/5 backdrop-blur-md">
                                <h3 className="text-sm font-semibold text-blue-200 uppercase tracking-wider mb-3">Habit Breakdown</h3>
                                <div className="space-y-3">
                                    {aiData?.analysis?.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center">
                                            <span className="text-sm text-indigo-100">{item.name}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm font-mono text-indigo-300">{item.completed}/{item.expected}</span>
                                                <span className={`text-xs px-2 py-1 rounded-md font-medium ${item.status === 'On Track' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="py-8 text-center animate-in fade-in duration-500">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4 border border-white/10">
                            <Sparkles className="w-8 h-8 text-indigo-300 opacity-50" />
                        </div>
                        <h3 className="text-lg font-medium text-indigo-100 mb-2">Ready for your weekly review?</h3>
                        <p className="text-indigo-300/80 text-sm max-w-sm mx-auto">
                            Click "Analyze My Week" to generate a personalized health score and actionable feedback based on your recent habit logs.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIWidget;
