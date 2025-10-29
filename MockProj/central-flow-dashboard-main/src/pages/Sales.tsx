import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users, Target, Award } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const salesData = [
  { name: 'Jan', sales: 45 },
  { name: 'Feb', sales: 52 },
  { name: 'Mar', sales: 48 },
  { name: 'Apr', sales: 61 },
  { name: 'May', sales: 55 },
  { name: 'Jun', sales: 67 },
];

const topSalesReps = [
  { name: 'Alice Johnson', deals: 23, revenue: 125000, target: 150000 },
  { name: 'Bob Smith', deals: 19, revenue: 98000, target: 120000 },
  { name: 'Carol White', deals: 17, revenue: 87000, target: 100000 },
  { name: 'David Brown', deals: 15, revenue: 76000, target: 90000 },
];

const Sales = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold">Sales Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor sales performance and team achievements
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Sales"
            value="347"
            change="+23% from last month"
            changeType="positive"
            icon={TrendingUp}
            iconColor="gradient-primary"
          />
          <StatCard
            title="Active Leads"
            value="156"
            change="18 new this week"
            changeType="neutral"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Conversion Rate"
            value="68%"
            change="+5% from last month"
            changeType="positive"
            icon={Target}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Average Deal"
            value="$4,250"
            change="+12% from last month"
            changeType="positive"
            icon={Award}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Sales Chart */}
        <ChartCard
          title="Monthly Sales Trend"
          data={salesData}
          type="line"
          dataKeys={[
            { key: 'sales', color: 'hsl(var(--primary))', name: 'Sales' }
          ]}
        />

        {/* Top Sales Reps */}
        <Card>
          <CardHeader>
            <CardTitle>Top Sales Representatives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {topSalesReps.map((rep, index) => {
                const percentage = Math.round((rep.revenue / rep.target) * 100);
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{rep.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {rep.deals} deals closed
                        </p>
                      </div>
                      <Badge variant={percentage >= 80 ? 'default' : 'secondary'}>
                        {percentage}% of target
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>${rep.revenue.toLocaleString()}</span>
                        <span>${rep.target.toLocaleString()}</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Sales;
