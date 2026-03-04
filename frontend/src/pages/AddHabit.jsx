import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { format } from 'date-fns';
import { ArrowLeft, Save } from 'lucide-react';

const AddHabit = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        date: format(new Date(), 'yyyy-MM-dd'),
        sleepHours: '',
        waterLiters: '',
        steps: '',
        workoutMinutes: '',
        meditationMinutes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // Convert to numbers
            const payload = {
                date: formData.date,
                sleepHours: Number(formData.sleepHours) || 0,
                waterLiters: Number(formData.waterLiters) || 0,
                steps: Number(formData.steps) || 0,
                workoutMinutes: Number(formData.workoutMinutes) || 0,
                meditationMinutes: Number(formData.meditationMinutes) || 0,
            };

            await api.post('/habit/add', payload);
            navigate('/');
        } catch (err) {
            console.error('Failed to log habits:', err);
            setError(err.response?.data?.message || 'Failed to log habits. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 mb-6">
                        <button
                            onClick={() => navigate('/')}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <h2 className="text-2xl font-bold text-gray-900">Log Daily Habits</h2>
                    </div>

                    {error && (
                        <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Sleep (Hours)</label>
                            <input
                                type="number"
                                step="0.5"
                                min="0"
                                name="sleepHours"
                                value={formData.sleepHours}
                                onChange={handleChange}
                                placeholder="e.g. 7.5"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Water (Liters)</label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                name="waterLiters"
                                value={formData.waterLiters}
                                onChange={handleChange}
                                placeholder="e.g. 2.5"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Steps</label>
                            <input
                                type="number"
                                min="0"
                                name="steps"
                                value={formData.steps}
                                onChange={handleChange}
                                placeholder="e.g. 8000"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Workout (Minutes)</label>
                            <input
                                type="number"
                                min="0"
                                name="workoutMinutes"
                                value={formData.workoutMinutes}
                                onChange={handleChange}
                                placeholder="e.g. 45"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Meditation (Minutes)</label>
                            <input
                                type="number"
                                min="0"
                                name="meditationMinutes"
                                value={formData.meditationMinutes}
                                onChange={handleChange}
                                placeholder="e.g. 15"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-6"
                        >
                            <Save className="w-5 h-5" />
                            {loading ? 'Saving...' : 'Save Entry'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddHabit;
