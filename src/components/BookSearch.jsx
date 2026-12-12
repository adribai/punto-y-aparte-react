import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";

function BookSearch(){
    return(
        <section className="search">
            <h2>Busca un libro</h2>
            <SearchBar />
            <SearchResults />
        </section>
    )
}

export default BookSearch;