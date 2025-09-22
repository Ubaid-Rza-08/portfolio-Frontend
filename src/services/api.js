export const api = {
  baseUrl: 'http://localhost:8080/api/users',
  
  async getUsers() {
    const response = await fetch(this.baseUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  },
  
  async getUserById(id) {
    const response = await fetch(`${this.baseUrl}/id/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }
    return response.json();
  }
};