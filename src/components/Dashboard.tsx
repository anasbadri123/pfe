"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, TrendingDown, DollarSign, FileText, CheckCircle, Clock, AlertCircle, PieChart as PieChartIcon } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend, Area, AreaChart } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

const financialData = [
  { month: 'Jan', revenue: 45000, expenses: 32000 },
  { month: 'Feb', revenue: 52000, expenses: 35000 },
  { month: 'Mar', revenue: 48000, expenses: 31000 },
  { month: 'Apr', revenue: 61000, expenses: 38000 },
  { month: 'May', revenue: 55000, expenses: 34000 },
  { month: 'Jun', revenue: 67000, expenses: 42000 },
];

const expenseBreakdown = [
  { name: 'Technology', value: 85000, color: '#0A2540' },
  { name: 'Marketing', value: 52000, color: '#10B981' },
  { name: 'Operations', value: 38000, color: '#3B82F6' },
  { name: 'Human Resources', value: 27000, color: '#F59E0B' },
  { name: 'Office & Admin', value: 10000, color: '#8B5CF6' },
];

const recentTransactions = [
  { id: 'INV-245', client: 'Acme Corporation', amount: 12500, date: '2024-12-28', status: 'paid' as const, type: 'income' as const },
  { id: 'EXP-892', client: 'Cloud Services Pro', amount: -2100, date: '2024-12-27', status: 'paid' as const, type: 'expense' as const },
  { id: 'INV-244', client: 'Global Tech Inc', amount: 8900, date: '2024-12-26', status: 'pending' as const, type: 'income' as const },
  { id: 'EXP-891', client: 'Office Supplies Ltd', amount: -445, date: '2024-12-25', status: 'paid' as const, type: 'expense' as const },
  { id: 'INV-243', client: 'Digital Solutions', amount: 15800, date: '2024-12-24', status: 'paid' as const, type: 'income' as const },
];

const monthlyComparison = [
  { category: 'Revenue', current: 67000, previous: 55000 },
  { category: 'Expenses', current: 42000, previous: 34000 },
  { category: 'Net Profit', current: 25000, previous: 21000 },
];

export const Dashboard = () => {
  const { t } = useLanguage();
  
  const totalRevenue = 328000;
  const totalExpenses = 212000;
  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = ((netProfit / totalRevenue) * 100).toFixed(1);
  
  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Revenue */}
        <Card className="bg-white border-l-4 border-l-[#10B981] hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <div className="h-10 w-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-[#10B981]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#0A2540]">${totalRevenue.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20 border-0">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12.5%
                </Badge>
                <span className="text-xs text-muted-foreground">from last month</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground">Average: $54,667/month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Expenses */}
        <Card className="bg-white border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
              <TrendingDown className="h-5 w-5 text-red-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#0A2540]">${totalExpenses.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-0">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  +8.2%
                </Badge>
                <span className="text-xs text-muted-foreground">from last month</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground">Average: $35,333/month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Net Profit */}
        <Card className="bg-white border-l-4 border-l-[#3B82F6] hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <div className="h-10 w-10 rounded-full bg-[#3B82F6]/10 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-[#3B82F6]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#0A2540]">${netProfit.toLocaleString()}</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-[#3B82F6]/10 text-[#3B82F6] hover:bg-[#3B82F6]/20 border-0">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +19.0%
                </Badge>
                <span className="text-xs text-muted-foreground">margin: {profitMargin}%</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground">Target: 35-40% margin</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Paid Invoices */}
        <Card className="bg-white border-l-4 border-l-[#10B981] hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
            <div className="h-10 w-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-[#10B981]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#0A2540]">42</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20 border-0">
                  87.5%
                </Badge>
                <span className="text-xs text-muted-foreground">collection rate</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground">Value: $285,000</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pending Invoices */}
        <Card className="bg-white border-l-4 border-l-yellow-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Invoices</CardTitle>
            <div className="h-10 w-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-yellow-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#0A2540]">5</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 border-0">
                  10.4%
                </Badge>
                <span className="text-xs text-muted-foreground">of total</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground">Value: $38,500</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overdue */}
        <Card className="bg-white border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-red-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-[#0A2540]">1</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-0">
                  2.1%
                </Badge>
                <span className="text-xs text-muted-foreground">requires action</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground">Value: $4,500</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Financial Trends - Takes 2 columns */}
        <Card className="bg-white lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-[#0A2540]">Financial Trends</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Revenue vs Expenses over 6 months</p>
              </div>
              <Badge className="bg-[#10B981]/10 text-[#10B981] border-0">
                <TrendingUp className="h-3 w-3 mr-1" />
                Healthy Growth
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={financialData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-sm" />
                  <YAxis className="text-sm" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }} 
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    name="Revenue"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorExpenses)"
                    name="Expenses"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-[#0A2540]">Expense Breakdown</CardTitle>
            <p className="text-sm text-muted-foreground">by category</p>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full flex flex-col items-center justify-center">
              <div className="w-full h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                      formatter={(value: any) => `$${value.toLocaleString()}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 w-full mt-4">
                {expenseBreakdown.slice(0, 4).map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-muted-foreground truncate">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Comparison */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-[#0A2540]">Month-over-Month Comparison</CardTitle>
            <p className="text-sm text-muted-foreground">Current vs Previous Month</p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyComparison}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="category" className="text-sm" />
                  <YAxis className="text-sm" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: any) => `$${value.toLocaleString()}`}
                  />
                  <Legend />
                  <Bar dataKey="previous" fill="#94a3b8" name="Previous Month" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="current" fill="#10B981" name="Current Month" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-[#0A2540]">Recent Transactions</CardTitle>
                <p className="text-sm text-muted-foreground">Latest 5 transactions</p>
              </div>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'income' ? 'bg-[#10B981]/10' : 'bg-red-500/10'
                    }`}>
                      {transaction.type === 'income' ? (
                        <TrendingUp className="h-5 w-5 text-[#10B981]" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{transaction.client}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-muted-foreground">{transaction.id}</p>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            transaction.status === 'paid' 
                              ? 'border-[#10B981] text-[#10B981] bg-[#10B981]/5' 
                              : 'border-yellow-500 text-yellow-500 bg-yellow-500/5'
                          }`}
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.type === 'income' ? 'text-[#10B981]' : 'text-red-500'
                    }`}>
                      {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights Card */}
      <Card className="bg-gradient-to-r from-[#0A2540] to-[#0A2540]/90 text-white border-0">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-[#10B981] flex items-center justify-center">
              <PieChartIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-white">AI-Powered Insights</CardTitle>
              <p className="text-sm text-white/70">Generated by LLaMA 2</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-white/70 mb-2">Cash Flow Health</p>
              <p className="text-2xl font-bold text-white mb-2">Excellent</p>
              <p className="text-xs text-white/60">Your positive cash flow trend indicates strong financial health with consistent growth.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-white/70 mb-2">Optimization Opportunity</p>
              <p className="text-2xl font-bold text-[#10B981] mb-2">$12K/mo</p>
              <p className="text-xs text-white/60">Potential savings identified in technology and cloud service consolidation.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm text-white/70 mb-2">Next Month Forecast</p>
              <p className="text-2xl font-bold text-white mb-2">$342K</p>
              <p className="text-xs text-white/60">Revenue projection based on current trends with 87% confidence level.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};