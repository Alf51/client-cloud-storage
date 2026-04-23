import {observer} from "mobx-react-lite";
import React, {useRef, useState} from "react";
import {CreateDirModal} from "./CreateDirModal.tsx";
import {createEmptyDir, upload} from "../../storage/storage.ts";
import StorageStore from "../../storage/store/StorageStore.ts";

export const UploadButton = observer(() => {
    const [isDirMode, setIsDirMode] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const dirInputRef = useRef<HTMLInputElement>(null);


    const handleCreateDirSubmit = async (folderName: string) => {
        try {
            await createEmptyDir(StorageStore.currentPath, folderName);
            await StorageStore.fetchDirContent(StorageStore.currentPath);

            setIsCreateModalOpen(false);
        } catch (error) {
            console.error('Ошибка при создании папки: ', error);
            alert(error)
        }
    }

    const handleDirButtonClick = () => {
        if (isDirMode) {
            dirInputRef.current?.click();
        } else {
            fileInputRef.current?.click();
        }
    }

    // const handleCreateDirButtonClick = () => {
    //     await createEmptyDir()
    //     await StorageStore.fetchDirContent(StorageStore.currentPath);
    // }

    const toggleMod = () => {
        setIsDirMode(!isDirMode);
    }

    const handleFileUploader = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const filesList = event.target.files;
        if (!filesList || filesList.length === 0) {
            return
        }

        const fileArray = Array.from(filesList);
        console.log('Собранные файлы из ввода: ', fileArray);

        StorageStore.setIsLoading(true)
        try {
            await upload(fileArray, StorageStore.currentPath);
            await StorageStore.fetchDirContent(StorageStore.currentPath);
        } catch (error) {
            console.log('Ошибка при отправке файлов ' + error)
        } finally {
            StorageStore.setIsLoading(false)
            event.target.value = '';
        }
    }


    return (
        <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
            <label>
                <input type="checkbox" checked={isDirMode} onChange={toggleMod} />
                Режим загрузки папок
            </label>

            {isDirMode ? (
                    <input
                        type="file"
                        {...{webkitdirectory: "true"}}
                        ref={dirInputRef}
                        hidden
                        onChange={handleFileUploader}
                    />
                ) :
                <input
                    type="file"
                    multiple
                    ref={fileInputRef}
                    hidden
                    onChange={handleFileUploader}
                />

            }

            <button onClick={handleDirButtonClick}>{isDirMode ? 'загрузить папку' : 'загрузить файл'}</button>
            <button onClick={() => setIsCreateModalOpen(true)}>
                создать папку
            </button>

            {isCreateModalOpen && (
                <CreateDirModal
                    onClose={() => setIsCreateModalOpen(false)}
                    onSubmit={handleCreateDirSubmit}
                />
            )}
        </div>
    )
})