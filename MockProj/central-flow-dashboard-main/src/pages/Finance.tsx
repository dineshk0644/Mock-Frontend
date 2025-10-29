import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const monthlyData = [
  { name: 'Jan', revenue: 45000, expenses: 32000, profit: 13000 },
  { name: 'Feb', revenue: 52000, expenses: 35000, profit: 17000 },
  { name: 'Mar', revenue: 48000, expenses: 33000, profit: 15000 },
  { name: 'Apr', revenue: 61000, expenses: 38000, profit: 23000 },
  { name: 'May', revenue: 55000, expenses: 36000, profit: 19000 },
  { name: 'Jun', revenue: 67000, expenses: 40000, profit: 27000 },
];

const recentTransactions = [
  { id: 1, description: 'Client Payment - ABC Corp', amount: 15000, type: 'income', date: '2024-01-15', status: 'Completed' },
  { id: 2, description: 'Office Rent', amount: -5000, type: 'expense', date: '2024-01-14', status: 'Completed' },
  { id: 3, description: 'Software Licenses', amount: -2500, type: 'expense', date: '2024-01-13', status: 'Completed' },
  { id: 4, description: 'Consulting Services', amount: 8000, type: 'income', date: '2024-01-12', status: 'Pending' },
  { id: 5, description: 'Marketing Campaign', amount: -3500, type: 'expense', date: '2024-01-11', status: 'Completed' },
];

const Finance = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold">Finance Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Track revenue, expenses, and financial metrics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value="$328,000"
            change="+15.2% from last period"
            changeType="positive"
            icon={DollarSign}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Total Expenses"
            value="$214,000"
            change="+8.1% from last period"
            changeType="negative"
            icon={TrendingDown}
            iconColor="bg-red-500"
          />
          <StatCard
            title="Net Profit"
            value="$114,000"
            change="+32.4% from last period"
            changeType="positive"
            icon={TrendingUp}
            iconColor="gradient-primary"
          />
          <StatCard
            title="Available Balance"
            value="$456,780"
            change="Updated 2 hours ago"
            changeType="neutral"
            icon={Wallet}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Financial Chart */}
        <ChartCard
          title="Financial Overview"
          data={monthlyData}
          type="bar"
          dataKeys={[
            { key: 'revenue', color: 'hsl(var(--primary))', name: 'Revenue' },
            { key: 'expenses', color: 'hsl(var(--destructive))', name: 'Expenses' },
            { key: 'profit', color: 'hsl(142 76% 36%)', name: 'Profit' }
          ]}
        />

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.description}</TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>
                        <Badge variant={transaction.type === 'income' ? 'default' : 'secondary'}>
                          {transaction.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={transaction.status === 'Completed' ? 'default' : 'outline'}>
                          {transaction.status}
                        </Badge>
                      </TableCell>
                      <TableCell className={`text-right font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${Math.abs(transaction.amount).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Finance;
