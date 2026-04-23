import {
    apiFetch, ResponseMoveResourceDto,
    ResponseTrashResourceDto,
    StorageObject,
    TrashResourcesDto
} from "./api/storageApi.ts";
import {ConflictError} from "./exeptions/exeptions.ts";

interface ErrorAnswer {
    message: string,
    timestamp: bigint
}

const checkResponseForErrors = async (response: Response) => {
    if (!response.ok) {
        let errorMessage = `Ошибка HTTP: ${response.status} ${response.statusText}`; // Дефолтная ошибка

        try {
            const errorData: ErrorAnswer = await response.json();
            if (errorData.message) {
                errorMessage = errorData.message;
            }
        } catch (e) {
            console.warn(e)
        }

        throw new Error(errorMessage);
    }
};

const API_BASE_URL = import.meta.env.VITE_BASE_URL || '/api/';

export const upload = async (files: File[], targetPath: string): Promise<boolean> => {

    const data = new FormData()

    files.forEach(f => {
        data.append('file', f);
    });

    const result = await apiFetch(`${API_BASE_URL}resource?path=${targetPath}`, {
        method: 'Post',
        body: data
    })


    switch (result.status) {
        case 201: {
            alert("Файлы загружены")
            const uploadedFiles: StorageObject[] = await result.json();
            console.log(uploadedFiles);
            return true
        }
        case 400: {
            alert('невалидное тело запроса')
            break;
        }
        case 409: {
            alert('Файлы уже существуют: ')
            break
        }
        default: {
            alert('Неизвестная ошибка')
        }
    }

    return false
}


// ========================================================

export const getDirContentInfo: (path: string) => Promise<StorageObject[]> = async (path) => {
    const result = await apiFetch(`${API_BASE_URL}directory?path=${path}`, {
        method: 'Get',
    })

    if (!result.ok && !(result.status === 401)) {
        throw Error(`Ошибка HTTP: ${result.status}`)
    }

    return result.json()
}

export const getTrash: () => Promise<TrashResourcesDto[]> = async () => {
    const result = await apiFetch(`${API_BASE_URL}resource/trash`, {
        method: 'Get',
    })

    await checkResponseForErrors(result)

    return result.json()
}

export const getResourceInfo: (path: string) => Promise<StorageObject> = async (path) => {
    const encodedPath = encodeURIComponent(path);
    const result = await apiFetch(`${API_BASE_URL}resource?path=${encodedPath}`, {
        method: 'Get',
    })

    await checkResponseForErrors(result)

    return await result.json()
}

export const markAsDelete: (path: string) => Promise<boolean> = async (path) => {
    const encodedPath = encodeURIComponent(path);

    const result = await apiFetch(`${API_BASE_URL}resource?path=${encodedPath}`, {
        method: 'Delete',
    })

    await checkResponseForErrors(result)

    return true
}

export const moveObject: (from: string, to: string) => Promise<StorageObject> = async (from: string, to: string) => {

    const dto: ResponseMoveResourceDto = {
        from: from,
        to: to
    }

    const json = JSON.stringify(dto);

    const result = await apiFetch(`${API_BASE_URL}resource/move`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })

    await checkResponseForErrors(result)

    return result.json()
}

export const restoreObject: (uuid: string) => Promise<boolean> = async (uuid: string) => {

    const dto: ResponseTrashResourceDto = {
        uuid: uuid
    }

    const json = JSON.stringify(dto);

    const result = await apiFetch(`${API_BASE_URL}resource/restore`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })


    if (result.ok) {
        return true;
    }

    if (result.status === 409) {
        throw new ConflictError('Файл или папка с таким именем уже существует.');
    }

    throw new Error(`Ошибка: ${result.status} ${result.statusText}`);
}


export const deleteResource: (uuid: string) => Promise<boolean> = async (uuid: string) => {

    const dto: ResponseTrashResourceDto = {
        uuid: uuid
    }

    const json = JSON.stringify(dto);

    const result = await apiFetch(`${API_BASE_URL}resource/delete`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })

    await checkResponseForErrors(result)

    return true;
}

export const createEmptyDir: (path: string, name: string) => Promise<boolean> = async (path: string, name: string) => {
    const normalaziName = name.endsWith('/') ? name : name + '/'
    const fullPath = path + normalaziName

    const result = await apiFetch(`${API_BASE_URL}directory?path=${fullPath}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
    })

    checkResponseForErrors(result)
    return true;
}

export const downloadResource: (path: string) => Promise<void> = async (path) => {
    const result = await apiFetch(`${API_BASE_URL}resource/download?path=${path}`, {
        method: 'Get',
    })

    await checkResponseForErrors(result)

    let fileName = 'fileDefault'
    const disposition = result.headers.get('Content-Disposition')

    if (disposition) {
        const utf8FilenameRegex = /filename\*=UTF-8''([^;]+)/i;
        const utf8Match = utf8FilenameRegex.exec(disposition);

        if (utf8Match && utf8Match[1]) {
            fileName = decodeURIComponent(utf8Match[1]);
        } else {
            const asciiFilenameRegex = /filename=(['"]?)([^"';\n]*)\1/i;
            const asciiMatch = asciiFilenameRegex.exec(disposition);
            if (asciiMatch && asciiMatch[2]) {
                fileName = asciiMatch[2];
            }
        }
    }

    const blob = await result.blob()
    const downloadUrl = window.URL.createObjectURL(blob);  // cоздаем виртуальную ссылку на blob в памяти браузера

    const link = document.createElement('a'); // cоздаем невидимый тег <a> ии вешаем ссылку + эмулируем клик
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
}

export const fetchSearchResults: (query: string) => Promise<StorageObject[]> = async (query) => {
    const result = await apiFetch(`${API_BASE_URL}resource/search?query=${query}`, {
        method: 'Get',
    })

    await checkResponseForErrors(result)

    return result.json()
}



