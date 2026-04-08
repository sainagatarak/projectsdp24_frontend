const API_BASE_URL = 'http://localhost:8080/api';

export const api = {
    // Auth APIs
    register: async (data) => {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Registration failed');
        }
        return response.json();
    },

    login: async (credentials) => {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || 'Login failed');
        }
        return response.json();
    },

    // Admin APIs
    getPendingUsers: async () => {
        const response = await fetch(`${API_BASE_URL}/admin/users/pending`);
        if (!response.ok) throw new Error('Failed to fetch pending users');
        return response.json();
    },

    approveUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/approve`, {
            method: 'PUT',
        });
        if (!response.ok) throw new Error('Failed to approve user');
        return response.json();
    },

    rejectUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/reject`, {
            method: 'PUT',
        });
        if (!response.ok) throw new Error('Failed to reject user');
        return response.json();
    },

    // Counselor APIs
    getCounselors: async () => {
        const response = await fetch(`${API_BASE_URL}/counselors`);
        if (!response.ok) throw new Error('Failed to fetch counselors');
        return response.json();
    },

    // Profile APIs
    getProfile: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/profile/${userId}`);
        if (response.status === 404) return null;
        if (!response.ok) throw new Error('Failed to fetch profile');
        return response.json();
    },

    saveProfile: async (profileData) => {
        const response = await fetch(`${API_BASE_URL}/profile`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profileData),
        });
        if (!response.ok) throw new Error('Failed to save profile');
        return response.json();
    },

    // Appointment APIs
    getAppointmentsForCounselorUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/appointments/counselor/user/${userId}`);
        if (!response.ok) throw new Error('Failed to fetch counselor appointments');
        return response.json();
    },

    getAppointmentsForMediation: async () => {
        const response = await fetch(`${API_BASE_URL}/appointments/admin/mediation`);
        if (!response.ok) throw new Error('Failed to fetch pending mediations');
        return response.json();
    },

    acceptAppointment: async (id) => {
        const response = await fetch(`${API_BASE_URL}/appointments/${id}/accept`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Failed to accept appointment');
        return response.json();
    },

    mediateAppointment: async (id, link) => {
        const response = await fetch(`${API_BASE_URL}/appointments/${id}/mediate?link=${encodeURIComponent(link)}`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Failed to mediate appointment');
        return response.json();
    },

    bookAppointment: async (appointmentData) => {
        const response = await fetch(`${API_BASE_URL}/appointments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(appointmentData),
        });
        if (!response.ok) throw new Error('Failed to book appointment');
        return response.json();
    },

    getUserAppointments: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/appointments/user/${userId}`);
        if (!response.ok) throw new Error('Failed to fetch appointments');
        return response.json();
    },
};
