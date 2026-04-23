import React, {useState} from "react";
import "../../../common/css/storage.css";
import {upload} from "../../storage/storage.ts";
import StorageStore from "../../storage/store/StorageStore.ts";


interface FileUploaderZoneProps {
    children: React.ReactNode;
}

export const FileUploaderZone = ({children}: FileUploaderZoneProps) => {
    const [isActiveDrag, setActiveDrag] = useState(false)

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setActiveDrag(true)
    }

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setActiveDrag(false);
        }
    }

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setActiveDrag(true);
    };

    const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setActiveDrag(false)

        const items = e.dataTransfer.items
        const promises: Promise<File[]>[] = []


        for (let i = 0; i < items.length; i++) {
            const entry = items[i].webkitGetAsEntry()
            if (entry) {
                promises.push(scanEntry(entry))
            }
        }

        const arrayOfFiles = await Promise.all(promises)
        const files = arrayOfFiles.flat()

        console.log('Собранные файлы', files)

        // const files = Array.from(e.dataTransfer.files)
        await upload(files, StorageStore.currentPath)
        await StorageStore.fetchDirContent(StorageStore.currentPath)
    }

    return (
        <div
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{ position: 'relative', minHeight: '100%', display: 'flex', flexDirection: 'column', flex: 1 }}
        >

            {isActiveDrag && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(240, 248, 255, 0.8)',
                    border: '4px dashed #0d6efd',
                    zIndex: 9999,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    pointerEvents: 'none'
                }}>
                    <h2 style={{ color: '#0d6efd', fontSize: '32px', fontWeight: 'bold' }}>
                        Бросайте файлы сюда
                    </h2>
                </div>
            )}

            {/* РЕНДЕР КОНТЕНТА: Здесь отрисуются твои списки файлов, тулбары и т.д. */}
            {children}

        </div>
    );
};

const getFileFromEntity = (fileEntry: FileSystemFileEntry): Promise<File> => {
    return new Promise((resolve) => {
        fileEntry.file((file) => resolve(file))
    })
}

const getEntriesFromDirectory = (dirEntry: FileSystemDirectoryEntry): Promise<FileSystemEntry[]> => {
    return new Promise((resolve, reject) => {
        const dirReader = dirEntry.createReader();
        dirReader.readEntries((entries) => resolve(entries), err => reject(err))
    })
}

const scanEntry =  async (entry: FileSystemEntry): Promise<File[]> => {
    if (entry.isFile) {
        const fileEntry = entry as FileSystemFileEntry
        const actualFile = await getFileFromEntity(fileEntry)
        const relativePath = entry.fullPath.substring(1)
        const fileWithFullPath = new File([actualFile], relativePath, { type: actualFile.type })

        return [fileWithFullPath]
    }

    const resultFiles: File[] = []
    if (entry.isDirectory) {
        const dirEntry = entry as FileSystemDirectoryEntry
        const folderPath = dirEntry.fullPath.substring(1) + '/';
        const fakeFolderFile = new File([], folderPath, {type: 'application/x-directory'})
        resultFiles.push(fakeFolderFile)


        const childEnries = await getEntriesFromDirectory(dirEntry)

        for(const child of childEnries) {
            const result = await scanEntry(child)
            resultFiles.push(...result)
        }
    }

    return resultFiles
}


