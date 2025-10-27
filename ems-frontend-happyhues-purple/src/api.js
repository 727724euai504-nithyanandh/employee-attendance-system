const API_BASE_URL = 'http://localhost:8080/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }

  // Auth endpoints
  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // User endpoints
  async getCurrentUser() {
    return this.request('/users/me');
  }

  // Attendance endpoints
  async getAttendance(page = 0, size = 10, sortBy = 'checkInTime', sortDir = 'desc') {
    return this.request(`/attendance?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`);
  }

  async clockIn() {
    return this.request('/attendance/check-in', {
      method: 'POST',
    });
  }

  async clockOut() {
    return this.request('/attendance/check-out', {
      method: 'POST',
    });
  }

  // Admin endpoints
  async getAllUsers() {
    return this.request('/users');
  }

  async getAllAttendance(page = 0, size = 10, sortBy = 'checkInTime', sortDir = 'desc') {
    return this.request(`/attendance/all?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`);
  }
}

export default new ApiService();