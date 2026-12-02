interface Payload {
    message: string;
    payload?: any;
    status: number;
}

export const apiResponse = {
    success: (message: string, payload?: any): Payload => { return { message: message, payload: payload, status: 200 } },
    warning: (message: string, status: number): Payload => { return { message: message, status } },
    error: (message: string): Payload => { return { message, status: 500 } }
}