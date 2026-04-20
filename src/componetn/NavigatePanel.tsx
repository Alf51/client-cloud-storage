interface PathProps {
    path: string;
    onChangePath: (path: string) => void;
}

export function NavigatePanel(props: PathProps) {
    //todo разбить массив, сохранив суфикс / + сделать кликабельными элементы массива, чтобы сразу переходить на нужный уровень вложености папок
    const splitPath = props.path.split('/').map(dirName => dirName + '/');

    const pathWithoutLastDir = (): string => {
        return splitPath.slice(0, -2).join('')
    }

    return (
        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
            <button disabled={splitPath.length <= 2} onClick={() => {
                props.onChangePath(pathWithoutLastDir())
            }}> {'<-- назад'}</button>
            <button disabled={splitPath.length <= 2} onClick={() => {
                props.onChangePath('/')
            }}> {'Мой диск'}</button>
            <p>Текущий путь: {props.path}</p>
        </div>
    )
}

