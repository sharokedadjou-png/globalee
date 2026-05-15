import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function TradingLiveChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.6} />
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="4 4" stroke="#334155" vertical={false} />
        <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
        <Tooltip contentStyle={{ background: '#02040f', border: '1px solid rgba(148,163,184,0.18)', borderRadius: 18, color: '#e2e8f0' }} />
        <Area type="monotone" dataKey="value" stroke="#facc15" strokeWidth={3} fill="url(#goldGradient)" activeDot={{ r: 6, stroke: '#fbbf24', strokeWidth: 3, fill: '#02040f' }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
