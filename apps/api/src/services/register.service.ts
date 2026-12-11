import type { RegisterForm, RegisterResponse } from "@webserver-kurs/contracts";
import { argon2d, argon2id, hash, verify } from "argon2";
import { randomUUID } from "crypto";
import { string, z } from "zod";
import { RegisterCollection } from "../infra/database.repository";
import { MongoAPIError, MongoServerError } from "mongodb";

export class RegisterService {
    async register(data: RegisterForm) {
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
}