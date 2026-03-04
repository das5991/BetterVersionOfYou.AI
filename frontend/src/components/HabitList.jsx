import React, { useState } from 'react';
import { format, subDays, startOfDay } from 'date-fns';
import { Check, X, Trash2, CalendarCheck } from 'lucide-react';

const HabitList = ({ habits, onToggleLog, onDelete, dateOffset = 0 }) => {
    // dateOffset: 0 for today, 1 for yesterday, etc.
    const targetDate = startOfDay(subDays(new Date(), dateOffset));
    const dateStr = format(targetDate, 'yyyy-MM-dd'); // send this back for DB query

    if (habits.length === 0) {
        return (
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-500 mb-4">
                    <CalendarCheck size={28} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">No habits yet</h3>
                <p className="mt-1 text-gray-500">Create a habit to start tracking your progress.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-50">
                {habits.map((habit) => {
                    // Check if habit was completed on target date using logs context.
                    // Since we need logs, Dashboard will provide a 'completedToday' prop derived from logs.
                    // For simplicity, let's pass down a `completed` boolean property computed in the parent for this specific targetDate
                    const isCompleted = habit.isCompleted; // Injected from parent

                    return (
                        <div key={habit._id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-gray-50/50 transition-colors group">
                            <div className="flex items-center gap-4 flex-1 min-w-0">
                                <button
                                    onClick={() => onToggleLog(habit._id, !isCompleted, dateStr)}
                                    className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 ${isCompleted
                                            ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30 scale-105'
                                            : 'bg-gray-100 text-gray-400 hover:bg-gray-200 my-1'
                                        }`}
                                >
                                    {isCompleted ? <Check size={24} strokeWidth={3} /> : <div className="w-4 h-4 rounded-full border-2 border-gray-300 group-hover:border-gray-400" />}
                                </button>
                                <div className="flex-1 min-w-0 pr-4">
                                    <h4 className={`text-base font-bold truncate transition-colors ${isCompleted ? 'text-gray-900 line-through decoration-gray-300' : 'text-gray-900'}`}>
                                        {habit.name}
                                    </h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                                            {habit.targetFrequency}x / week
                                        </span>
                                        {habit.description && (
                                            <p className="text-xs text-gray-500 truncate hidden sm:block">{habit.description}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => onDelete(habit._id)}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                                    aria-label="Delete habit"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HabitList;
