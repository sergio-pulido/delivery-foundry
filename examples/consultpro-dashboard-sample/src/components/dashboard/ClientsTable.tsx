'use client';

import {
  Card,
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  Badge,
  BadgeDelta,
  Text,
  Title
} from '@tremor/react';
import { formatCurrency } from '@/lib/utils';

interface Client {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'inactive';
  revenue: number;
  growth: number;
  contracts: number;
}

interface ClientsTableProps {
  clients: Client[];
  title: string;
}

export default function ClientsTable({ clients, title }: ClientsTableProps) {
  return (
    <Card>
      <Title>{title}</Title>
      <Table className="mt-5">
        <TableHead>
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Revenue</TableHeaderCell>
            <TableHeaderCell>Growth</TableHeaderCell>
            <TableHeaderCell>Contracts</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clients.map((client) => (
            <TableRow key={client.id}>
              <TableCell>{client.name}</TableCell>
              <TableCell>
                <Badge
                  color={
                    client.status === 'active'
                      ? 'emerald'
                      : client.status === 'pending'
                      ? 'amber'
                      : 'rose'
                  }
                >
                  {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                </Badge>
              </TableCell>
              <TableCell>{formatCurrency(client.revenue)}</TableCell>
              <TableCell>
                <BadgeDelta
                  deltaType={client.growth > 0 ? 'increase' : 'decrease'}
                  isIncreasePositive={true}
                >
                  {client.growth > 0 ? '+' : ''}{client.growth}%
                </BadgeDelta>
              </TableCell>
              <TableCell>
                <Text>{client.contracts}</Text>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
} 