import {Navigate, Route, Routes} from "react-router-dom";
import {observer} from "mobx-react-lite";
import {useEffect} from "react";
import AuthStore from "../domains/auth/AuthStore.ts";
import {makeMe} from "../domains/security/apiClient.ts";
import LoginPage from "../pages/LoginPage/LoginPage.tsx";
import CloudWorkspace from "../pages/CloudWorkspace/CloudWorkspace.tsx";

export const AppRouter = observer(() => {

    useEffect(() => {
        makeMe().then(dto => {
            AuthStore.setLogin(dto.username)
            AuthStore.setAuth(true)
        } ).catch(
            error => {
                console.warn("ошибка авторизации авторизации: " + error)
                AuthStore.clearData()
            }
        )
            .finally(() => {
                AuthStore.setIsLoading(false);
            });


    }, []);

    if (AuthStore.isLoading) {
        return <div style={{fontSize: '24px', textAlign: 'center', marginTop: '50px'}}>Загрузка облака... ☁️</div>;
    }

    return (
        <Routes>
            <Route path="/" element={!AuthStore.isAuth ? <LoginPage/> : <Navigate to="/cloud"/>}/>
            <Route path="/cloud" element={AuthStore.isAuth ? <CloudWorkspace/> : <Navigate to="/"/>}/>

            <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
    );
});