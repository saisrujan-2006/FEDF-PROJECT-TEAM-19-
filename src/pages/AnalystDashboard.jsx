import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Package, Users, Download, Calendar } from 'lucide-react';

const AnalystDashboard = () => {
  const { donations, requests, users } = useData();
  const [timeRange, setTimeRange] = useState('week');

  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  // Calculate statistics
  const stats = useMemo(() => {
    const totalDonations = donations.length;
    const completedDonations = donations.filter(d => d.status === 'completed').length;
    const totalWeight = donations.reduce((sum, d) => {
      const match = d.quantity.match(/(\d+)/);
      return sum + (match ? parseInt(match[1]) : 0);
    }, 0);
    const completionRate = totalDonations > 0 ? ((completedDonations / totalDonations) * 100).toFixed(1) : 0;

    return {
      totalDonations,
      completedDonations,
      totalWeight,
      completionRate,
      totalUsers: users.length,
      activeRequests: requests.filter(r => r.status === 'pending').length
    };
  }, [donations, requests, users]);

  // Food type distribution
  const foodTypeData = useMemo(() => {
    const distribution = {};
    donations.forEach(d => {
      distribution[d.foodType] = (distribution[d.foodType] || 0) + 1;
    });
    return Object.entries(distribution).map(([name, value]) => ({ name, value }));
  }, [donations]);

  // Donation status distribution
  const statusData = useMemo(() => {
    const distribution = {};
    donations.forEach(d => {
      distribution[d.status] = (distribution[d.status] || 0) + 1;
    });
    return Object.entries(distribution).map(([name, value]) => ({ 
      name: name.charAt(0).toUpperCase() + name.slice(1), 
      value 
    }));
  }, [donations]);

  // Donation trends over time
  const trendData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const dayDonations = donations.filter(d => 
        d.createdAt.split('T')[0] === date
      ).length;
      const dayRequests = requests.filter(r => 
        r.createdAt.split('T')[0] === date
      ).length;

      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        donations: dayDonations,
        requests: dayRequests
      };
    });
  }, [donations, requests]);

  // Top donors
  const topDonors = useMemo(() => {
    const donorCounts = {};
    donations.forEach(d => {
      donorCounts[d.donorName] = (donorCounts[d.donorName] || 0) + 1;
    });
    return Object.entries(donorCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [donations]);

  // Urgency distribution
  const urgencyData = useMemo(() => {
    const distribution = { high: 0, medium: 0, low: 0 };
    requests.forEach(r => {
      distribution[r.urgency] = (distribution[r.urgency] || 0) + 1;
    });
    return Object.entries(distribution).map(([name, value]) => ({ 
      name: name.charAt(0).toUpperCase() + name.slice(1), 
      value 
    }));
  }, [requests]);

  const handleExport = (format) => {
    const data = {
      stats,
      donations: donations.length,
      requests: requests.length,
      users: users.length,
      exportDate: new Date().toISOString()
    };

    const dataStr = format === 'json' 
      ? JSON.stringify(data, null, 2)
      : Object.entries(data).map(([key, value]) => `${key},${value}`).join('\n');

    const blob = new Blob([dataStr], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `foodwize-analytics-${new Date().toISOString().split('T')[0]}.${format}`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Data Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">Insights and trends for food donation platform</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => handleExport('csv')}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => handleExport('json')}
              className="btn-primary flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Donations"
            value={stats.totalDonations}
            icon={Package}
            color="primary"
            trend={{ value: '+12%', label: 'vs last week', positive: true }}
          />
          <StatsCard
            title="Completion Rate"
            value={`${stats.completionRate}%`}
            icon={TrendingUp}
            color="success"
            trend={{ value: '+5%', label: 'vs last week', positive: true }}
          />
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="info"
          />
          <StatsCard
            title="Active Requests"
            value={stats.activeRequests}
            icon={Calendar}
            color="warning"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Donation Trends */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation & Request Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="donations" stroke="#22c55e" strokeWidth={2} />
                <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Food Type Distribution */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Type Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={foodTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {foodTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Donation Status */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top Donors */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Donors</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topDonors} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Request Urgency */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Urgency Levels</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={urgencyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {urgencyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Key Metrics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Food Saved (est.)</p>
                  <p className="text-2xl font-bold text-green-600">{stats.totalWeight} units</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>

              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg. Response Time</p>
                  <p className="text-2xl font-bold text-blue-600">2.5 hrs</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>

              <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Platform Growth</p>
                  <p className="text-2xl font-bold text-purple-600">+25%</p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Insights Summary */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Powered Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Peak Donation Times</h4>
              <p className="text-sm text-blue-800">Most donations occur during evening hours (6-8 PM), suggesting optimal pickup scheduling.</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">High Demand Items</h4>
              <p className="text-sm text-green-800">Prepared meals and packaged foods are most requested. Consider targeting these categories.</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">Efficiency Improvement</h4>
              <p className="text-sm text-purple-800">Completion rate improved by 15% this month. Continue current matching strategies.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalystDashboard;
