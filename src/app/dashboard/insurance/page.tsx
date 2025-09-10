'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';
import Button from '@/components/ui/Button';
import { 
  CreditCard, 
  ClipboardList, 
  Users, 
  Bell, 
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  User,
  Building2,
  FileText,
  Calendar
} from 'lucide-react';
import { Patient, InsurancePolicy, InsuranceClaim } from '@/types';

export default function InsuranceDashboard() {
  const [policies, setPolicies] = useState<InsurancePolicy[]>([]);
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockPolicies: InsurancePolicy[] = [
      {
        id: '1',
        patientId: '1',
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
        patientId: '2',
        policyNumber: 'POL-2024-002',
        provider: 'MediCare Pro',
        coverageType: 'Basic',
        premium: 1800.00,
        deductible: 20000.00,
        coverageLimit: 250000.00,
        active: true,
        startDate: '2024-01-01T00:00:00Z',
        endDate: '2024-12-31T23:59:59Z',
      },
    ];

    const mockClaims: InsuranceClaim[] = [
      {
        id: '1',
        patientId: '1',
        policyId: '1',
        amount: 1500.00,
        description: 'Blood test and consultation',
        status: 'pending',
        submittedAt: '2024-01-15T08:00:00Z',
      },
      {
        id: '2',
        patientId: '2',
        policyId: '2',
        amount: 750.00,
        description: 'Prescription medication',
        status: 'under_review',
        submittedAt: '2024-01-14T16:30:00Z',
      },
      {
        id: '3',
        patientId: '1',
        policyId: '1',
        amount: 3000.00,
        description: 'Emergency room visit',
        status: 'approved',
        submittedAt: '2024-01-10T12:00:00Z',
        reviewedAt: '2024-01-12T10:00:00Z',
        reviewedBy: 'agent-1',
      },
    ];

    const mockPatients: Patient[] = [
      {
        id: '1',
        email: 'john.doe@email.com',
        name: 'John Doe',
        role: 'patient',
        dateOfBirth: '1985-03-15',
        phone: '+1 (555) 123-4567',
        address: '123 Main St, City, State 12345',
        emergencyContact: '+1 (555) 987-6543',
        insurancePolicyId: '1',
        createdAt: '2024-01-01T00:00:00Z',
      },
      {
        id: '2',
        email: 'jane.smith@email.com',
        name: 'Jane Smith',
        role: 'patient',
        dateOfBirth: '1990-07-22',
        phone: '+1 (555) 234-5678',
        address: '456 Oak Ave, City, State 12345',
        emergencyContact: '+1 (555) 876-5432',
        insurancePolicyId: '2',
        createdAt: '2024-01-02T00:00:00Z',
      },
    ];

    setTimeout(() => {
      setPolicies(mockPolicies);
      setClaims(mockClaims);
      setPatients(mockPatients);
      setLoading(false);
    }, 1000);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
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
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'under_review':
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const totalClaimsAmount = claims.reduce((sum, claim) => sum + claim.amount, 0);
  const pendingClaims = claims.filter(claim => claim.status === 'pending').length;
  const approvedClaims = claims.filter(claim => claim.status === 'approved').length;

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
            title="Active Policies"
            value={policies.filter(p => p.active).length}
            icon={CreditCard}
            color="blue"
          />
          <StatCard
            title="Total Claims"
            value={claims.length}
            icon={ClipboardList}
            color="green"
          />
          <StatCard
            title="Pending Claims"
            value={pendingClaims}
            icon={Clock}
            color="yellow"
          />
          <StatCard
            title="Total Claims Amount"
            value={formatCurrency(totalClaimsAmount)}
            icon={DollarSign}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Claims */}
          <div className="lg:col-span-2">
            <Card
              title="Recent Claims"
              subtitle="Latest insurance claims requiring attention"
              actions={
                <Button variant="outline" size="sm">
                  View All Claims
                </Button>
              }
            >
              <div className="space-y-4">
                {claims.map((claim) => {
                  const patient = patients.find(p => p.id === claim.patientId);
                  const policy = policies.find(p => p.id === claim.policyId);
                  return (
                    <div key={claim.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          {getClaimStatusIcon(claim.status)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{patient?.name}</h4>
                          <p className="text-sm text-gray-600">{claim.description}</p>
                          <p className="text-xs text-gray-500">
                            Policy: {policy?.policyNumber} • Amount: {formatCurrency(claim.amount)} • 
                            Submitted: {formatDate(claim.submittedAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getClaimStatusColor(claim.status)}`}>
                          {claim.status.replace('_', ' ')}
                        </span>
                        <Button variant="outline" size="sm">
                          Review
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Policy Overview */}
          <div>
            <Card
              title="Policy Overview"
              subtitle="Active insurance policies"
              actions={
                <Button variant="outline" size="sm">
                  View All
                </Button>
              }
            >
              <div className="space-y-4">
                {policies.filter(p => p.active).map((policy) => {
                  const patient = patients.find(p => p.id === policy.patientId);
                  return (
                    <div key={policy.id} className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-blue-900">{patient?.name}</h4>
                        <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                          {policy.coverageType}
                        </span>
                      </div>
                      <p className="text-sm text-blue-700 mb-2">
                        Policy: {policy.policyNumber}
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-blue-600">Premium:</span>
                          <p className="font-medium text-blue-900">{formatCurrency(policy.premium)}/mo</p>
                        </div>
                        <div>
                          <span className="text-blue-600">Deductible:</span>
                          <p className="font-medium text-blue-900">{formatCurrency(policy.deductible)}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className="text-xs text-blue-600">Coverage Limit:</span>
                        <p className="font-medium text-blue-900">{formatCurrency(policy.coverageLimit)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>

        {/* Claims Summary */}
        <Card
          title="Claims Summary"
          subtitle="Overview of claims processing"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-yellow-900">{pendingClaims}</h3>
              <p className="text-yellow-700">Pending Claims</p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-green-900">{approvedClaims}</h3>
              <p className="text-green-700">Approved Claims</p>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <DollarSign className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-blue-900">{formatCurrency(totalClaimsAmount)}</h3>
              <p className="text-blue-700">Total Amount</p>
            </div>
          </div>
        </Card>

        {/* Policy Holders */}
        <Card
          title="Policy Holders"
          subtitle="Patients with active insurance policies"
          actions={
            <Button variant="outline" size="sm">
              View All Patients
            </Button>
          }
        >
          <div className="space-y-4">
            {patients.map((patient) => {
              const policy = policies.find(p => p.id === patient.insurancePolicyId);
              return (
                <div key={patient.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{patient.name}</h4>
                      <p className="text-sm text-gray-600">{patient.email}</p>
                      <p className="text-xs text-gray-500">
                        DOB: {formatDate(patient.dateOfBirth)} • Phone: {patient.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {policy && (
                      <span className="text-sm text-gray-600">
                        Policy: {policy.policyNumber}
                      </span>
                    )}
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <ClipboardList className="w-6 h-6 mb-2" />
              Review Claims
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <CreditCard className="w-6 h-6 mb-2" />
              Manage Policies
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Users className="w-6 h-6 mb-2" />
              View Patients
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="w-6 h-6 mb-2" />
              Generate Reports
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
