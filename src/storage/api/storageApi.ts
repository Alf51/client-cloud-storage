import AuthStore from "../../state_manager/AuthStore.ts";

export interface StorageObject {
    path: string;
    name: string;
    size?: number;
    type: StorageResourceType;
}


export interface TrashResourcesDto {
    uuid: string;
    dataName: string;
    deleteAt: Date;
    type: StorageResourceType;
    size: bigint;
}

export interface DirectoryResponseDto {
    path: string,
    name: string,
    type: StorageResourceType.DIRECTORY
}


export interface ResponseTrashResourceDto {
    uuid: string;
}

export enum StorageResourceType {
    FILE= "FILE",
    DIRECTORY = "DIRECTORY",
}

export interface ResponseMoveResourceDto {
    from: string,
    to: string,
}

export const apiFetch = async (url: string, options: RequestInit = {}): Promise<Response> => {

    const response = await fetch(url, {
        ...options,
        credentials: 'include',
    });

    if (response.status === 401) {
        console.warn(`[API INTERCEPTOR] 401 Unauthorized поймана на урле: ${url}. Очищаем стор.`);
        AuthStore.clearData();
        throw new Error("401 Unauthorized");
    }

    return response;
};