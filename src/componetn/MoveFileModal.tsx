import {useState} from "react";

interface MoveFileProps {
    currentPath: string;
    onClose: () => void;
    onSubmit: (newPath: string) => void;
}

export function MoveFileModal({currentPath, onClose, onSubmit}: MoveFileProps) {
    const [newPath, setNewPath] = useState(currentPath);

    const handelInput = (input: string) => {
        setNewPath(input);
    }

    const removeSuffixDir = (fileName: string): string => {
        return fileName.endsWith('/') ? fileName.slice(0, -1) : fileName;
    }

    return (
        <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'white', padding: '20px', borderRadius: '8px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 100, minWidth: '300px'
        }}>
            <h3 style={{marginTop: 0}}>Перемещение файла</h3>

            <p>Текущий путь: <strong>{currentPath}</strong></p>

            <input
                type="text"
                value={removeSuffixDir(newPath)}
                onChange={ e => handelInput(e.target.value) }
                style={{width: '100%', padding: '8px', marginBottom: '15px'}}
            />

            <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
                <button onClick={onClose}>Отмена</button>

                <button disabled={newPath.trim() === '' || newPath.trim() === currentPath} onClick={() => onSubmit(newPath)}>Переместить/переименовать</button>
            </div>
        </div>
    )
}