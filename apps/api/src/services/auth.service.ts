import { type RegisterForm, AuthResponse, type LoginForm } from "@webserver-kurs/contracts";
import { hash, verify } from "argon2";
import { randomUUID } from "crypto";
import { string, z } from "zod";
import { RegisterCollection } from "../infra/database.repository";
import { MongoAPIError, MongoServerError } from "mongodb";

export class AuthService {
    async register(data: RegisterForm): Promise<AuthResponse> {
        data.password = await hash(data.password);
        console.log(`(RegisterService) pushing to DB`);
        try {
            await RegisterCollection.insertOne(data);
        }
        catch (error) {
            if (error instanceof MongoServerError && error.code === 11000) {
                console.log("Failed to add user, this email already exists!");
                return {
                    success: false,
                    status: 'EMAIL_EXIST' 
                }    
            }
            return {
                success: false,
                status: 'UNDEFINED'
            }
        }
        return {
            username: data.username,
            success: true,
            status: 'OK'
        }
    }

    async login(data: LoginForm): Promise<AuthResponse> {
        let user = await RegisterCollection.findOne({email: data.email});
        if (!user) {
            return {success: false, status: 'UNDEFINED'}
        }
        let ver = await verify(user.password, data.password);
        if (!ver) {
            return {success: false, status: 'VALIDATION_ERROR'};
        }
        return {username: user.username, success: true, status: 'OK'};
    }
}