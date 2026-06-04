export declare class AuthController {
    login(body: {
        username: string;
        password: string;
    }): Promise<{
        token: string;
        user: {
            id: number;
            username: string;
            role: string;
        };
        statusCode?: undefined;
        error?: undefined;
    } | {
        statusCode: number;
        error: string;
        token?: undefined;
        user?: undefined;
    }>;
}
