'use client';

import { AuthResponse } from '@webserver-kurs/contracts';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { ZodEnum } from 'zod';

type User = {
  username: string;
  role?: string;
};

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        email: formData.get('email'),
        password: formData.get('password'),
      }),
    });

    const data: AuthResponse = await res.json();

    if ('username' in data && data.username) {
      setUser({username: data.username, role: data.role})
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    setUser(null);
  }

  useEffect(() => {
      const checkAuth = async () => {
        try {
          const res = await fetch('/api/auth/me'); 

          if (res.ok) {
            const data: AuthResponse = await res.json();
            console.log(`(Client NextJS) ${data}`)
            if ('username' in data && data.username) {
              setUser({username: data.username, role: data.role})
            } 
            else setUser(null);
          } else {
            setUser(null);
          }
        } catch (error) {
          setUser(null);
        } finally {
          setIsLoading(false);
        }
      };

      checkAuth();
  }, []);
  if (isLoading) return <main className={styles.skeleton} aria-busy="true"><h2>Loading...</h2></main>;
  return (
    <main>
      {user?.username ? (
        <div className={styles.nickname}>
          <div className={styles.nickbox}>
            <span>Hello, <b>{user.username}</b>!</span>
            <button type="button" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.nickname}>
            <span>Log in:</span>
          </div>
          <form className={styles.form} onSubmit={handleLogin}>
            <input className={styles.inputfield} name="email" type="email" placeholder="Email" required />
            <input className={styles.inputfield} name="password" type="password" placeholder="Password" required />
            <button className={styles.button} type="submit">Log In</button>
          </form>
        </>
      )}
    </main>
  );
}
