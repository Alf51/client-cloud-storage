import {Link} from "react-router-dom";
import {observer} from "mobx-react-lite";

// todo удалить класс ?
export const NavigationBar = observer(() => {

    return (
        // isAuth ?
        (<nav>
            <Link to={"/"}></Link>
            <Link to={"/test"}></Link>
        </nav>)
            // : <div>Нет</div>
    )
})

export default NavigationBar