import {makeAutoObservable} from "mobx";

class AuthStore {
    isAuth: boolean = false
    login: string | undefined = undefined
    isLoading = true

    constructor() {
        makeAutoObservable(this)
    }

    setAuth = (value: boolean)=> {
        this.isAuth = value
    }

    setLogin = (login: string) => {
        this.login = login
    }

    setIsLoading = (isLoading: boolean) => {
        this.isLoading = isLoading
    }

    clearData = (): void => {
        this.isAuth = false
        this.login = undefined
    }

}

export default new AuthStore()