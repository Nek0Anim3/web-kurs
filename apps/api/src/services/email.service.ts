import { Resend } from "resend";
import type { EmailTestType } from "../util/dbschema";

const resend = new Resend(process.env.RESEND_API);


export class EmailService {
    async sendEmail(data: EmailTestType) {
        const html = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                </head>
                <body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; color: rgba(0, 0, 0, 0.87);">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f5f5f5; padding: 40px 16px;">
                    <tr>
                    <td align="center">
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 520px; background-color: #ffffff; border: 1px solid rgba(0, 0, 0, 0.12); border-radius: 8px;">
                        <tr>
                            <td style="padding: 32px;">
                            <h1 style="margin: 0 0 16px 0; font-size: 24px; font-weight: 500; line-height: 1.334; color: rgba(0, 0, 0, 0.87);">
                                nekoanime.dev | Wishlists
                            </h1>
                            <p style="margin: 0 0 28px 0; font-size: 16px; font-weight: 400; line-height: 1.5; color: rgba(0, 0, 0, 0.6);">
                                Welcome to wishlists, ${data.nickname}
                            </p>
                            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                                <tr>
                                <td style="border-radius: 4px; background-color: #1976d2;">
                                    <a href="https://wishlist.nekoanime.dev" target="_blank" style="display: inline-block; padding: 10px 22px; font-size: 14px; font-weight: 500; line-height: 1.75; letter-spacing: 0.02857em; text-transform: uppercase; color: #ffffff; text-decoration: none; border-radius: 4px;">
                                    CHECK IT OUT
                                    </a>
                                </td>
                                </tr>
                            </table>
                            </td>
                        </tr>
                        </table>
                    </td>
                    </tr>
                </table>
                </body>
                </html>
        `;
        await resend.emails.send({
        from: 'noreply@nekoanime.dev',
        to: data.email,
        subject: 'Welcome to nekoanime.dev',
        html: html
        });
        return true;
    }
}