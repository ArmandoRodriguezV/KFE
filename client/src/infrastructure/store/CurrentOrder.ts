export const setCurrentOrderId = (id: number) => {
    localStorage.setItem('current_order', String(id));
}

export const removeCurrentOrderId = () => {
    localStorage.removeItem('current_order');
}

export const getCurrentId = () => {
    return Number(localStorage.getItem('current_order'));
}