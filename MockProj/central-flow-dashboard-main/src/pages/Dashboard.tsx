import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { useAuthStore } from '@/store/authStore';
import { Users, DollarSign, TrendingUp, Activity } from 'lucide-react';

const revenueData = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
];

const salesData = [
  { name: 'Week 1', sales: 120 },
  { name: 'Week 2', sales: 180 },
  { name: 'Week 3', sales: 150 },
  { name: 'Week 4', sales: 220 },
];

const Dashboard = () => {
  const { user } = useAuthStore();

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your organization today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Employees"
            value="2,453"
            change="+12% from last month"
            changeType="positive"
            icon={Users}
            iconColor="gradient-primary"
          />
          <StatCard
            title="Revenue"
            value="$45,231"
            change="+20.1% from last month"
            changeType="positive"
            icon={DollarSign}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Sales"
            value="670"
            change="+8% from last month"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-purple-500"
          />
          <StatCard
            title="Active Projects"
            value="24"
            change="3 completed this week"
            changeType="neutral"
            icon={Activity}
            iconColor="bg-orange-500"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          <ChartCard
            title="Revenue Overview"
            data={revenueData}
            type="bar"
            dataKeys={[
              { key: 'revenue', color: 'hsl(var(--primary))', name: 'Revenue' },
              { key: 'expenses', color: 'hsl(var(--destructive))', name: 'Expenses' }
            ]}
          />
          <ChartCard
            title="Sales Trend"
            data={salesData}
            type="line"
            dataKeys={[
              { key: 'sales', color: 'hsl(var(--secondary))', name: 'Sales' }
            ]}
          />
        </div>

        {/* Role-specific content */}
        {user?.role === 'admin' && (
          <div className="p-6 rounded-lg border border-border bg-card animate-fade-in">
            <h3 className="text-lg font-semibold mb-2">Admin Panel</h3>
            <p className="text-muted-foreground">
              You have full access to all system features and settings.
            </p>
          </div>
        )}

        {user?.role === 'hr' && (
          <div className="p-6 rounded-lg border border-border bg-card animate-fade-in">
            <h3 className="text-lg font-semibold mb-2">HR Dashboard</h3>
            <p className="text-muted-foreground">
              Manage employee records, recruitment, and performance reviews.
            </p>
          </div>
        )}

        {user?.role === 'finance' && (
          <div className="p-6 rounded-lg border border-border bg-card animate-fade-in">
            <h3 className="text-lg font-semibold mb-2">Finance Dashboard</h3>
            <p className="text-muted-foreground">
              Track budgets, expenses, and financial reports.
            </p>
          </div>
        )}

        {user?.role === 'sales' && (
          <div className="p-6 rounded-lg border border-border bg-card animate-fade-in">
            <h3 className="text-lg font-semibold mb-2">Sales Dashboard</h3>
            <p className="text-muted-foreground">
              Monitor sales performance, leads, and revenue targets.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
