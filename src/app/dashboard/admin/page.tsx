'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';
import Button from '@/components/ui/Button';
import { 
  Users, 
  BarChart3, 
  Activity, 
  Settings, 
  User,
  Stethoscope,
  Building2,
  Shield,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  Plus
} from 'lucide-react';
import { User as UserType, DashboardStats } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [users, setUsers] = useState<UserType[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockStats: DashboardStats = {
      totalUsers: 1250,
      totalPatients: 800,
      totalDoctors: 150,
      totalInsuranceAgents: 50,
      totalDocuments: 5000,
      totalAISummaries: 1200,
      totalClaims: 800,
      pendingClaims: 45,
    };

    const mockUsers: UserType[] = [
      {
        id: '1',
        email: 'john.doe@email.com',
        name: 'John Doe',
        role: 'patient',
        createdAt: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        email: 'dr.smith@hospital.com',
        name: 'Dr. Jane Smith',
        role: 'doctor',
        createdAt: '2024-01-02T00:00:00Z',
      },
      {
        id: '3',
        email: 'agent@insurance.com',
        name: 'Mike Johnson',
        role: 'insurance',
        createdAt: '2024-01-03T00:00:00Z',
      },
      {
        id: '4',
        email: 'admin@healthcare.com',
        name: 'Sarah Wilson',
        role: 'admin',
        createdAt: '2024-01-04T00:00:00Z',
      },
    ];

    const mockAuditLogs = [
      {
        id: '1',
        action: 'User Login',
        user: 'john.doe@email.com',
        timestamp: '2024-01-15T10:30:00Z',
        ip: '192.168.1.100',
        status: 'success',
      },
      {
        id: '2',
        action: 'Document Upload',
        user: 'john.doe@email.com',
        timestamp: '2024-01-15T10:25:00Z',
        ip: '192.168.1.100',
        status: 'success',
      },
      {
        id: '3',
        action: 'Failed Login Attempt',
        user: 'unknown@email.com',
        timestamp: '2024-01-15T10:20:00Z',
        ip: '192.168.1.101',
        status: 'failed',
      },
      {
        id: '4',
        action: 'AI Summary Generated',
        user: 'dr.smith@hospital.com',
        timestamp: '2024-01-15T10:15:00Z',
        ip: '192.168.1.102',
        status: 'success',
      },
    ];

    setTimeout(() => {
      setStats(mockStats);
      setUsers(mockUsers);
      setAuditLogs(mockAuditLogs);
      setLoading(false);
    }, 1000);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'patient':
        return <User className="w-4 h-4" />;
      case 'doctor':
        return <Stethoscope className="w-4 h-4" />;
      case 'insurance':
        return <Building2 className="w-4 h-4" />;
      case 'admin':
        return <Shield className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'patient':
        return 'bg-blue-100 text-blue-600';
      case 'doctor':
        return 'bg-green-100 text-green-600';
      case 'insurance':
        return 'bg-purple-100 text-purple-600';
      case 'admin':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Users"
            value={stats?.totalUsers || 0}
            icon={Users}
            color="blue"
            change={{ value: 12, type: 'increase' }}
          />
          <StatCard
            title="Total Patients"
            value={stats?.totalPatients || 0}
            icon={User}
            color="green"
            change={{ value: 8, type: 'increase' }}
          />
          <StatCard
            title="Total Doctors"
            value={stats?.totalDoctors || 0}
            icon={Stethoscope}
            color="purple"
            change={{ value: 3, type: 'increase' }}
          />
          <StatCard
            title="Pending Claims"
            value={stats?.pendingClaims || 0}
            icon={AlertCircle}
            color="red"
            change={{ value: 5, type: 'decrease' }}
          />
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Documents"
            value={stats?.totalDocuments || 0}
            icon={BarChart3}
            color="blue"
          />
          <StatCard
            title="AI Summaries"
            value={stats?.totalAISummaries || 0}
            icon={Activity}
            color="green"
          />
          <StatCard
            title="Total Claims"
            value={stats?.totalClaims || 0}
            icon={TrendingUp}
            color="purple"
          />
          <StatCard
            title="Insurance Agents"
            value={stats?.totalInsuranceAgents || 0}
            icon={Building2}
            color="red"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Management */}
          <div className="lg:col-span-2">
            <Card
              title="User Management"
              subtitle="Manage system users and their roles"
              actions={
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              }
            >
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                        ) : (
                          <User className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{user.name}</h4>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <p className="text-xs text-gray-500">
                          Created: {formatDate(user.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                        {getRoleIcon(user.role)}
                        <span className="ml-1 capitalize">{user.role}</span>
                      </span>
                      <div className="flex items-center space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* System Status */}
          <div>
            <Card
              title="System Status"
              subtitle="Current system health and performance"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-green-900">API Status</span>
                  </div>
                  <span className="text-sm text-green-700">Operational</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-green-900">Database</span>
                  </div>
                  <span className="text-sm text-green-700">Healthy</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-green-900">AI Services</span>
                  </div>
                  <span className="text-sm text-green-700">Active</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm font-medium text-yellow-900">Storage</span>
                  </div>
                  <span className="text-sm text-yellow-700">75% Used</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Audit Logs */}
        <Card
          title="Recent Audit Logs"
          subtitle="System activity and security logs"
          actions={
            <Button variant="outline" size="sm">
              View All Logs
            </Button>
          }
        >
          <div className="space-y-4">
            {auditLogs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    {getStatusIcon(log.status)}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{log.action}</h4>
                    <p className="text-sm text-gray-600">User: {log.user}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(log.timestamp)} • IP: {log.ip}
                    </p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  log.status === 'success' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Analytics Overview */}
        <Card
          title="Analytics Overview"
          subtitle="Key performance indicators and trends"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-blue-900">+15%</h3>
              <p className="text-blue-700">User Growth</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-green-900">98.5%</h3>
              <p className="text-green-700">Uptime</p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-purple-900">2.3s</h3>
              <p className="text-purple-700">Avg Response Time</p>
            </div>
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <BarChart3 className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-yellow-900">1,250</h3>
              <p className="text-yellow-700">Daily Active Users</p>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Users className="w-6 h-6 mb-2" />
              Manage Users
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="w-6 h-6 mb-2" />
              View Analytics
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Activity className="w-6 h-6 mb-2" />
              Audit Logs
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Settings className="w-6 h-6 mb-2" />
              System Settings
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
