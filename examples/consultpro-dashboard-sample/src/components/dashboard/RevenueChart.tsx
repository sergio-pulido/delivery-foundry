'use client';

import { Card, Title, AreaChart, Color } from '@tremor/react';

interface DataPoint {
  date: string;
  Revenue: number;
  Expenses: number;
  Profit: number;
}

interface RevenueChartProps {
  data: DataPoint[];
  title: string;
  subtitle?: string;
  colors?: Color[];
}

export default function RevenueChart({
  data,
  title,
  subtitle,
  colors = ['indigo', 'rose', 'emerald']
}: RevenueChartProps) {
  return (
    <Card>
      <Title>{title}</Title>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      <AreaChart
        className="mt-4 h-72"
        data={data}
        index="date"
        categories={['Revenue', 'Expenses', 'Profit']}
        colors={colors}
        valueFormatter={(value) => `$${value.toLocaleString()}`}
        showLegend
        showGridLines
        yAxisWidth={60}
      />
    </Card>
  );
} 