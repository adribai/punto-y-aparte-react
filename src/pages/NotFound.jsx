import styles from "./NotFound.module.css";
import { Link } from "react-router"

function NotFound(){
    return(
        <main className={styles.notFound}>
            <h1 className={styles.title}>404</h1>
            <h2>La página no existe</h2>
            <p className={styles.message}>La página que estás buscando no existe.</p>
            <Link to="/" className="button">Volver a inicio</Link>
        </main>
    )
}

export default NotFound;