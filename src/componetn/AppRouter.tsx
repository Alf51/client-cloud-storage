import {Navigate, Route, Routes} from "react-router-dom";
import CloudWorkspace from "./CloudWorkspace.tsx";
import LoginPage from "../LoginPage.tsx";
import AuthStore from "../state_manager/AuthStore.ts";
import {makeMe} from "../security/makeConect.ts";
import {useEffect} from "react";
import {observer} from "mobx-react-lite";

export const AppRouter = observer(() => {

    useEffect(() => {
        makeMe().then(dto => {
            AuthStore.setLogin(dto.username)
            AuthStore.setAuth(true)
        } ).catch(
            error => {
                console.warn("авторизации: " + error)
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