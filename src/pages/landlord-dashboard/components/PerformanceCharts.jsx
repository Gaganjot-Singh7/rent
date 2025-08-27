import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

import Button from '../../../components/ui/Button';

const PerformanceCharts = ({ incomeData, occupancyData, expenseData }) => {
  const [activeChart, setActiveChart] = useState('income');
  const [timeRange, setTimeRange] = useState('6months');

  const chartTabs = [
    { id: 'income', label: 'Rental Income', icon: 'DollarSign' },
    { id: 'occupancy', label: 'Occupancy Rate', icon: 'Users' },
    { id: 'expenses', label: 'Expenses', icon: 'TrendingDown' }
  ];

  const timeRanges = [
    { id: '3months', label: '3M' },
    { id: '6months', label: '6M' },
    { id: '1year', label: '1Y' },
    { id: '2years', label: '2Y' }
  ];

  const COLORS = ['#1E40AF', '#059669', '#F59E0B', '#EF4444', '#8B5CF6'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-modal">
          <p className="font-medium text-popover-foreground">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}
              {activeChart === 'income' && ' AUD'}
              {activeChart === 'occupancy' && '%'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderIncomeChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={incomeData}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis 
          dataKey="month" 
          stroke="var(--color-muted-foreground)"
          fontSize={12}
        />
        <YAxis 
          stroke="var(--color-muted-foreground)"
          fontSize={12}
          tickFormatter={(value) => `$${value / 1000}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="income" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderOccupancyChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={occupancyData}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis 
          dataKey="month" 
          stroke="var(--color-muted-foreground)"
          fontSize={12}
        />
        <YAxis 
          stroke="var(--color-muted-foreground)"
          fontSize={12}
          domain={[0, 100]}
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="occupancy" 
          stroke="var(--color-success)" 
          strokeWidth={3}
          dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );

  const renderExpensesChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={expenseData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {expenseData?.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );

  const renderChart = () => {
    switch (activeChart) {
      case 'income':
        return renderIncomeChart();
      case 'occupancy':
        return renderOccupancyChart();
      case 'expenses':
        return renderExpensesChart();
      default:
        return renderIncomeChart();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Performance Analytics</h3>
          <div className="flex items-center space-x-2">
            {timeRanges?.map((range) => (
              <Button
                key={range?.id}
                variant={timeRange === range?.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setTimeRange(range?.id)}
                className="px-3"
              >
                {range?.label}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Chart Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {chartTabs?.map((tab) => (
            <Button
              key={tab?.id}
              variant={activeChart === tab?.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveChart(tab?.id)}
              iconName={tab?.icon}
              iconPosition="left"
              className="flex-1"
            >
              {tab?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="p-4">
        <div className="w-full h-80" aria-label={`${chartTabs?.find(t => t?.id === activeChart)?.label} Chart`}>
          {renderChart()}
        </div>
        
        {/* Chart Summary */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeChart === 'income' && (
              <>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Total Income</p>
                  <p className="text-lg font-semibold text-foreground">$45,280</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Average Monthly</p>
                  <p className="text-lg font-semibold text-foreground">$7,547</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Growth Rate</p>
                  <p className="text-lg font-semibold text-success">+12.5%</p>
                </div>
              </>
            )}
            {activeChart === 'occupancy' && (
              <>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Current Rate</p>
                  <p className="text-lg font-semibold text-foreground">92%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Average Rate</p>
                  <p className="text-lg font-semibold text-foreground">89%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Vacant Units</p>
                  <p className="text-lg font-semibold text-warning">2</p>
                </div>
              </>
            )}
            {activeChart === 'expenses' && (
              <>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Total Expenses</p>
                  <p className="text-lg font-semibold text-foreground">$12,450</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Highest Category</p>
                  <p className="text-lg font-semibold text-foreground">Maintenance</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">vs Last Period</p>
                  <p className="text-lg font-semibold text-error">+8.2%</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;