import styles from "./JoinForm.module.css";

function JoinForm() {
    return (
        <form className={styles.form}>
            <h2>Únete al foro</h2>
            <p>Rellena el formulario para crear tu cuenta y colaborar con nosotros.</p>

            <label htmlFor="name">Nombre</label>
            <input type="text" id="name" name="param_name" required />

            <label htmlFor="user">Nombre de usuario</label>
            <input type="text" id="user" name="param_user" required />

            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="param_email" required />

            <label htmlFor="genres">Género favorito</label>
            <select id="genres" name="param_genres">
                <option>Novela</option>
                <option>Fantasía</option>
                <option>Misterio</option>
                <option>Romántica</option>
                <option>Otro</option>
            </select>

            <p>¿Cómo quieres participar?</p>

            <div className={styles.roleOption}>
                <input type="radio" id="lector" name="rol" value="lector" defaultChecked />
                <label htmlFor="lector">Lector</label>
            </div>

            <div className={styles.roleOption}>
                <input type="radio" id="resenas" name="rol" value="resenas" />
                <label htmlFor="resenas">Escribir reseñas</label>
            </div>

            <label htmlFor="mensaje">Cuéntanos algo de ti</label>
            <textarea id="mensaje" name="mensaje" rows={4}></textarea>

            <div className={styles.roleOption}>
                <input type="checkbox" id="normas" name="normas" required />
                <label htmlFor="normas">Acepto las normas del foro</label>
            </div>

            <button type="submit" className="button">Enviar</button>
        </form>
    )
}

export default JoinForm;