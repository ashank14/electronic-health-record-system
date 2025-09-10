'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { 
  CreditCard, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  DollarSign,
  Calendar,
  Building2,
  Shield,
  TrendingUp,
  Download,
  Plus
} from 'lucide-react';
import { InsurancePolicy, InsuranceClaim } from '@/types';

export default function InsurancePage() {
  const [policies, setPolicies] = useState<InsurancePolicy[]>([]);
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockPolicies: InsurancePolicy[] = [
      {
        id: '1',
        patientId: 'patient-1',
        policyNumber: 'POL-2024-001',
        provider: 'HealthCare Plus',
        coverageType: 'Comprehensive',
        premium: 2500.00,
        deductible: 10000.00,
        coverageLimit: 500000.00,
        active: true,
        startDate: '2024-01-01T00:00:00Z',
        endDate: '2024-12-31T23:59:59Z',
      },
      {
        id: '2',
        patientId: 'patient-1',
        policyNumber: 'POL-2023-002',
        provider: 'MediCare Pro',
        coverageType: 'Basic',
        premium: 1800.00,
        deductible: 20000.00,
        coverageLimit: 250000.00,
        active: false,
        startDate: '2023-01-01T00:00:00Z',
        endDate: '2023-12-31T23:59:59Z',
      },
    ];

    const mockClaims: InsuranceClaim[] = [
      {
        id: '1',
        patientId: 'patient-1',
        policyId: '1',
        amount: 1500.00,
        description: 'Blood test and consultation',
        status: 'approved',
        submittedAt: '2024-01-15T08:00:00Z',
        reviewedAt: '2024-01-16T10:00:00Z',
        reviewedBy: 'agent-1',
      },
      {
        id: '2',
        patientId: 'patient-1',
        policyId: '1',
        amount: 750.00,
        description: 'Prescription medication',
        status: 'pending',
        submittedAt: '2024-01-14T16:30:00Z',
      },
      {
        id: '3',
        patientId: 'patient-1',
        policyId: '1',
        amount: 3000.00,
        description: 'Emergency room visit',
        status: 'under_review',
        submittedAt: '2024-01-10T12:00:00Z',
      },
      {
        id: '4',
        patientId: 'patient-1',
        policyId: '1',
        amount: 2000.00,
        description: 'Specialist consultation',
        status: 'approved',
        submittedAt: '2023-12-20T14:00:00Z',
        reviewedAt: '2023-12-22T09:00:00Z',
        reviewedBy: 'agent-2',
      },
    ];

    setTimeout(() => {
      setPolicies(mockPolicies);
      setClaims(mockClaims);
      setLoading(false);
    }, 1000);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getClaimStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'under_review':
        return 'bg-blue-100 text-blue-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getClaimStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'under_review':
        return <AlertCircle className="w-4 h-4" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const activePolicy = policies.find(p => p.active);
  const totalClaimsAmount = claims.reduce((sum, claim) => sum + claim.amount, 0);
  const approvedClaimsAmount = claims.filter(c => c.status === 'approved').reduce((sum, claim) => sum + claim.amount, 0);
  const pendingClaimsCount = claims.filter(c => c.status === 'pending').length;

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Insurance</h1>
          <p className="text-gray-600 mt-1">
            Manage your insurance policies and track claim status.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Policy</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {activePolicy ? '1' : '0'}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Claims</p>
                <p className="text-2xl font-semibold text-gray-900">{claims.length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved Amount</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatCurrency(approvedClaimsAmount)}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Claims</p>
                <p className="text-2xl font-semibold text-gray-900">{pendingClaimsCount}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Policy */}
          <Card
            title="Active Insurance Policy"
            subtitle="Your current coverage details"
            actions={
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            }
          >
            {activePolicy ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{activePolicy.provider}</h4>
                    <p className="text-sm text-gray-600">Policy #{activePolicy.policyNumber}</p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Coverage Type</p>
                    <p className="font-medium text-gray-900">{activePolicy.coverageType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Monthly Premium</p>
                    <p className="font-medium text-gray-900">{formatCurrency(activePolicy.premium)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Deductible</p>
                    <p className="font-medium text-gray-900">{formatCurrency(activePolicy.deductible)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Coverage Limit</p>
                    <p className="font-medium text-gray-900">{formatCurrency(activePolicy.coverageLimit)}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Valid from {formatDate(activePolicy.startDate)}</span>
                    <span>to {formatDate(activePolicy.endDate)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Policy</h3>
                <p className="text-gray-600 mb-4">
                  You don't have an active insurance policy. Contact your insurance provider to activate coverage.
                </p>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Policy
                </Button>
              </div>
            )}
          </Card>

          {/* Recent Claims */}
          <Card
            title="Recent Claims"
            subtitle="Your latest insurance claims"
            actions={
              <Button variant="outline" size="sm">
                View All
              </Button>
            }
          >
            <div className="space-y-4">
              {claims.slice(0, 5).map((claim) => {
                const policy = policies.find(p => p.id === claim.policyId);
                return (
                  <div key={claim.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        {getClaimStatusIcon(claim.status)}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{claim.description}</h4>
                        <p className="text-sm text-gray-600">
                          {policy?.provider} • {formatDate(claim.submittedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{formatCurrency(claim.amount)}</p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getClaimStatusColor(claim.status)}`}>
                        {claim.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* All Claims */}
        <Card
          title="All Claims"
          subtitle="Complete history of your insurance claims"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Claim Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {claims.map((claim) => {
                  const policy = policies.find(p => p.id === claim.policyId);
                  return (
                    <tr key={claim.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{claim.description}</div>
                          <div className="text-sm text-gray-500">{policy?.provider}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(claim.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getClaimStatusColor(claim.status)}`}>
                          {getClaimStatusIcon(claim.status)}
                          <span className="ml-1">{claim.status.replace('_', ' ')}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(claim.submittedAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Policy History */}
        <Card title="Policy History">
          <div className="space-y-4">
            {policies.map((policy) => (
              <div key={policy.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Building2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{policy.provider}</h4>
                    <p className="text-sm text-gray-600">
                      Policy #{policy.policyNumber} • {policy.coverageType}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(policy.startDate)} - {formatDate(policy.endDate)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{formatCurrency(policy.premium)}/month</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    policy.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {policy.active ? 'Active' : 'Expired'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Plus className="w-6 h-6 mb-2" />
              Submit New Claim
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <CreditCard className="w-6 h-6 mb-2" />
              Add Policy
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="w-6 h-6 mb-2" />
              Download Summary
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="w-6 h-6 mb-2" />
              Contact Support
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
