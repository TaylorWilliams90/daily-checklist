'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, RefreshCcw, LayoutDashboard } from "lucide-react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { WeeklyChart } from '@/components/weeklyChart';
import { TrendChart } from '@/components/trendChart';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function WeeklyTracker() {
  const habits = useQuery(api.habits.get);
  const history = useQuery(api.habits.getHistory);
  
  const addHabit = useMutation(api.habits.add);
  const toggleDay = useMutation(api.habits.toggleDay);
  const deleteHabit = useMutation(api.habits.remove);
  const archiveWeek = useMutation(api.habits.archive_week);

  const [newHabit, setNewHabit] = useState('');

  const todayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date()).toLowerCase();

  const handleAdd = async () => {
    if (!newHabit.trim()) return;
    await addHabit({ text: newHabit });
    setNewHabit('');
  };

  const handleArchive = async () => {
    if (confirm("Archive last week's data and start a fresh week?")) {
      await archiveWeek();
    }
  };

  // Calculation for the percentage
  const completionPercentage = habits && habits.length > 0 
    ? Math.round((habits.reduce((acc, h) => 
        acc + [h.monday, h.tuesday, h.wednesday, h.thursday, h.friday, h.saturday, h.sunday].filter(Boolean).length, 0) / (habits.length * 7)) * 100) 
    : 0;

  return (
    <main className="p-4 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* HEADER SECTION: Responsive Stack */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <LayoutDashboard className="text-blue-600" />
              Weekly Progress
            </h1>
            <p className="text-sm text-slate-500 italic">Tracking from Saratoga Springs, UT</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button 
              variant="outline" 
              onClick={handleArchive}
              className="text-blue-600 border-blue-200 hover:bg-blue-50 flex-1 md:flex-none"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Archive Week
            </Button>
            
            <div className="flex gap-2 w-full md:w-auto">
              <Input 
                placeholder="Add new task..." 
                value={newHabit}
                onChange={(e) => setNewHabit(e.target.value)}
                className="bg-slate-50 border-slate-200"
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              />
              <Button onClick={handleAdd} size="icon" className="shrink-0">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* MAIN TABLE CARD */}
        <Card className="shadow-md border-slate-200 overflow-hidden">
          <CardContent className="p-0"> {/* Removed padding for better mobile scroll */}
            <div className="overflow-x-auto overflow-y-hidden">
              <table className="w-full border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="text-left p-4 font-semibold w-64">Task</th>
                    {DAYS.map(day => (
                      <th key={day} className={`p-4 font-semibold text-center ${day === todayName ? 'text-blue-600' : ''}`}>
                        {day.slice(0, 3)}
                      </th>
                    ))}
                    <th className="p-4 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {habits?.map((habit) => (
                    <tr key={habit._id} className="hover:bg-blue-50/30 transition-colors group">
                      <td className="p-4 font-medium text-slate-700 truncate max-w-[200px]">{habit.text}</td>
                      {DAYS.map(day => (
                        <td key={day} className={`p-4 text-center ${day === todayName ? 'bg-blue-50/50' : ''}`}>
                          <div className="flex items-center justify-center">
                            <Checkbox 
                              checked={(habit as any)[day]} 
                              onCheckedChange={(val) => toggleDay({ id: habit._id, day, completed: !!val })} 
                            />
                          </div>
                        </td>
                      ))}
                      <td className="p-4">
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-all"
                          onClick={() => confirm("Delete this task?") && deleteHabit({ id: habit._id })}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* DATA VISUALIZATION GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Chart */}
          <div className="lg:col-span-8">
            <WeeklyChart habits={habits || []} />
          </div>

          {/* Stat Box */}
          <Card className="lg:col-span-4 p-8 flex flex-col justify-center items-center bg-blue-600 text-white relative overflow-hidden">
            <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <p className="text-blue-100 text-sm font-medium uppercase tracking-widest">Total Weekly Score</p>
            <h2 className="text-7xl font-black mt-2">{completionPercentage}%</h2>
            <div className="w-full bg-blue-800 h-2 rounded-full mt-6">
              <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${completionPercentage}%` }} />
            </div>
          </Card>

          {/* Trend Chart (Full Width) */}
          <div className="lg:col-span-12">
            <TrendChart history={history || []} />
          </div>
        </div>

      </div>
    </main>
  );
}