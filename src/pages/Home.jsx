import Hero from "../components/home/Hero";
import BookSearch from "../components/search/BookSearch";
import Opinions from "../components/opinions/Opinions";
import opinions from "../data/opinions";

function Home(){
    return(
        <main>
            <Hero/>
            <BookSearch/>
            <Opinions opinions={opinions}/>
        </main>
    )
}

export default Home;