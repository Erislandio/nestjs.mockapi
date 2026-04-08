import type { Response } from 'express';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: AuthDto, response: Response): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
        };
    }>;
    login(dto: AuthDto, response: Response): Promise<{
        access_token: string;
        user: {
            id: string;
            email: string;
        };
    }>;
    logout(response: Response): Promise<{
        message: string;
    }>;
}
