import {observer} from "mobx-react-lite";
import TrashStore from "../store/TrashStore.ts";
import {useEffect, useState} from "react";
import {TrashToolbar} from "./TrashToolbar.tsx";
import {StorageResourceType, TrashResourcesDto} from "../../storage/api/storageApi";
import {ObjectsList} from "../../../common/components/ObjectsList";

export const TrashExplorer = observer(() => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [selectedResourceId, setSelectedResourceId] = useState<string | null>(null);
    const [currentUuid, setCurrentUuid] = useState<string>("");
    const [currentName, setCurrentName] = useState<string>("");

    const handleItemClick = (trashObj: TrashResourcesDto) => {
        setSelectedResourceId(trashObj.dataName);
        setCurrentUuid(trashObj.uuid);
        setCurrentName(trashObj.dataName);
        setIsMenuOpen(false);
    }

    const handleClearSelection = () => {
        setSelectedResourceId(null);
        setIsMenuOpen(false);
    }

    const handleToggleMenu = (): void => {
        setIsMenuOpen(!isMenuOpen);
    }

    useEffect(() => {
        TrashStore.fetchTrashResources()
    }, []);

    const IGNORE_CLASS = "ignore-selection-clear";

    return (
        <div>

            <TrashToolbar
                selectedResourceId={selectedResourceId}
                currentName={currentName}
                uuid={currentUuid}
                isMenuOpen={isMenuOpen}
                onToggleMenu={handleToggleMenu}
                ignoreClass={IGNORE_CLASS}
            />

            {(!TrashStore.getIsLoading() ? (
                <ObjectsList
                    items={TrashStore.getTrashObjects()}
                    onItemClick={handleItemClick}
                    selectedId={selectedResourceId}
                    onClearSelection={handleClearSelection}
                    ignoreClickClass={IGNORE_CLASS}

                    getId={(item) => item.uuid}
                    getName={(item) => item.dataName}
                    getTypeDisplay={(item) => (item.type === StorageResourceType.DIRECTORY ? '📁' : "📄")}
                />
            ): <div>Загрузка корзины....</div>) }
        </div>
    )
})