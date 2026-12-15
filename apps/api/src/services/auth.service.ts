import { type RegisterForm, AuthResponse, type LoginForm, UserDocument } from "@webserver-kurs/contracts";
import { hash, verify } from "argon2";
import { SessionSchema, type SessionCookie } from "../util/dbschema";
import { RegisterCollection, SessionCollection } from "../infra/database.repository";
import { MongoServerError, ObjectId } from "mongodb";
import type { UUID } from "crypto";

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
            role: user.role,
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
        return {username: user.username, role: user.role, success: true, status: 'OK'};
    }

    async saveSessionUUID(savedata: SessionSchema) {
        try {
            await SessionCollection.insertOne(savedata);
        }
        catch (error) {
            if (error instanceof MongoServerError && error.code === 11000) {
                console.error('Duplicate key:', error.keyPattern, error.keyValue);
            }
            return false;
        }
        return true;
    }
    async getMe(hashedId: string): Promise<AuthResponse> {
        let sessionUser = await SessionCollection.findOne({_id: hashedId});
        if (!sessionUser) {
            return {
                success: false,
                status: 'NOTFOUND'
            }
        }
        let userData = await RegisterCollection.findOne({_id: sessionUser.userid});
        if (!userData) {
            return {
                success: false,
                status: 'NOTFOUND'
            }
        } 
        //data to user
        return {
            username: userData.username,
            role: userData.role,
            success: true,
            status: 'OK'
        } 
    }
    async logout(hashedId: string) {
        try {
            await SessionCollection.deleteOne({_id: hashedId});
            return true;
        }
        catch (error) {
            return false;
        }
    }
    async getObjectID(email: string): Promise<ObjectId> {
        const user = await RegisterCollection.findOne({email: email});
        if (user) {
            return user._id;
        }
        else {
            return new ObjectId;
        }
    }

    async getUserIDbyCookie(tokenHash: string): Promise<string | null> {
        const user = await SessionCollection.findOne({_id: tokenHash});
        if (!user) return null;
        
        return user.userid.toString();
    }
}