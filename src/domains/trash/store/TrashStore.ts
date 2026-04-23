import {makeAutoObservable, runInAction} from "mobx";
import {TrashResourcesDto} from "../../storage/api/storageApi.ts";
import {getTrash} from "../../storage/storage.ts";

    class TrashStore {
        private trashObjects: TrashResourcesDto[] = [];
        private isLoading: boolean = false;

        constructor() {
            makeAutoObservable(this)
        }


        getTrashObjects = (): TrashResourcesDto[] => {
            return this.trashObjects;
        }

        setTrashObjects= (trashObjects: TrashResourcesDto[]) => {
            this.trashObjects = trashObjects
        }

        getIsLoading = (): boolean => {
            return this.isLoading;
        }

        setIsLoading = (isLoading: boolean) => {
            this.isLoading = isLoading;
        }

        fetchTrashResources = async(): Promise<void> =>  {
            try {
                this.isLoading = true;
                const trashList = await getTrash()

                runInAction(() => {
                    this.setTrashObjects(trashList)
                })
                console.log('Корзина получена: ', trashList)
            } catch (error) {
                console.error('Не удалось загрузить данные: ', error);
            } finally {
                runInAction(() => {
                    this.setIsLoading(false);
                })
            }

        }
    }

    export default new TrashStore()