// API Service Module
// This is a placeholder for future API integration

class ApiService {
  constructor(baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api') {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Rooms endpoints
  getRooms() {
    return this.request('/rooms');
  }

  getRoom(id) {
    return this.request(`/rooms/${id}`);
  }

  createRoom(data) {
    return this.request('/rooms', { method: 'POST', body: JSON.stringify(data) });
  }

  updateRoom(id, data) {
    return this.request(`/rooms/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }

  deleteRoom(id) {
    return this.request(`/rooms/${id}`, { method: 'DELETE' });
  }

  // Reservations endpoints
  getReservations() {
    return this.request('/reservations');
  }

  getReservation(id) {
    return this.request(`/reservations/${id}`);
  }

  createReservation(data) {
    return this.request('/reservations', { method: 'POST', body: JSON.stringify(data) });
  }

  updateReservation(id, data) {
    return this.request(`/reservations/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }

  deleteReservation(id) {
    return this.request(`/reservations/${id}`, { method: 'DELETE' });
  }

  // Clients endpoints
  getClients() {
    return this.request('/clients');
  }

  getClient(id) {
    return this.request(`/clients/${id}`);
  }

  createClient(data) {
    return this.request('/clients', { method: 'POST', body: JSON.stringify(data) });
  }

  updateClient(id, data) {
    return this.request(`/clients/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }

  deleteClient(id) {
    return this.request(`/clients/${id}`, { method: 'DELETE' });
  }

  // Auth endpoints
  login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  logout() {
    return this.request('/auth/logout', { method: 'POST' });
  }

  getCurrentUser() {
    return this.request('/auth/me');
  }
}

export const apiService = new ApiService();
export default ApiService;
