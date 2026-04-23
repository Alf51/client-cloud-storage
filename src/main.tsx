import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './app/index.css'
import {BrowserRouter} from "react-router-dom";
import {AppRouter} from "./app/AppRouter.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <AppRouter/>
        </BrowserRouter>
    </StrictMode>,
)
