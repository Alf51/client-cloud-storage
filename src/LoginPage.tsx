import './App.css'
import {ChangeEvent, useState} from "react";
import {makeLogin, makeRegistration} from "./security/makeConect.ts";
import {observer} from "mobx-react-lite";
import styles from './css/LoginPage.module.css';

type AuthMode = 'LOGIN' | 'REGISTER';

export const LoginPage = observer(() => {
    const [authMode, setAuthMode] = useState<AuthMode>('LOGIN');
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')

    const handlerInputLogin = (event: ChangeEvent<HTMLInputElement>) => {
        setLogin(event.target.value)
    }

    const handlerInputPassword = (event: ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value)
    }

    const handlerInputName = (event: ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value)
    }

    const toggleMode = () => {
        setPassword('')
        setName('')
        setLogin('')
        const currentAuthMode = authMode === 'LOGIN' ? 'REGISTER' : 'LOGIN'
        setAuthMode(currentAuthMode)
    };

    const handleSubmit = () => {
        if (authMode === 'LOGIN') {
            makeLogin(login, password)
        } else {
            makeRegistration(login, password, name)
        }
    };

    const isFormValid = authMode === 'LOGIN'
        ? login.trim() !== '' && password.trim() !== ''
        : login.trim() !== '' && password.trim() !== '' && name.trim() !== '';

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.title}>
                    {authMode === 'LOGIN' ? 'Вход в Облако' : 'Регистрация'}
                </h2>

                <div className={styles.inputGroup}>
                    <label className={styles.label}>Логин</label>
                    <input
                        className={styles.input}
                        value={login}
                        onChange={handlerInputLogin}
                    />
                </div>

                {authMode === 'REGISTER' && (
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Имя</label>
                        <input
                            type="text"
                            className={styles.input}
                            onChange={handlerInputName}
                            value={name}
                        />
                    </div>

                )}

                <div className={styles.inputGroup}>
                    <label className={styles.label}>Пароль</label>
                    <input
                        type="password"
                        className={styles.input}
                        value={password}
                        onChange={handlerInputPassword}
                    />
                </div>

                <div style={{display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px'}}>
                    <button
                        className={styles.buttonPrimary}
                        onClick={handleSubmit}
                        disabled={!isFormValid}
                    >
                        {authMode === 'LOGIN' ? 'Войти' : 'Создать аккаунт'}
                    </button>
                </div>

                <div className={styles.toggleText}>
                    {authMode === 'LOGIN' ? (
                        <span>
                            Нет аккаунта? <span className={styles.toggleLink}
                                                onClick={toggleMode}>Зарегистрироваться</span>
                        </span>
                    ) : (
                        <span>
                            Уже есть аккаунт? <span className={styles.toggleLink} onClick={toggleMode}>Войти</span>
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
});

export default LoginPage
