import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function WeeklyChart({ habits }: { habits: any[] }) {
  // 1. Transform the data: Count how many tasks are 'true' for each day
  const data = [
    { day: 'Mon', count: habits?.filter(h => h.monday).length || 0 },
    { day: 'Tue', count: habits?.filter(h => h.tuesday).length || 0 },
    { day: 'Wed', count: habits?.filter(h => h.wednesday).length || 0 },
    { day: 'Thu', count: habits?.filter(h => h.thursday).length || 0 },
    { day: 'Fri', count: habits?.filter(h => h.friday).length || 0 },
    { day: 'Sat', count: habits?.filter(h => h.saturday).length || 0 },
    { day: 'Sun', count: habits?.filter(h => h.sunday).length || 0 },
  ];

  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

  return (
    <div className="h-[300px] w-full mt-8 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Weekly Activity</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="day" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }}
          />
          <YAxis hide />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === todayIndex ? '#2563eb' : '#cbd5e1'} 
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}