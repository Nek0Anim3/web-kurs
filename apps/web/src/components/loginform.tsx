'use client';

import { loginAction, registerAction } from '@/app/login/actions';
import {
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useActionState, useState } from 'react';

const USERNAME_MAX_LENGTH = 25;
const USERNAME_REGEX = /^[a-zA-Zа-яА-ЯёЁ0-9_ ]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  password2?: string;
}

interface Values {
  username: string;
  email: string;
  password: string;
  password2: string;
}

function validate(values: Values, isLogin: boolean): FormErrors {
  const errors: FormErrors = {};

  if (!isLogin) {
    const name = values.username.trim();
    if (!name) {
      errors.username = 'Enter username';
    } else if (name.length > USERNAME_MAX_LENGTH) {
      errors.username = `Max ${USERNAME_MAX_LENGTH} characters`;
    } else if (!USERNAME_REGEX.test(name)) {
      errors.username = 'Only letters, nums, spaces and underscores';
    }
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Enter email';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Incorrect email';
  }

  if (values.password.length < 8) {
    errors.password = 'Password must be 8+ characters';
  }
  if (!values.password) {
    errors.password = 'Enter password';
  }

  if (!isLogin) {
    if (!values.password2) {
      errors.password2 = 'Confirm password';
    } else if (values.password !== values.password2) {
      errors.password2 = 'Password mismatch';
    }
  }

  return errors;
}

export default function LoginForm() {
  const [values, setValues] = useState<Values>({
    username: '',
    email: '',
    password: '',
    password2: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLogin, setLoginPage] = useState<boolean>(false);

  const [state, formAction, isPending] = useActionState(loginAction, undefined);
  const [stateReg, formRegAction, isPendingReg] = useActionState(
    registerAction,
    undefined
  );

  const emailTaken = stateReg?.error === 'EMAIL_TAKEN' && stateReg.email === values.email.trim().toLowerCase();

  const emailError =
    errors.email ?? (emailTaken ? 'This email is already registered' : undefined);

  const formError = isLogin
    ? state?.error
    : stateReg?.error === 'FAILED'
      ? 'Something went wrong. Try again.'
      : undefined;
  const pending = isLogin ? isPending : isPendingReg;

  const handleChange =
    (field: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));

      setErrors((prev) => {
        const next = { ...prev, [field]: undefined };
        if (field === 'password') next.password2 = undefined;
        return next;
      });
    };

  const changeToLogin = () => {
    setLoginPage((prev) => !prev);
    setValues({ username: '', email: '', password: '', password2: '' });
    setErrors({});
  };

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const validationErrors = validate(values, isLogin);
    if (Object.keys(validationErrors).length > 0) {
      e.preventDefault();
      setErrors(validationErrors);
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        boxSizing: 'border-box',
      }}
    >
      <Typography variant="h5" sx={{ mb: 2 }}>
        {isLogin ? 'Login' : 'Register'}
      </Typography>

      <Paper sx={{ maxWidth: 400, width: '100%' }}>
        <Stack
          component="form"
          action={isLogin ? formAction : formRegAction}
          onSubmit={handleSubmit}
          noValidate
          spacing={1.5}
          sx={{ p: { xs: 2, sm: 4 } }}
        >
          {!isLogin && (
            <TextField
              name="username"
              label="Username"
              variant="outlined"
              value={values.username}
              onChange={handleChange('username')}
              error={!!errors.username}
              helperText={
                errors.username ??
                `${values.username.trim().length}/${USERNAME_MAX_LENGTH}`
              }
            />
          )}

          <TextField
            name="email"
            label="Email"
            type="email"
            variant="outlined"
            value={values.email}
            onChange={handleChange('email')}
            error={!!emailError}
            helperText={emailError}
          />

          <TextField
            name="password"
            label="Password"
            type="password"
            variant="outlined"
            value={values.password}
            onChange={handleChange('password')}
            error={!!errors.password}
            helperText={errors.password}
          />

          {!isLogin && (
            <TextField
              label="Confirm Password"
              type="password"
              variant="outlined"
              value={values.password2}
              onChange={handleChange('password2')}
              error={!!errors.password2}
              helperText={errors.password2}
            />
          )}

          <Button type="submit" variant="contained" disabled={pending}>
            {pending ? 'Wait...' : isLogin ? 'Log In' : 'Sign Up'}
          </Button>

          <Link
            component="button"
            type="button"
            variant="body1"
            underline="hover"
            onClick={changeToLogin}
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </Link>
        </Stack>
      </Paper>
    </Box>
  );
}