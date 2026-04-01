'use client';

import { Card, Metric, Text, Flex, AreaChart } from '@tremor/react';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

interface StatCardProps {
  title: string;
  metric: string;
  metricPrev?: string;
  percentageChange?: number;
  data?: Array<{
    date: string;
    value: number;
  }>;
  color?: 'emerald' | 'rose' | 'blue' | 'amber' | 'indigo' | 'violet';
}

export default function StatCard({
  title,
  metric,
  metricPrev,
  percentageChange,
  data,
  color = 'blue'
}: StatCardProps) {
  const isPositive = (percentageChange || 0) >= 0;
  
  return (
    <Card className="p-4 h-full">
      <Text className="text-gray-500">{title}</Text>
      <Metric className="mt-1">{metric}</Metric>
      
      {percentageChange !== undefined && (
        <Flex className="mt-2 items-center">
          <Text className="text-sm text-gray-500">vs. {metricPrev}</Text>
          <Flex className="ml-2 items-center gap-1">
            {isPositive ? (
              <ArrowUpIcon className="h-4 w-4 text-emerald-500" />
            ) : (
              <ArrowDownIcon className="h-4 w-4 text-rose-500" />
            )}
            <Text className={`text-sm ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
              {Math.abs(percentageChange).toFixed(1)}%
            </Text>
          </Flex>
        </Flex>
      )}
      
      {data && (
        <div className="mt-4 h-16">
          <AreaChart
            data={data}
            index="date"
            categories={["value"]}
            colors={[color]}
            showLegend={false}
            showGridLines={false}
            showYAxis={false}
            showXAxis={false}
            autoMinValue={true}
          />
        </div>
      )}
    </Card>
  );
} 