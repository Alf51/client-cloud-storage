import {useState} from "react";

interface CreateDirModalProps {
    onClose: () => void;
    onSubmit: (folderName: string) => void;
}

export function CreateDirModal({ onClose, onSubmit }: CreateDirModalProps) {
    const [folderName, setFolderName] = useState('');

    return (
        <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 100, minWidth: '300px'
        }}>
            <p>Введите имя новой папки:</p>

            <input
                type="text"
                value={folderName}
                placeholder="Новая папка"
                onChange={e => setFolderName(e.target.value)}
                style={{ width: '100%', padding: '8px', marginBottom: '15px' }}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button onClick={onClose}>Отмена</button>
                <button
                    disabled={folderName.trim() === ''}
                    onClick={() => onSubmit(folderName)}
                >
                    Создать
                </button>
            </div>
        </div>
    )
}