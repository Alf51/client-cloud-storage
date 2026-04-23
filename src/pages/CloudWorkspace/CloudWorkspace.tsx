import {observer} from "mobx-react-lite";
import {useState} from "react";
import {StorageExplorer} from "../../domains/security/components/StorageExplorer.tsx";
import {TrashExplorer} from "../../domains/trash/components/TrashExplorer.tsx";
import {SearchExplorer} from "../../domains/security/components/SearchExplorer.tsx";
import SearchStore from "../../domains/search/store/SearchStore.ts";
import {logout} from "../../domains/security/apiClient.ts";


type ViewMode = 'DRIVE' | 'TRASH' | 'SEARCH';

export const CloudWorkspace = observer(() => {
    //todo Состояние: какая страница сейчас открыта, передлать на роутинг
    const [currentView, setCurrentView] = useState<ViewMode>('DRIVE');
    const [searchInput, setSearchInput] = useState("");

    const renderContent = () => {
        switch (currentView) {
            case 'DRIVE':
                return <StorageExplorer />;
            case 'TRASH':
                return <TrashExplorer />;
            case 'SEARCH':
                return <SearchExplorer onNavigateToDrive={() => setCurrentView('DRIVE')} />;
            default:
                return <StorageExplorer />;
        }
    };

    const handleSearch = () => {
        if (searchInput.trim()) {
            SearchStore.performSearch(searchInput);
            setCurrentView('SEARCH');
        }
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>

            <aside style={{
                width: '250px',
                backgroundColor: '#f8f9fa',
                borderRight: '1px solid #ddd',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
            }}>
                <div style={{ fontWeight: 'bold', fontSize: '20px', marginBottom: '20px' }}>
                    ☁️ Мое Облако
                </div>

                <button
                    onClick={() => setCurrentView('DRIVE')}
                    style={{ fontWeight: currentView === 'DRIVE' ? 'bold' : 'normal', textAlign: 'left', padding: '8px' }}
                >
                    📁 Мой диск
                </button>
                <button
                    onClick={() => setCurrentView('TRASH')}
                    style={{ fontWeight: currentView === 'TRASH' ? 'bold' : 'normal', textAlign: 'left', padding: '8px' }}
                >
                    🗑 Корзина
                </button>
                <button onClick={logout}>Выйти</button>
            </aside>

            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>

                <header style={{ padding: '10px 20px', borderBottom: '1px solid #ddd', display: 'flex', gap: '10px' }}>
                    <input
                        type="text"
                        placeholder="Искать на Диске..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') handleSearch() }}
                        style={{ flex: 1, padding: '8px', fontSize: '16px' }}
                    />
                    <button onClick={handleSearch} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                        🔍 Найти
                    </button>
                </header>

                <main style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
                    {renderContent()}
                </main>

            </div>

        </div>
    );
});

export default CloudWorkspace;