import {JSX} from "react";
import {TrashActions} from "./TrashActions.tsx";

interface StorageToolbarProps {
    selectedResourceId: string | null;
    currentName: string;
    uuid: string;
    isMenuOpen: boolean;
    onToggleMenu: () => void;
    ignoreClass: string;
}

//todo Переиспользовать ResourceToolbar вместо TrashToolbar ! Их можно обхединить
export const TrashToolbar = ({
                                    selectedResourceId,
                                    currentName,
                                    uuid,
                                    isMenuOpen,
                                    onToggleMenu,
                                    ignoreClass
                                }: StorageToolbarProps): JSX.Element => {
    return (
        //todo грязно: убрать ccs в класс, и на компоненты разбить
        <div style={{minHeight: '40px', display: 'flex', alignItems: 'center', margin: '10px 0'}}>
            {selectedResourceId ? (
                <div className={ignoreClass} style={{display: 'flex', alignItems: 'center'}}>
        <span style={{marginRight: '15px', fontWeight: 'bold'}}>
                    Выбран: {currentName}
        </span>
                    <TrashActions
                        onToggle={onToggleMenu}
                        isOpen={isMenuOpen}
                        uuid={uuid}
                    />
                </div>
            ) : (
                <span style={{
                    color: 'gray',
                    fontStyle: 'italic'
                }}>Выберите файл или папку для действий...</span>
            )}
        </div>
    );
};