import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
    baseURL: API_URL,
});

export const register = (userData) => {
    return api.post('/auth/register', userData);
};

export const login = (credentials) => {
    return api.post('/auth/login', credentials);
};

export const getBooks = () => {
    return api.get('/books');
};

export const getUserBooks = () => {
    return api.get('/user/books');
};

export const addBookToList = (data) => {
    return api.post('/user/books', data);
};

export const addNewBook = (bookData) => {
    return api.post('/books', bookData);
};

export default api;
