import React from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ChartDataPoint {
  month: string;
  income: number;
  growth: number;
  previousIncome?: number;
  target?: number;
}

interface EnhancedChartProps {
  data: ChartDataPoint[];
  title?: string;
  description?: string;
  className?: string;
  showTarget?: boolean;
  targetValue?: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-background/95 backdrop-blur-sm border border-border rounded-lg shadow-xl p-4 min-w-[200px]">
        <p className="font-semibold text-foreground mb-3 text-base">{label} 2024</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-sm shadow-sm"></div>
              <span className="text-sm text-muted-foreground">Revenue</span>
            </div>
            <span className="text-sm font-bold text-foreground">${data.income.toFixed(1)}k</span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 bg-emerald-500 rounded-full shadow-sm"></div>
              <span className="text-sm text-muted-foreground">Growth Rate</span>
            </div>
            <span className={`text-sm font-bold ${
              data.growth >= 0 ? 'text-emerald-600' : 'text-red-500'
            }`}>
              {data.growth >= 0 ? '+' : ''}{data.growth.toFixed(1)}%
            </span>
          </div>
          {data.previousIncome && (
            <div className="flex items-center justify-between gap-6 pt-2 mt-2 border-t border-border/50">
              <span className="text-xs text-muted-foreground">Previous Month</span>
              <span className="text-xs font-medium text-muted-foreground">${data.previousIncome.toFixed(1)}k</span>
            </div>
          )}
          {data.target && (
            <div className="flex items-center justify-between gap-6">
              <span className="text-xs text-muted-foreground">Target</span>
              <span className="text-xs font-medium text-blue-600">${data.target.toFixed(1)}k</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
};

const getBarColor = (value: number, index: number, data: ChartDataPoint[]) => {
  const maxValue = Math.max(...data.map(d => d.income));
  const minValue = Math.min(...data.map(d => d.income));
  const range = maxValue - minValue;
  const normalizedValue = (value - minValue) / range;
  
  // Create a gradient effect based on performance
  if (normalizedValue > 0.8) return 'hsl(var(--primary))';
  if (normalizedValue > 0.6) return 'hsl(220 14% 60%)';
  if (normalizedValue > 0.4) return 'hsl(220 14% 70%)';
  return 'hsl(220 14% 80%)';
};

export const EnhancedChart: React.FC<EnhancedChartProps> = ({
  data,
  title = "Revenue Analytics",
  description = "Monthly performance and growth trends",
  className,
  showTarget = false,
  targetValue = 60
}) => {
  const averageGrowth = data.reduce((sum, item) => sum + item.growth, 0) / data.length;
  const totalRevenue = data.reduce((sum, item) => sum + item.income, 0);
  const bestMonth = data.reduce((max, item) => item.income > max.income ? item : max);

  return (
    <Card className={cn("border-0 shadow-lg bg-gradient-to-br from-background to-muted/20", className)}>
      <CardContent className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-foreground">{title}</h3>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Avg: {averageGrowth >= 0 ? '+' : ''}{averageGrowth.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div className="h-72 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
              
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="hsl(var(--border))" 
                opacity={0.2}
                horizontal={true}
                vertical={false}
              />
              
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                dy={10}
              />
              
              <YAxis 
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => `$${value}k`}
                width={50}
              />
              
              <YAxis 
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => `${value}%`}
                width={50}
              />

              {showTarget && (
                <ReferenceLine 
                  yAxisId="left"
                  y={targetValue} 
                  stroke="#3b82f6" 
                  strokeDasharray="5 5" 
                  strokeWidth={2}
                  label={{ value: "Target", position: "insideTopRight" }}
                />
              )}
              
              <Tooltip content={<CustomTooltip />} />
              
              <Bar 
                yAxisId="left"
                dataKey="income" 
                fill="url(#barGradient)"
                radius={[8, 8, 0, 0]}
                maxBarSize={40}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={getBarColor(entry.income, index, data)}
                  />
                ))}
              </Bar>
              
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="growth" 
                stroke="url(#lineGradient)"
                strokeWidth={3}
                dot={{ 
                  fill: '#10b981', 
                  strokeWidth: 3, 
                  r: 6,
                  stroke: '#ffffff'
                }}
                activeDot={{ 
                  r: 8, 
                  stroke: '#10b981', 
                  strokeWidth: 3, 
                  fill: '#ffffff',
                  shadow: true
                }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Enhanced Legend and Stats */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-primary/80 to-primary/30 rounded-sm shadow-sm"></div>
                <span className="text-muted-foreground font-medium">Monthly Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full shadow-sm"></div>
                <span className="text-muted-foreground font-medium">Growth Rate</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Total Revenue</p>
              <p className="text-lg font-bold text-foreground">${totalRevenue.toFixed(1)}k</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Best Month</p>
              <p className="text-lg font-bold text-foreground">{bestMonth.month}</p>
              <p className="text-xs text-muted-foreground">${bestMonth.income.toFixed(1)}k</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Avg. Growth</p>
              <p className={`text-lg font-bold ${
                averageGrowth >= 0 ? 'text-emerald-600' : 'text-red-500'
              }`}>
                {averageGrowth >= 0 ? '+' : ''}{averageGrowth.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
