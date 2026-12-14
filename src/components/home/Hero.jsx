import styles from "./Hero.module.css";

function Hero(){
    return(
        <section className={styles.hero}>
            <h2>Bienvenido a Punto y Aparte</h2>
            <p>Un foro para hablar de libros. Aquí puedes ver los libros más populares en España y leer lo que opinan otros lectores.</p>
        </section>
    )
}

export default Hero;