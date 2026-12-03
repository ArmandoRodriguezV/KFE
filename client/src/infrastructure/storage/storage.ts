export const getToken = () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    return token;
}

export const setToken = (token: string) => {
    localStorage.setItem('token', token);
}

export const removeToken = () => {
    localStorage.removeItem('token');
}