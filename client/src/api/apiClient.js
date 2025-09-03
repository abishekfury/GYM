import axios from 'axios';
import toast from 'react-hot-toast';

const apiClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

apiClient.interceptors.request.use(
    (config) => {
        // Add Authorization header if a token exists in localStorage
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Log the request for debugging
        console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
        return config;
    },
    (error) => {
        // Handle request errors
        console.error('Request error:', error);
        return Promise.reject(error);
    }
);

apiClient.interceptors.response.use(
    (response) => {
        // Log successful responses
        console.log(`Response from ${response.config.url}:`, response.data);
        return response;
    },
    (error) => {
        // Handle response errors
        console.error('Response error:', error);

        if (error.response) {
            const { status, data } = error.response;

            // Handle specific HTTP status codes
            switch (status) {
                case 401: // Unauthorized
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                    toast.error('Session expired. Please login again.');
                    window.location.href = '/login';
                    break;
                case 403: // Forbidden
                    toast.error('You do not have permission to perform this action.');
                    break;
                case 404: // Not Found
                    toast.error('Resource not found.');
                    break;
                case 500: // Internal Server Error
                    toast.error('Server error. Please try again later.');
                    break;
                default:
                    toast.error(data.message || 'An error occurred.');
            }
        } else if (error.request) {
            // No response received (network error)
            toast.error('Network error. Please check your connection.');
        } else {
            // Other errors
            toast.error('An unexpected error occurred.');
        }

        return Promise.reject(error);
    }
);

export default apiClient;