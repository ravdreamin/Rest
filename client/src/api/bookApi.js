const BASE_URL = import.meta.env.VITE_API_URL || '';
const API_BASE = `${BASE_URL}/api/books`;

export const getBooks = async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}?${query}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data;
};

export const getBook = async (id) => {
    const res = await fetch(`${API_BASE}/${id}`);
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const createBook = async (book) => {
    const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const updateBook = async (id, book) => {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const deleteBook = async (id) => {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data;
};

export const toggleRead = async (id) => {
    const res = await fetch(`${API_BASE}/${id}/toggle-read`, {
        method: 'PATCH',
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const getStats = async () => {
    const res = await fetch(`${API_BASE}/stats`);
    const data = await res.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};
