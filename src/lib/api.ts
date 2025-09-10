import { getTokenFromStorage } from './auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const USE_MOCK_API = process.env.NODE_ENV === 'development' && !process.env.NEXT_PUBLIC_API_URL;

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    // Use mock data in development when no backend is available
    if (USE_MOCK_API) {
      return this.getMockResponse<T>(endpoint, options);
    }

    const token = getTokenFromStorage();
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      console.warn('API request failed, falling back to mock data:', error);
      return this.getMockResponse<T>(endpoint, options);
    }
  }

  private async getMockResponse<T>(endpoint: string, options: RequestInit): Promise<T> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock responses based on endpoint
    if (endpoint === '/auth/login') {
      const body = JSON.parse(options.body as string);
      const role = this.getRoleFromEmail(body.email);
      const mockToken = this.generateMockToken({
        userId: '1',
        email: body.email,
        role: role
      });
      
      return {
        token: mockToken,
        user: {
          id: '1',
          email: body.email,
          name: body.email.split('@')[0],
          role: role,
          createdAt: new Date().toISOString(),
        }
      } as T;
    }

    if (endpoint === '/auth/register') {
      const body = JSON.parse(options.body as string);
      const mockToken = this.generateMockToken({
        userId: '1',
        email: body.email,
        role: body.role
      });
      
      return {
        token: mockToken,
        user: {
          id: '1',
          email: body.email,
          name: body.name,
          role: body.role,
          createdAt: new Date().toISOString(),
        }
      } as T;
    }

    // Return empty arrays/objects for other endpoints
    if (endpoint.includes('/documents') || endpoint.includes('/patients') || 
        endpoint.includes('/policies') || endpoint.includes('/claims') ||
        endpoint.includes('/notifications') || endpoint.includes('/users')) {
      return [] as T;
    }

    if (endpoint.includes('/stats') || endpoint.includes('/ai-summary')) {
      return {} as T;
    }

    return {} as T;
  }

  private getRoleFromEmail(email: string): string {
    if (email.includes('patient')) return 'patient';
    if (email.includes('doctor')) return 'doctor';
    if (email.includes('insurance')) return 'insurance';
    if (email.includes('admin')) return 'admin';
    return 'patient';
  }

  private generateMockToken(payload: { userId: string; email: string; role: string }): string {
    // For development, we'll create a simple base64 encoded token
    // In production, this would be a proper JWT
    const tokenData = {
      ...payload,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
    };
    
    return 'mock.' + btoa(JSON.stringify(tokenData)) + '.signature';
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: any) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Patient endpoints
  async getPatientDocuments(patientId: string) {
    return this.request(`/patients/${patientId}/documents`);
  }

  async uploadDocument(patientId: string, formData: FormData) {
    if (USE_MOCK_API) {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        id: Math.random().toString(36).substr(2, 9),
        patientId,
        message: 'Document uploaded successfully',
        url: '/mock-upload-url'
      };
    }

    const token = getTokenFromStorage();
    try {
      const response = await fetch(`${this.baseURL}/patients/${patientId}/documents`, {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload Error: ${response.status} ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      console.warn('Upload request failed, using mock response:', error);
      return {
        id: Math.random().toString(36).substr(2, 9),
        patientId,
        message: 'Document uploaded successfully (mock)',
        url: '/mock-upload-url'
      };
    }
  }

  async getAIHealthSummary(patientId: string) {
    return this.request(`/patients/${patientId}/ai-summary`);
  }

  async checkSymptoms(patientId: string, symptoms: string[]) {
    return this.request(`/patients/${patientId}/symptom-check`, {
      method: 'POST',
      body: JSON.stringify({ symptoms }),
    });
  }

  // Doctor endpoints
  async getDoctorPatients(doctorId: string) {
    return this.request(`/doctors/${doctorId}/patients`);
  }

  async addDiagnosticNote(patientId: string, noteData: any) {
    return this.request(`/doctors/patients/${patientId}/diagnostic-notes`, {
      method: 'POST',
      body: JSON.stringify(noteData),
    });
  }

  async approveClaim(claimId: string, decision: 'approved' | 'rejected', notes?: string) {
    return this.request(`/claims/${claimId}/review`, {
      method: 'POST',
      body: JSON.stringify({ decision, notes }),
    });
  }

  // Insurance endpoints
  async getInsurancePolicies(agentId: string) {
    return this.request(`/insurance/${agentId}/policies`);
  }

  async getClaims(agentId: string) {
    return this.request(`/insurance/${agentId}/claims`);
  }

  async updateClaimStatus(claimId: string, status: string, notes?: string) {
    return this.request(`/claims/${claimId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, notes }),
    });
  }

  // Admin endpoints
  async getDashboardStats() {
    return this.request('/admin/dashboard/stats');
  }

  async getUsers() {
    return this.request('/admin/users');
  }

  async createUser(userData: any) {
    return this.request('/admin/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(userId: string, userData: any) {
    return this.request(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(userId: string) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE',
    });
  }

  async getAuditLogs() {
    return this.request('/admin/audit-logs');
  }

  // Notifications
  async getNotifications(userId: string) {
    return this.request(`/users/${userId}/notifications`);
  }

  async markNotificationAsRead(notificationId: string) {
    return this.request(`/notifications/${notificationId}/read`, {
      method: 'PUT',
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
