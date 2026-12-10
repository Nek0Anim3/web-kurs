import type { RegisterForm } from "@webserver-kurs/contracts";
import { argon2d, argon2id, hash, verify } from "argon2";
import { randomUUID } from "crypto";
import { string } from "zod";

export class RegisterService {
    async register(data: RegisterForm) {
        let passHash: string = await hash(data.password);
        console.log(`(RegisterService) PASSWORD HASH = ${passHash}`);
        let ver = await verify(passHash, "12345lolxd");
        console.log(`(RegisterService) Verification password = ${ver.valueOf()}`);
        return {
            id: randomUUID(),
            username: data.username,
            email: data.email
        }
    }
}