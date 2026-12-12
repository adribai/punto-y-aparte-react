import { NavLink } from "react-router";

function Navbar(){
    return(
        <nav className="navbar">
            <ul className="navbar__list">
                <li className="navbar__list--item">
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? "activePage" : ""}>
                        Inicio
                    </NavLink>
                </li>
                <li className="navbar__list--item">
                     <NavLink
                        to="/profile"
                        className={({ isActive }) => isActive ? "activePage" : ""}>
                        Perfil
                    </NavLink>
                </li>
                <li className="navbar__list--item">
                     <NavLink
                        to="/contact"
                        className={({ isActive }) => isActive ? "activePage" : ""}>
                        Únete al foro
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar;