export interface ApiResponse<T = unknown> {
    httpStatus: number;
    responseCode: number;
    body: T;
}

export interface Product {
    id: number;
    name: string;
    price: string;
    brand: string;
    category: {
        usertype: {
            usertype: string
        };
        category: string
    };
}