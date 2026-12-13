import styles from "./Navbar.module.css";
import { NavLink } from "react-router";

function Navbar(){
    return(
        <nav className={styles.navbar}>
            <ul className={styles.list}>
                <li className="navbar__list--item">
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? styles.activePage : ""}>
                        Inicio
                    </NavLink>
                </li>
                <li className="navbar__list--item">
                     <NavLink
                        to="/profile"
                        className={({ isActive }) => isActive ? styles.activePage : ""}>
                        Perfil
                    </NavLink>
                </li>
                <li className="navbar__list--item">
                     <NavLink
                        to="/contact"
                        className={({ isActive }) => isActive ? styles.activePage : ""}>
                        Únete al foro
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar;