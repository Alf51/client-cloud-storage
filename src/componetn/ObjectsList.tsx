import {JSX, useEffect, useRef} from "react";
import "../css/storage.css";


interface ObjectsListProps<T> {
    items: T[];
    onItemClick: (item: T) => void;
    onItemDoubleClick?: (item: T) => void;
    selectedId: string | null;
    onClearSelection: () => void;
    ignoreClickClass?: string;

    getId: (item: T) => string;
    getName: (item: T) => string;
    getTypeDisplay: (item: T) => string;
    getSubtitle?: (item: T) => string;
}

export function ObjectsList<T>(props: ObjectsListProps<T>): JSX.Element {
    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            const isOutsideList = listRef.current && !listRef.current.contains(target);
            const isIgnored = props.ignoreClickClass && target.closest(`.${props.ignoreClickClass}`);

            if (isOutsideList && !isIgnored) {
                props.onClearSelection();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [props.onClearSelection, props.ignoreClickClass, props]);

    const handleDoubleClick = (item: T) => {
        if (props?.onItemDoubleClick) {
            props.onItemDoubleClick(item)
        }
    }

    return (
        <div>
            <ul ref={listRef} className="storage-list">
                {props.items.map((item) => {
                    const itemId = props.getId(item);
                    const isSelected = props.selectedId === itemId;

                    return (
                        <li
                            key={itemId}
                            onClick={() => props.onItemClick(item)}
                            onDoubleClick={() => handleDoubleClick(item)}
                            className={`storage-item-capture ${isSelected ? 'selected' : ''}`}
                        >
                            <span style={{ cursor: 'pointer' }}>
                                {props.getTypeDisplay(item)} {props.getName(item)}
                            </span>
                            {props.getSubtitle && (
                                <span style={{ fontSize: '0.85em', color: '#888', fontStyle: 'italic' }}>
                                         {props.getSubtitle(item)}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}