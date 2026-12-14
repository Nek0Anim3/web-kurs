'use client'
import { Box, Button, Container, Link, Paper, Stack, TextField, Typography } from "@mui/material"
import { useState } from "react"

export default function LoginForm() {
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [password2, setPassword2] = useState<string>('');
    const [isLogin, setLoginPage] = useState<boolean>(false);

    const changeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
    };
    const changeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };
    const changePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };
    const changePassword2 = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword2(e.target.value);
    };

    const changeToLogin = () => {
        setLoginPage(!isLogin);
    }
    return(
        <Box sx={{minHeight: '100vh', display: "flex", alignItems: "center", justifyContent: "center", p: 2}}>
            {isLogin ? (<Typography>Login</Typography>) : (<Typography>Register</Typography>)}
            
            <Paper sx={{maxWidth: 400, mx: 'auto', maxHeight: 700, width: '100%', height: '100%'}}>
                <Stack component="form" sx={{maxWidth: 350, mx: 'auto', padding: '30px'}} spacing={1.5}>
                    {isLogin ? (
                    <>
                        <TextField variant="outlined" type="email" label="Email" onChange={changeEmail}></TextField>
                        <TextField variant="outlined" type="password" label="Password" onChange={changePassword}></TextField>
                        <Button variant="contained">Log In</Button>
                        <Link component="button" variant="body1" underline="hover" onClick={changeToLogin}>Sign Up</Link>
                    </>) : 
                    (<>
                        <TextField variant="outlined" type="text" label="Username" onChange={changeUsername}></TextField>
                        <TextField variant="outlined" type="email" label="Email" onChange={changeEmail}></TextField>
                        <TextField variant="outlined" type="password" label="Password" onChange={changePassword}></TextField>
                        <TextField variant="outlined" type="password" label="Confirm Password" onChange={changePassword2}></TextField>

                        <Button variant="contained">Register</Button>
                        <Link component="button" variant="body1" underline="hover" onClick={changeToLogin}>Log In</Link>

                    </>)}
                </Stack>

                
            </Paper>
        </Box>
        
    )
}