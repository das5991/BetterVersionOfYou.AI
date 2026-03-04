import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { format } from 'date-fns';
import { LogOut, Plus, Activity, HeartPulse, Droplets, Moon, Dumbbell, Printer } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [summaryData, setSummaryData] = useState(null);
    const [historyData, setHistoryData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [summaryRes, allRes] = await Promise.all([
                api.get('/habit/weekly-summary'),
                api.get('/habit/all')
            ]);
            setSummaryData(summaryRes.data);

            // Format history data for charts (last 7 days)
            const today = new Date();
            const last7Days = [];
            for (let i = 6; i >= 0; i--) {
                const d = new Date(today);
                d.setDate(d.getDate() - i);
                const dateStr = format(d, 'yyyy-MM-dd');

                // Find entry
                const entry = allRes.data.find(e => format(new Date(e.date), 'yyyy-MM-dd') === dateStr);

                last7Days.push({
                    name: format(d, 'EEE'), // Mon, Tue
                    sleepHours: entry?.sleepHours || 0,
                    waterLiters: entry?.waterLiters || 0,
                    steps: entry?.steps || 0,
                    workoutMinutes: entry?.workoutMinutes || 0,
                    meditationMinutes: entry?.meditationMinutes || 0
                });
            }
            setHistoryData(last7Days);

        } catch (err) {
            console.error("Error fetching dashboard data", err);
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score) => {
        if (score > 80) return 'text-green-600 bg-green-50 border-green-200';
        if (score >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        return 'text-red-600 bg-red-50 border-red-200';
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-pulse text-xl text-gray-500">Loading your wellness data...</div></div>;
    }

    const todayEntry = historyData[historyData.length - 1]; // The current day from chart data

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm print:hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-blue-600 p-1.5 rounded-lg">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <h1 className="text-xl font-black tracking-tight text-gray-900">BetterVersionOfYou.AI</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-sm font-medium transition-colors"
                        >
                            <Printer className="w-4 h-4" /> <span className="hidden sm:inline">Generate Weekly Report</span>
                        </button>
                        <button
                            onClick={() => navigate('/add-habit')}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                        >
                            <Plus className="w-4 h-4" /> Add Log
                        </button>
                        <div className="h-6 w-px bg-gray-200 mx-1 hidden sm:block"></div>
                        <span className="text-sm font-medium text-gray-600 hidden sm:block">Hi, {user?.name}</span>
                        <button
                            onClick={logout}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors group"
                            title="Sign out"
                        >
                            <LogOut className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8 print:mt-4">

                <div className="hidden print:block mb-8 text-center border-b pb-4">
                    <h1 className="text-3xl font-black text-gray-900">BetterVersionOfYou.AI</h1>
                    <h2 className="text-xl text-gray-600 mt-2">Weekly Wellness Report - {format(new Date(), 'MMMM d, yyyy')}</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Scores & AI */}
                    <div className="lg:col-span-1 space-y-8">
                        {/* Health Score */}
                        <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <HeartPulse className="w-5 h-5 text-rose-500" /> Health Score
                            </h2>
                            <div className="flex flex-col items-center justify-center py-6">
                                <div className={`text-6xl font-black align-middle flex items-center justify-center size-32 rounded-full border-4 ${summaryData ? getScoreColor(summaryData.healthScore).split(' ')[2] : ''} ${summaryData ? getScoreColor(summaryData.healthScore).split(' ')[1] : ''} ${summaryData ? getScoreColor(summaryData.healthScore).split(' ')[0] : ''}`}>
                                    {summaryData?.healthScore || 0}
                                </div>
                                <p className="text-sm font-medium text-gray-500 mt-4">Out of 100 points</p>
                            </div>

                            {summaryData?.warnings?.length > 0 && (
                                <div className="mt-4 p-4 bg-orange-50 border border-orange-100 rounded-xl">
                                    <h4 className="text-sm font-bold text-orange-800 mb-2">Areas to Improve:</h4>
                                    <ul className="text-xs text-orange-700 space-y-1 list-disc list-inside">
                                        {summaryData.warnings.map((w, i) => <li key={i}>{w}</li>)}
                                    </ul>
                                </div>
                            )}
                        </section>

                        {/* AI Insight */}
                        <section className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden">
                            <div className="absolute -right-6 -top-6 text-indigo-100/50">
                                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"></path>
                                </svg>
                            </div>
                            <h2 className="text-lg font-bold text-indigo-900 mb-4 relative z-10 flex items-center gap-2">
                                AI Wellness Insight
                            </h2>
                            <div className="relative z-10 text-sm leading-relaxed text-indigo-800 whitespace-pre-wrap font-medium">
                                {summaryData?.geminiInsight || "Generating insight..."}
                            </div>
                        </section>
                    </div>

                    {/* Right Columns: Metrics & Logs */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Summary & Today Cards */}
                        <section>
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Habit Averages & Today</h2>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                <MetricCard
                                    icon={<Moon className="w-5 h-5 text-indigo-500" />}
                                    title="Sleep"
                                    avg={summaryData?.weeklyAverage?.sleepHours + 'h'}
                                    today={todayEntry?.sleepHours + 'h'}
                                    color="bg-indigo-50 border-indigo-100"
                                />
                                <MetricCard
                                    icon={<Droplets className="w-5 h-5 text-cyan-500" />}
                                    title="Water"
                                    avg={summaryData?.weeklyAverage?.waterLiters + 'L'}
                                    today={todayEntry?.waterLiters + 'L'}
                                    color="bg-cyan-50 border-cyan-100"
                                />
                                <MetricCard
                                    icon={<Activity className="w-5 h-5 text-emerald-500" />}
                                    title="Steps"
                                    avg={summaryData?.weeklyAverage?.steps}
                                    today={todayEntry?.steps}
                                    color="bg-emerald-50 border-emerald-100"
                                />
                                <MetricCard
                                    icon={<Dumbbell className="w-5 h-5 text-orange-500" />}
                                    title="Workout"
                                    avg={summaryData?.weeklyAverage?.workoutMinutes + 'm'}
                                    today={todayEntry?.workoutMinutes + 'm'}
                                    color="bg-orange-50 border-orange-100"
                                />
                                <MetricCard
                                    icon={<HeartPulse className="w-5 h-5 text-rose-500" />}
                                    title="Meditation"
                                    avg={summaryData?.weeklyAverage?.meditationMinutes + 'm'}
                                    today={todayEntry?.meditationMinutes + 'm'}
                                    color="bg-rose-50 border-rose-100"
                                />
                            </div>
                        </section>

                        {/* Charts */}
                        <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm print:break-inside-avoid">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">7-Day Trends</h2>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={historyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                        <YAxis yAxisId="left" orientation="left" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Legend wrapperStyle={{ paddingTop: '20px' }} />

                                        <Line yAxisId="left" type="monotone" dataKey="sleepHours" name="Sleep (Hrs)" stroke="#6366F1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                        <Line yAxisId="left" type="monotone" dataKey="waterLiters" name="Water (Liters)" stroke="#06B6D4" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                        <Line yAxisId="right" type="monotone" dataKey="steps" name="Steps" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </section>

                    </div>
                </div>

                <style>{`
                    @media print {
                        body { background: white; }
                        .print\\:hidden { display: none !important; }
                        .print\\:block { display: block !important; }
                        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    }
                `}</style>
            </main>
        </div>
    );
};

const MetricCard = ({ icon, title, avg, today, color }) => (
    <div className={`p-4 rounded-xl border ${color}`}>
        <div className="flex items-center gap-2 mb-3">
            <div className="bg-white p-1.5 rounded-lg shadow-sm">
                {icon}
            </div>
            <span className="font-semibold text-gray-800 text-sm">{title}</span>
        </div>
        <div className="space-y-1">
            <div className="flex justify-between items-end">
                <span className="text-xs text-gray-500 font-medium tracking-wide uppercase">Weekly Avg</span>
                <span className="font-bold text-gray-900">{avg}</span>
            </div>
            <div className="flex justify-between items-end">
                <span className="text-xs text-gray-500 font-medium tracking-wide uppercase">Today</span>
                <span className="font-bold text-gray-900">{today}</span>
            </div>
        </div>
    </div>
);

export default Dashboard;
