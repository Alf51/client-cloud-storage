import {makeAutoObservable, runInAction} from "mobx";
import {StorageObject} from "../storage/api/storageApi.ts";
import {getDirContentInfo} from "../storage/storage.ts";

class StorageStore {
    storageObjects: StorageObject[] = [];
    isLoading: boolean = false;
    currentPath: string = "/";

    constructor() {
        makeAutoObservable(this)
    }

    setStorageObjects = (storageObjects: StorageObject[]): void => {
        this.storageObjects = storageObjects;
    }

    setIsLoading = (isLoading: boolean): void => {
        this.isLoading = isLoading;
    }

    setCurrentPath = (path: string): void => {
        this.currentPath = path;
    }

    fetchDirContent = async (path: string): Promise<void> => {
        const newPath = path || '/'
        this.setIsLoading(true);
        try {
            const objectsList = await getDirContentInfo(newPath);
            runInAction(() => {
                this.setStorageObjects(objectsList)
                this.setCurrentPath(newPath);

            })
            console.trace('Данные получены: ', objectsList);
        } catch (error) {
            console.error('Не удалось загрузить данные: ' + error);
        } finally {
            runInAction(() => {
                this.setIsLoading(false);
            })
        }

    }
}

export default new StorageStore();