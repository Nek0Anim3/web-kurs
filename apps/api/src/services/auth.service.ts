import { type RegisterForm, AuthResponse, type LoginForm, UserDocument, SessionSchema } from "@webserver-kurs/contracts";
import { hash, verify } from "argon2";
import { randomUUID, type UUID } from "crypto";
import { string, z } from "zod";
import { RegisterCollection, SessionCollection } from "../infra/database.repository";
import { MongoAPIError, MongoServerError } from "mongodb";

export class AuthService {
    async register(data: RegisterForm): Promise<AuthResponse> {
        data.password = await hash(data.password);
        console.log(`(RegisterService) pushing to DB`);
        let user: UserDocument = {
            username: data.username,
            email: data.email,
            password: data.password,
            role: 'user'
        }
        try {
            await RegisterCollection.insertOne(user);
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
            username: user.username,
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

    async saveSessionUUID(savedata: SessionSchema) {
        try {
            await SessionCollection.insertOne(savedata);
        }
        catch (error) {
            if (error instanceof MongoServerError && error.code === 11000) {
                console.log("Failed to add user, this HASH??? already exists");    
            }
            return false;
        }
        return true;
    }
}