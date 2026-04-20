import {FileActions} from "./FileActions.tsx";
import {JSX} from "react";

export interface StorageToolbarProps {
    selectedResourceId: string | null;
    currentName: string;
    currentFullPath: string;
    isMenuOpen: boolean;
    onToggleMenu: () => void;
    ignoreClass: string;
}

export const ResourceToolbar = ({
                                   selectedResourceId,
                                   currentName,
                                   currentFullPath,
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
                    <FileActions
                        onToggle={onToggleMenu}
                        isOpen={isMenuOpen}
                        fullPath={currentFullPath}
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