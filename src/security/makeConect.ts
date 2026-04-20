import AuthStore from "../state_manager/AuthStore.ts";
import {apiFetch} from "../storage/api/storageApi.ts";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || `http://localhost/api/`;

export const makeRegistration: (username: string, password: string, name: string) => Promise<boolean> = async (username: string, password: string, name: string) => {
    const {setAuth, setLogin} = AuthStore

    const json = JSON.stringify({username, password, name})
    const result = await apiFetch(`${API_BASE_URL}auth/sign-up`, {
        method: 'POST',
        body: json,
        headers: {
            'Content-Type': 'application/json'
        },
    })

    if (result.status === 201) {
        alert('Пользователь ' + username + ' зарегистрирован')
        setAuth(true)
        setLogin(username)
        return true;
    } else {

        const body: string = await result.json()
        const message = JSON.stringify(body)

        switch (result.status) {
            case 400: {
                alert("ошибки валидации: " + message)
                break
            }
            case 409: {
                alert('Логин= ' + username + ' занят')
                break
            }
            default: {
                alert('Неизвестная ошибка')
            }
        }


        //todo может это логировать, а по коду выводить локализованное сообщение ? Это пока заглушка
        console.warn(message)
        return false;
    }
}


export const makeLogin: (login: string, password: string) => Promise<boolean> = async (login: string, password: string) => {
    const {setAuth, setLogin} = AuthStore

    const username = String(login)
    const json = JSON.stringify({username, password});

    const result = await apiFetch(
        `${API_BASE_URL}auth/sign-in`,
        {
            method: 'POST',
            body: json,
            headers: {
                'Content-Type': 'application/json'
            },
        }
    )

    if (result.ok) {
        setAuth(true)
        setLogin(login)
        console.info("AUTH_SUCCESS: login=" + login)
        return true
    } else {

        const body: string = await result.json()
        const message = JSON.stringify(body)

        switch (result.status) {
            case 400: {
                alert("ошибки валидации: " + message)
                break
            }
            default: {
                alert('Неизвестная ошибка')
            }
        }

        return false
    }
}


export const makeMe: () => Promise<UsernameDto> = async (): Promise<UsernameDto> => {
    const result = await apiFetch(`${API_BASE_URL}user/me`, {
        method: 'GET'
    })

    return result.json()
}

export const logout: () => Promise<boolean> = async () => {
    const result = await apiFetch(`${API_BASE_URL}auth/sign-out`, {
        method: 'Post'
    })

    const {login} = AuthStore

    if (result.ok) {
        //Вот тут сделать редирирект и мб какой-то стор, который проверяет, что всё ок.
        //Или вообще сделать подключение по веб сокет, хотя тут явно лишнее в проекте
        console.info("LOGOUT_SUCCESS: login=" + login)
    } else {
        switch (result.status) {
            case 401: {
                console.info('Запрос исполняется неавторизованным юзером')
                break
            }
            default: {
                alert('Неизвестная ошибка')
            }
        }
    }
    AuthStore.clearData()
    return true
}

export interface UsernameDto {
    username: string;
}