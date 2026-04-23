import {StorageObject} from "../../domains/storage/api/storageApi.ts";

interface FileInfoModalProps {
    infoData: StorageObject;
    onClose: () => void;
}

export const FileInfoModal = ({ infoData, onClose }: FileInfoModalProps) => {
    return (
        <div className="modal-overlay" style={{ /* лучше вынести стили в CSS */
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 100, minWidth: '250px'
        }}>
            <h3 style={{ marginTop: 0 }}>Свойства ресурса</h3>
            <p><strong>Имя:</strong> {infoData.name}</p>
            <p><strong>Тип:</strong> {infoData.type === 'DIRECTORY' ? 'Папка' : 'Файл'}</p>

            {infoData.type === 'FILE' && (
                <p><strong>Размер:</strong> {infoData.size} байт</p>
            )}

            <p><strong>Путь:</strong> {infoData.path}</p>

            <button onClick={onClose} style={{ marginTop: '15px', width: '100%', padding: '8px' }}>
                Закрыть
            </button>
        </div>
    );
};