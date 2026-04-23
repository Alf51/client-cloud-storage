import '../../../common/css/storage.css'
import TrashStore from "../store/TrashStore.ts";
import {deleteResource, restoreObject} from "../../storage/storage";
import {ConflictError} from "../../storage/exeptions/exeptions";

interface FileActionsProps {
    uuid: string;
    isOpen: boolean;
    onToggle: () => void;
}

export const TrashActions = ({uuid, onToggle, isOpen}: FileActionsProps) => {

    const handleDelete = async () => {
        onToggle()
        try {
            await deleteResource(uuid);
            await TrashStore.fetchTrashResources()
        } catch (error) {
            console.error('Ошибка при удаление ресурса: ' + error)
            alert("Произошла ошибка при удаление ресурса");
        }
    }

    const handleRestoreObject = async () => {
        onToggle()
        try {
            await restoreObject(uuid);
            await TrashStore.fetchTrashResources()
        } catch (error) {
            if (error instanceof ConflictError) {
                alert(error.message + "\nПожалуйста, переименуйте существующий файл.");
            } else {
                console.error('Ошибка при восстановлении файла:', error);
                alert("Произошла ошибка при восстановлении файла.");
            }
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

            {isOpen && (
                <div className="actions-menu">

                    <button onClick={handleDelete} className="sub-file-action-menu">
                        Удалить безвозвратно
                    </button>
                    <button onClick={handleRestoreObject} className="sub-file-action-menu">
                        восстановить
                    </button>
                    {/* места для будущих кнопок: */}
                </div>
            )}

        </div>
    )
}