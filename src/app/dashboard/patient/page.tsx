'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';
import Button from '@/components/ui/Button';
import { 
  FileText, 
  Upload, 
  Brain, 
  Bell, 
  Calendar,
  TrendingUp,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { MedicalDocument, AIHealthSummary, Notification } from '@/types';

export default function PatientDashboard() {
  const [documents, setDocuments] = useState<MedicalDocument[]>([]);
  const [aiSummary, setAiSummary] = useState<AIHealthSummary | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockDocuments: MedicalDocument[] = [
      {
        id: '1',
        patientId: 'patient-1',
        type: 'prescription',
        title: 'Blood Pressure Medication',
        description: 'Prescribed by Dr. Smith',
        fileUrl: '/documents/prescription-1.pdf',
        fileName: 'prescription-1.pdf',
        fileSize: 1024000,
        uploadedAt: '2024-01-15T10:30:00Z',
        doctorId: 'doctor-1',
      },
      {
        id: '2',
        patientId: 'patient-1',
        type: 'lab_report',
        title: 'Blood Test Results',
        description: 'Complete blood count and lipid panel',
        fileUrl: '/documents/lab-report-1.pdf',
        fileName: 'lab-report-1.pdf',
        fileSize: 2048000,
        uploadedAt: '2024-01-10T14:20:00Z',
      },
    ];

    const mockAiSummary: AIHealthSummary = {
      id: '1',
      patientId: 'patient-1',
      summary: 'Your recent health data shows stable blood pressure and cholesterol levels. Continue with current medication and maintain regular exercise routine.',
      riskFactors: ['Family history of diabetes', 'Sedentary lifestyle'],
      recommendations: [
        'Continue current blood pressure medication',
        'Increase physical activity to 150 minutes per week',
        'Schedule follow-up appointment in 3 months',
        'Monitor blood sugar levels monthly'
      ],
      generatedAt: '2024-01-15T09:00:00Z',
      confidence: 0.85,
    };

    const mockNotifications: Notification[] = [
      {
        id: '1',
        userId: 'patient-1',
        title: 'New Lab Results Available',
        message: 'Your blood test results from January 10th are now available for review.',
        type: 'info',
        read: false,
        createdAt: '2024-01-15T08:00:00Z',
        actionUrl: '/dashboard/patient/records',
      },
      {
        id: '2',
        userId: 'patient-1',
        title: 'AI Health Summary Updated',
        message: 'Your AI health summary has been updated with the latest medical data.',
        type: 'success',
        read: false,
        createdAt: '2024-01-15T09:00:00Z',
        actionUrl: '/dashboard/patient/ai-summary',
      },
      {
        id: '3',
        userId: 'patient-1',
        title: 'Appointment Reminder',
        message: 'You have an appointment with Dr. Smith tomorrow at 2:00 PM.',
        type: 'warning',
        read: true,
        createdAt: '2024-01-14T16:00:00Z',
        actionUrl: '/dashboard/patient/appointments',
      },
    ];

    setTimeout(() => {
      setDocuments(mockDocuments);
      setAiSummary(mockAiSummary);
      setNotifications(mockNotifications);
      setLoading(false);
    }, 1000);
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
            title="Medical Documents"
            value={documents.length}
            icon={FileText}
            color="blue"
          />
          <StatCard
            title="AI Summaries"
            value="1"
            icon={Brain}
            color="green"
          />
          <StatCard
            title="Unread Notifications"
            value={notifications.filter(n => !n.read).length}
            icon={Bell}
            color="purple"
          />
          <StatCard
            title="Health Score"
            value="85%"
            icon={TrendingUp}
            color="green"
            change={{ value: 5, type: 'increase' }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Documents */}
          <div className="lg:col-span-2">
            <Card
              title="Recent Medical Documents"
              subtitle="Your latest uploaded medical records"
              actions={
                <Button variant="outline" size="sm">
                  View All
                </Button>
              }
            >
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{doc.title}</h4>
                        <p className="text-sm text-gray-600">{doc.description}</p>
                        <p className="text-xs text-gray-500">
                          {formatFileSize(doc.fileSize)} • {formatDate(doc.uploadedAt)}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                ))}
                <div className="text-center pt-4">
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New Document
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* AI Health Summary */}
          <div>
            <Card
              title="AI Health Summary"
              subtitle="Latest AI-generated insights"
              actions={
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              }
            >
              {aiSummary ? (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Brain className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-green-800">
                        Confidence: {Math.round(aiSummary.confidence * 100)}%
                      </span>
                    </div>
                    <p className="text-sm text-green-700">{aiSummary.summary}</p>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Key Recommendations</h5>
                    <ul className="space-y-1">
                      {aiSummary.recommendations.slice(0, 3).map((rec, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No AI summary available yet</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Generate Summary
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Notifications */}
        <Card
          title="Recent Notifications"
          subtitle="Important updates and alerts"
          actions={
            <Button variant="outline" size="sm">
              View All
            </Button>
          }
        >
          <div className="space-y-4">
            {notifications.slice(0, 5).map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start space-x-3 p-4 rounded-lg ${
                  notification.read ? 'bg-gray-50' : 'bg-blue-50 border border-blue-200'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className={`font-medium ${notification.read ? 'text-gray-900' : 'text-blue-900'}`}>
                      {notification.title}
                    </h4>
                    <span className="text-xs text-gray-500">
                      {formatDate(notification.createdAt)}
                    </span>
                  </div>
                  <p className={`text-sm mt-1 ${notification.read ? 'text-gray-600' : 'text-blue-700'}`}>
                    {notification.message}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Upload className="w-6 h-6 mb-2" />
              Upload Document
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Brain className="w-6 h-6 mb-2" />
              Symptom Checker
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Calendar className="w-6 h-6 mb-2" />
              Book Appointment
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Activity className="w-6 h-6 mb-2" />
              Health Trends
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
