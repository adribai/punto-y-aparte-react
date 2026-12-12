import { Link } from "react-router"

function NotFound(){
    return(
        <main>
            <h2>404</h2>
            <p>La página no existe</p>
            <Link to="/">Volver a inicio</Link>
        </main>
    )
}

export default NotFound;