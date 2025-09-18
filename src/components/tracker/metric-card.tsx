
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';

type MetricCardProps = {
  metric: string;
  icon: React.ReactNode;
  data: {
    value: number;
    goal?: number;
    unit: string;
    history: number[];
  };
};

export function MetricCard({ metric, icon, data }: MetricCardProps) {
  const chartData = data.history.map((val, i) => ({ name: `Day ${i + 1}`, value: val }));

  return (
    <motion.div whileHover={{ y: -5, scale: 1.02 }} className="h-full">
      <Card className="h-full cursor-pointer transition-shadow hover:shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium capitalize">{metric}</CardTitle>
          <div className="text-primary">{icon}</div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {data.value.toLocaleString()} <span className="text-sm text-muted-foreground">{data.unit}</span>
          </div>
          {data.goal && (
            <p className="text-xs text-muted-foreground">Goal: {data.goal.toLocaleString()} {data.unit}</p>
          )}
          <div className="h-20 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                 <defs>
                  <linearGradient id={`color-${metric}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip
                  cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, fill: 'transparent' }}
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    borderRadius: 'var(--radius)',
                    border: '1px solid hsl(var(--border))',
                    fontSize: '12px',
                    padding: '4px 8px'
                  }}
                  labelFormatter={() => ''}
                  formatter={(value) => [`${value} ${data.unit}`, null]}
                />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill={`url(#color-${metric})`} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
