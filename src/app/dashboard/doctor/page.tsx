'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';
import Button from '@/components/ui/Button';
import { 
  Users, 
  FileText, 
  Brain, 
  Shield, 
  Bell, 
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Stethoscope,
  Activity
} from 'lucide-react';
import { Patient, MedicalDocument, AIHealthSummary, InsuranceClaim } from '@/types';

export default function DoctorDashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [recentDocuments, setRecentDocuments] = useState<MedicalDocument[]>([]);
  const [aiSummaries, setAiSummaries] = useState<AIHealthSummary[]>([]);
  const [pendingClaims, setPendingClaims] = useState<InsuranceClaim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, fetch from API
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
        insurancePolicyId: 'policy-1',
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
        insurancePolicyId: 'policy-2',
        createdAt: '2024-01-02T00:00:00Z',
      },
    ];

    const mockDocuments: MedicalDocument[] = [
      {
        id: '1',
        patientId: '1',
        type: 'lab_report',
        title: 'Blood Test Results - John Doe',
        description: 'Complete blood count and lipid panel',
        fileUrl: '/documents/lab-report-1.pdf',
        fileName: 'lab-report-1.pdf',
        fileSize: 2048000,
        uploadedAt: '2024-01-15T10:30:00Z',
      },
      {
        id: '2',
        patientId: '2',
        type: 'prescription',
        title: 'Prescription - Jane Smith',
        description: 'Blood pressure medication',
        fileUrl: '/documents/prescription-2.pdf',
        fileName: 'prescription-2.pdf',
        fileSize: 1024000,
        uploadedAt: '2024-01-14T14:20:00Z',
        doctorId: 'doctor-1',
      },
    ];

    const mockAiSummaries: AIHealthSummary[] = [
      {
        id: '1',
        patientId: '1',
        summary: 'Patient shows stable blood pressure and cholesterol levels. Continue current medication and recommend lifestyle modifications.',
        riskFactors: ['Family history of diabetes', 'Sedentary lifestyle'],
        recommendations: [
          'Continue current blood pressure medication',
          'Increase physical activity',
          'Schedule follow-up in 3 months'
        ],
        generatedAt: '2024-01-15T09:00:00Z',
        confidence: 0.85,
      },
    ];

    const mockClaims: InsuranceClaim[] = [
      {
        id: '1',
        patientId: '1',
        policyId: 'policy-1',
        amount: 1500.00,
        description: 'Blood test and consultation',
        status: 'pending',
        submittedAt: '2024-01-15T08:00:00Z',
      },
      {
        id: '2',
        patientId: '2',
        policyId: 'policy-2',
        amount: 750.00,
        description: 'Prescription medication',
        status: 'pending',
        submittedAt: '2024-01-14T16:30:00Z',
      },
    ];

    setTimeout(() => {
      setPatients(mockPatients);
      setRecentDocuments(mockDocuments);
      setAiSummaries(mockAiSummaries);
      setPendingClaims(mockClaims);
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

  const getClaimStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
            title="Total Patients"
            value={patients.length}
            icon={Users}
            color="blue"
          />
          <StatCard
            title="Recent Documents"
            value={recentDocuments.length}
            icon={FileText}
            color="green"
          />
          <StatCard
            title="AI Summaries"
            value={aiSummaries.length}
            icon={Brain}
            color="purple"
          />
          <StatCard
            title="Pending Claims"
            value={pendingClaims.length}
            icon={Shield}
            color="red"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My Patients */}
          <div className="lg:col-span-2">
            <Card
              title="My Patients"
              subtitle="Patients under your care"
              actions={
                <Button variant="outline" size="sm">
                  View All
                </Button>
              }
            >
              <div className="space-y-4">
                {patients.map((patient) => (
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
                      <Button variant="ghost" size="sm">
                        View Records
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        Schedule
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent AI Summaries */}
          <div>
            <Card
              title="Recent AI Summaries"
              subtitle="Latest AI-generated insights"
              actions={
                <Button variant="outline" size="sm">
                  View All
                </Button>
              }
            >
              <div className="space-y-4">
                {aiSummaries.map((summary) => {
                  const patient = patients.find(p => p.id === summary.patientId);
                  return (
                    <div key={summary.id} className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Brain className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-green-800">
                          {patient?.name}
                        </span>
                        <span className="text-xs text-green-600">
                          {Math.round(summary.confidence * 100)}% confidence
                        </span>
                      </div>
                      <p className="text-sm text-green-700 mb-2">{summary.summary}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-green-600">
                          {formatDate(summary.generatedAt)}
                        </span>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>

        {/* Pending Claims */}
        <Card
          title="Pending Insurance Claims"
          subtitle="Claims requiring your review and approval"
          actions={
            <Button variant="outline" size="sm">
              View All Claims
            </Button>
          }
        >
          <div className="space-y-4">
            {pendingClaims.map((claim) => {
              const patient = patients.find(p => p.id === claim.patientId);
              return (
                <div key={claim.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Shield className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{patient?.name}</h4>
                      <p className="text-sm text-gray-600">{claim.description}</p>
                      <p className="text-xs text-gray-500">
                        Amount: ${claim.amount} • Submitted: {formatDate(claim.submittedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getClaimStatusColor(claim.status)}`}>
                      {claim.status}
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

        {/* Recent Documents */}
        <Card
          title="Recent Patient Documents"
          subtitle="Latest uploaded medical records"
          actions={
            <Button variant="outline" size="sm">
              View All Documents
            </Button>
          }
        >
          <div className="space-y-4">
            {recentDocuments.map((doc) => {
              const patient = patients.find(p => p.id === doc.patientId);
              return (
                <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{doc.title}</h4>
                      <p className="text-sm text-gray-600">{doc.description}</p>
                      <p className="text-xs text-gray-500">
                        Patient: {patient?.name} • {formatDate(doc.uploadedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Stethoscope className="w-4 h-4 mr-1" />
                      Add Notes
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
              <Users className="w-6 h-6 mb-2" />
              View All Patients
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="w-6 h-6 mb-2" />
              Add Diagnostic Notes
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Brain className="w-6 h-6 mb-2" />
              Generate AI Summary
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="w-6 h-6 mb-2" />
              Review Claims
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
