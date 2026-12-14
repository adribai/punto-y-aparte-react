import Hero from "../components/home/Hero";
import BookSearch from "../components/search/BookSearch";
import Opinions from "../components/opinions/Opinions";
import opinions from "../data/opinions";
import styles from "./Home.module.css";

function Home({addBook,isBookAdded}){
    return(
        <main className={styles.page}>
            <Hero/>
            <BookSearch addBook={addBook} isBookAdded={isBookAdded}/>
            <Opinions opinions={opinions}/>
        </main>
    )
}

export default Home;