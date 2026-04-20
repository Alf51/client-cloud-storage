import StorageStore from "../state_manager/StorageStore.ts";
import {observer} from "mobx-react-lite";
import {ObjectsList} from "./ObjectsList.tsx";
import {NavigatePanel} from "./NavigatePanel.tsx";
import {useCallback, useEffect, useState} from "react";
import {UploadButton} from "./UploadButton.tsx";
import {FileUploaderZone} from "./fileUploaderZone.tsx";
import "../css/storage.css";
import {StorageResourceType, StorageObject} from "../storage/api/storageApi.ts";
import {ResourceToolbar} from "./ResourceToolbar.tsx";

export const StorageExplorer = observer(() => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [selectedResourceId, setSelectedResourceId] = useState<string | null>(null);
    const [currentPath, setCurrentPath] = useState<string>("");
    const [currentName, setCurrentName] = useState<string>("");

    const handleDoubleItemClick = (storObj: StorageObject) => {
        if (storObj.type === StorageResourceType.DIRECTORY) {
            const newPath = StorageStore.currentPath + storObj.name;
            StorageStore.fetchDirContent(newPath);
        }
    }

    const handleItemClick = (storObject: StorageObject) => {
        setSelectedResourceId(storObject.name);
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

    useEffect(() => {
        StorageStore.fetchDirContent(StorageStore.currentPath);
    }, []);

    const IGNORE_CLASS = "ignore-selection-clear";

    return (
        <FileUploaderZone>
            <NavigatePanel path={StorageStore.currentPath} onChangePath={StorageStore.fetchDirContent}/>
            <UploadButton/>

            <ResourceToolbar
                selectedResourceId={selectedResourceId}
                currentName={currentName}
                currentFullPath={currentPath + currentName}
                isMenuOpen={isMenuOpen}
                onToggleMenu={handleToggleMenu}
                ignoreClass={IGNORE_CLASS}
            />

            {(!StorageStore.isLoading ? (
                <ObjectsList
                    items={StorageStore.storageObjects}
                    onItemClick={handleItemClick}
                    onItemDoubleClick={handleDoubleItemClick}
                    selectedId={selectedResourceId}
                    onClearSelection={handleClearSelection}
                    ignoreClickClass={IGNORE_CLASS}

                    getId={(item) => item.name}
                    getName={(item) => item.type === StorageResourceType.DIRECTORY ? item.name.replace('/', '') : item.name}
                    getTypeDisplay={(item) => (item.type === StorageResourceType.DIRECTORY ? '📁' : "📄")}
                />
            ) : <div>Загрузка....</div>)}
        </FileUploaderZone>
    );
});

