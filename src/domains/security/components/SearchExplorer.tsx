import {observer} from "mobx-react-lite";
import {useCallback, useState} from "react";
import {ResourceToolbar} from "./ResourceToolbar.tsx";
import StorageStore from "../../storage/store/StorageStore";
import {StorageObject, StorageResourceType} from "../../storage/api/storageApi";
import SearchStore from "../../search/store/SearchStore";
import {ObjectsList} from "../../../common/components/ObjectsList";

interface SearchExplorerProps {
    onNavigateToDrive: () => void;
}

export const SearchExplorer = observer(({onNavigateToDrive}:SearchExplorerProps ) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [selectedResourceId, setSelectedResourceId] = useState<string | null>(null);
    const [currentPath, setCurrentPath] = useState<string>("");
    const [currentName, setCurrentName] = useState<string>("");

    const handleDoubleItemClick = (storObj: StorageObject) => {
        if (storObj.type === StorageResourceType.DIRECTORY) {
            const newPath = storObj.path + storObj.name;
            StorageStore.setCurrentPath(newPath);
            onNavigateToDrive()
        }
    }

    const handleItemClick = (storObject: StorageObject) => {
        setSelectedResourceId(storObject.path + storObject.name);
        setCurrentPath(storObject.path);
        setCurrentName(storObject.name);
        setIsMenuOpen(false);
    }

    const handleToggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    const handleClearSelection = useCallback(() => {
        setSelectedResourceId(null);
        setIsMenuOpen(false);
    }, [])

    const IGNORE_CLASS = "ignore-selection-clear";

    return (
        <div>
            <h3 style={{margin: '0 0 20px 0'}}>
                Результаты поиска по запросу: "{SearchStore.lastQuery}"
            </h3>
            <ResourceToolbar
                selectedResourceId={selectedResourceId}
                currentName={currentName}
                currentFullPath={currentPath + currentName}
                isMenuOpen={isMenuOpen}
                onToggleMenu={handleToggleMenu}
                ignoreClass={IGNORE_CLASS}
            />

            {(!SearchStore.isLoading ? (
                <ObjectsList
                    items={SearchStore.searchResults}
                    onItemClick={handleItemClick}
                    onItemDoubleClick={handleDoubleItemClick}
                    selectedId={selectedResourceId}
                    onClearSelection={handleClearSelection}
                    ignoreClickClass={IGNORE_CLASS}

                    getId={(item) => item.path + item.name}
                    getName={(item) => item.type === StorageResourceType.DIRECTORY ? item.name.replace('/', '') : item.name}
                    getTypeDisplay={(item) => (item.type === StorageResourceType.DIRECTORY ? '📁' : "📄")}
                    getSubtitle={(item) => item.path === '/' ? '' : `   (в папке: ${item.path})`}
                />
            ) : <div>Поиск....</div>)}
        </div>
    );
});