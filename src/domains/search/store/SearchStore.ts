import {makeAutoObservable, runInAction} from "mobx";
import {StorageObject} from "../../storage/api/storageApi";
import {fetchSearchResults} from "../../storage/storage";

class SearchStore {
    searchResults: StorageObject[] = [];
    isLoading: boolean = false;
    lastQuery: string = "";

    constructor() {
        makeAutoObservable(this)
    }

    setSearchResults = (searchResults: StorageObject[]): void => {
        this.searchResults = searchResults;
    }

    setIsLoading = (isLoading: boolean): void => {
        this.isLoading = isLoading;
    }

    setLastQuery = (path: string): void => {
        this.lastQuery = path;
    }

    performSearch = async (query: string): Promise<void> => {
        if (!query || !query.trim()) {
            this.setSearchResults([]);
            return;
        }

        this.setIsLoading(true);
        try {
            const objectsList = await fetchSearchResults(query);
            runInAction(() => {
                this.setSearchResults(objectsList)
                this.setLastQuery(query);

            })
            console.trace('Результат поиска: ', objectsList);
        } catch (error) {
            console.error('Не удалось найти данные: ' + error);
        } finally {
            runInAction(() => {
                this.setIsLoading(false);
            })
        }
    }

    clearSearch = () => {
        this.setSearchResults([]);
        this.setLastQuery("");
    }
}

export default new SearchStore()