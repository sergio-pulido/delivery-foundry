'use client';

import { Grid, Col, Card, Title, DonutChart } from '@tremor/react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import ClientsTable from '@/components/dashboard/ClientsTable';
import { formatCurrency } from '@/lib/utils';

// Sample data for the dashboard
const revenueData = [
  { date: 'Jan', Revenue: 45000, Expenses: 30000, Profit: 15000 },
  { date: 'Feb', Revenue: 53000, Expenses: 35000, Profit: 18000 },
  { date: 'Mar', Revenue: 63000, Expenses: 42000, Profit: 21000 },
  { date: 'Apr', Revenue: 59000, Expenses: 40000, Profit: 19000 },
  { date: 'May', Revenue: 75000, Expenses: 48000, Profit: 27000 },
  { date: 'Jun', Revenue: 82000, Expenses: 52000, Profit: 30000 },
];

const clientStatData = [
  { date: 'Jan', value: 12 },
  { date: 'Feb', value: 14 },
  { date: 'Mar', value: 16 },
  { date: 'Apr', value: 15 },
  { date: 'May', value: 18 },
  { date: 'Jun', value: 20 },
];

const revenueStatData = [
  { date: 'Jan', value: 45000 },
  { date: 'Feb', value: 53000 },
  { date: 'Mar', value: 63000 },
  { date: 'Apr', value: 59000 },
  { date: 'May', value: 75000 },
  { date: 'Jun', value: 82000 },
];

const contractsStatData = [
  { date: 'Jan', value: 10 },
  { date: 'Feb', value: 12 },
  { date: 'Mar', value: 15 },
  { date: 'Apr', value: 14 },
  { date: 'May', value: 18 },
  { date: 'Jun', value: 22 },
];

const taxLiabilityData = [
  { name: 'Federal', value: 25000 },
  { name: 'State', value: 12000 },
  { name: 'Local', value: 3000 },
  { name: 'Payroll', value: 15000 },
];

const clients = [
  { id: '1', name: 'Acme Inc.', status: 'active' as const, revenue: 120000, growth: 12, contracts: 3 },
  { id: '2', name: 'Beta Corp.', status: 'active' as const, revenue: 95000, growth: 8, contracts: 2 },
  { id: '3', name: 'Gamma Tech', status: 'pending' as const, revenue: 70000, growth: 15, contracts: 1 },
  { id: '4', name: 'Delta Systems', status: 'active' as const, revenue: 110000, growth: -3, contracts: 2 },
  { id: '5', name: 'Epsilon AI', status: 'inactive' as const, revenue: 45000, growth: -8, contracts: 1 },
];

export default function Home() {
  const currentRevenue = revenueData[revenueData.length - 1].Revenue;
  const previousRevenue = revenueData[revenueData.length - 2].Revenue;
  const revenueDelta = ((currentRevenue - previousRevenue) / previousRevenue) * 100;

  const currentClients = clientStatData[clientStatData.length - 1].value;
  const previousClients = clientStatData[clientStatData.length - 2].value;
  const clientsDelta = ((currentClients - previousClients) / previousClients) * 100;

  const currentContracts = contractsStatData[contractsStatData.length - 1].value;
  const previousContracts = contractsStatData[contractsStatData.length - 2].value;
  const contractsDelta = ((currentContracts - previousContracts) / previousContracts) * 100;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Financial Dashboard</h1>
        
        {/* Stats */}
        <Grid numItemsLg={4} numItemsMd={2} numItems={1} className="gap-6">
          <StatCard
            title="Monthly Revenue"
            metric={formatCurrency(currentRevenue)}
            metricPrev={formatCurrency(previousRevenue)}
            percentageChange={revenueDelta}
            data={revenueStatData}
            color="blue"
          />
          <StatCard
            title="Total Clients"
            metric={currentClients.toString()}
            metricPrev={previousClients.toString()}
            percentageChange={clientsDelta}
            data={clientStatData}
            color="indigo"
          />
          <StatCard
            title="Active Contracts"
            metric={currentContracts.toString()}
            metricPrev={previousContracts.toString()}
            percentageChange={contractsDelta}
            data={contractsStatData}
            color="emerald"
          />
          <StatCard
            title="Profit Margin"
            metric="36.6%"
            metricPrev="34.8%"
            percentageChange={1.8}
            color="amber"
          />
        </Grid>
        
        {/* Charts */}
        <Grid numItemsLg={3} numItemsMd={2} numItems={1} className="gap-6">
          <Col numColSpanLg={2}>
            <RevenueChart 
              data={revenueData} 
              title="Revenue Overview"
              subtitle="Monthly revenue, expenses and profit"
            />
          </Col>
          <Card>
            <Title>Tax Liability Breakdown</Title>
            <DonutChart
              className="mt-6 h-60"
              data={taxLiabilityData}
              category="value"
              index="name"
              valueFormatter={(value) => formatCurrency(value)}
              colors={['indigo', 'violet', 'amber', 'rose']}
            />
          </Card>
        </Grid>
        
        {/* Client Table */}
        <ClientsTable clients={clients} title="Top Clients" />
      </div>
    </DashboardLayout>
  );
} 