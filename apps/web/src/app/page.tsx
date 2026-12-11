'use client';

import { AuthResponse } from '@webserver-kurs/contracts';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function HomePage() {
  // Храним ник текущего пользователя (null = не залогинен)
  const [username, setUsername] = useState<string | null>(null);

  // 2. Обработчик формы логина
  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // Обязательно, чтобы браузер принял Set-Cookie от Hono
      body: JSON.stringify({
        email: formData.get('email'),
        password: formData.get('password'),
      }),
    });

    const data: AuthResponse = await res.json();

    if ('username' in data) {
      setUsername(data.username);
    }
  }

  // 3. Обработчик выхода
  async function handleLogout() {
    await fetch('/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    setUsername(null);
  }

  return (
    <main>
      <body>
        <div className={styles.nickname}>{username ? (
          <div className={styles.nickbox}>
            <span>Hello, <b>{username}</b>!</span>
            <button onClick={handleLogout}>Logout</button>
          </div>) : (<span>Log in:</span>)}
        </div>

        {!username && (
        <form className={styles.form} onSubmit={handleLogin}>
          <input className={styles.inputfield} name="email" type="email" placeholder="Email" required />
          <input className={styles.inputfield} name="password" type="password" placeholder="Password" required />
          <button className={styles.button} type="submit">Log In</button>
        </form>
      )}
      </body>


    </main>
  );
}
