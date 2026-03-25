import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function TrendChart({ history }: { history: any[] }) {
  // We need to group the history by week and calculate the average success rate per week
  const groupedData = history.reduce((acc: any, item: any) => {
    if (!acc[item.weekEnding]) {
      acc[item.weekEnding] = { date: item.weekEnding, total: 0, count: 0 };
    }
    // Calculate success for this specific habit in that week
    const days = [item.monday, item.tuesday, item.wednesday, item.thursday, item.friday, item.saturday, item.sunday];
    const score = (days.filter(Boolean).length / 7) * 100;
    
    acc[item.weekEnding].total += score;
    acc[item.weekEnding].count += 1;
    return acc;
  }, {});

  const chartData = Object.values(groupedData)
    .map((week: any) => ({
      name: week.date.split('-').slice(1).join('/'), // Simplifies "2026-03-22" to "03/22"
      percent: Math.round(week.total / week.count),
    }))
    .reverse(); // Show oldest to newest

  return (
    <div className="h-[300px] w-full p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Monthly Trend (% Success)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
          <YAxis domain={[0, 100]} hide />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="percent" 
            stroke="#10b981" // Emerald Green for growth
            strokeWidth={3} 
            dot={{ r: 4, fill: '#10b981' }} 
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}