import {useState} from "react";
import '../../../common/css/storage.css'
import {MoveFileModal} from "./MoveFileModal.tsx";
import {StorageObject} from "../../storage/api/storageApi";
import {downloadResource, getResourceInfo, markAsDelete, moveObject} from "../../storage/storage";
import StorageStore from "../../storage/store/StorageStore";

interface FileActionsProps {
    fullPath: string;
    isOpen: boolean;
    onToggle: () => void;
}

export const FileActions = ({fullPath, onToggle, isOpen}: FileActionsProps) => {
    const [infoData, setInfoData] = useState<StorageObject | null>(null)
    const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);

    const handleOpenMoveModal = () => {
        onToggle();
        setIsMoveModalOpen(true);
    }

    const handleGetInfo = async () => {
        onToggle();

        try {
            const data = await getResourceInfo(fullPath);
            setInfoData(data)
        } catch (error) {
            console.error('Не удалось получить информацию о ресурсе: ' + error)
        }
    }

    const handleDelete = async () => {
        onToggle()
        try {
            await markAsDelete(fullPath);
            await StorageStore.fetchDirContent(StorageStore.currentPath)
        } catch (error) {
            console.error('Ошибка при удаление ресурса: ' + error)
        }
    }

    const handleMoveObject = async (newPath: string) => {
        try {
            await moveObject(fullPath, newPath);
            await StorageStore.fetchDirContent(StorageStore.currentPath);
            setIsMoveModalOpen(false);
        } catch (error) {
            console.error('Ошибка при перемещении/переименовании: ' + error);
            alert('Ошибка при перемещении/переименовании: ' + error);
        }
    }

    const handleDownloadObject = async () => {
        onToggle()
        try {
            await downloadResource(fullPath);
            await StorageStore.fetchDirContent(StorageStore.currentPath);
        } catch (error) {
            console.error('Ошибка при скачивание: ' + error);
        }
    }

    return (
        <div style={{position: 'relative', display: 'inline-block', marginLeft: 'auto'}}>

            <button
                onClick={onToggle}
                className="action-button"
            >
                ⋮
            </button>

            {/*//todo можно в отдельный компонент, например как мапа, где имя файла и метод. А в компонените списком пройтист и насоздавать кноппок*/}
            {isOpen && (
                <div className="actions-menu">

                    <button onClick={handleGetInfo} className="sub-file-action-menu">
                        Свойства
                    </button>
                    <button onClick={handleDelete} className="sub-file-action-menu">
                        Удалить
                    </button>
                    <button onClick={handleOpenMoveModal} className="sub-file-action-menu">
                        Переместить/переименовать
                    </button>
                    <button onClick={handleDownloadObject} className="sub-file-action-menu">
                        скачать
                    </button>
                    {/* места для будущих кнопок: */}
                </div>
            )}


            {/* todo в отдельный компонент вынести всплывающие модальное окно */}
            {infoData && (
                <div style={{
                    position: 'fixed',
                    top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    background: 'white', padding: '20px', borderRadius: '8px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 100, minWidth: '250px'
                }}>
                    <h3 style={{marginTop: 0}}>Свойства ресурса</h3>
                    <p><strong>Имя:</strong> {infoData.name}</p>
                    <p><strong>Тип:</strong> {infoData.type === 'DIRECTORY' ? 'Папка' : 'Файл'}</p>

                    {infoData.type === 'FILE' && (
                        <p><strong>Размер:</strong> {infoData.size} байт</p>
                    )}

                    <p><strong>Путь:</strong> {infoData.path}</p>

                    <button onClick={() => setInfoData(null)}
                            style={{marginTop: '15px', width: '100%', padding: '8px'}}>
                        Закрыть
                    </button>
                </div>
            )}

            {isMoveModalOpen && (
                <MoveFileModal
                    currentPath={fullPath}
                    onClose={() => setIsMoveModalOpen(false)}
                    onSubmit={handleMoveObject}
                />
            )}
        </div>
    )
}