import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";

function BookSearch(){

    function handleSearch(text, type){
        console.log("texto recibido:", text);
        console.log("tipo recibido:", type);
    }



    return(
        <section className="search">
            <h2>Busca un libro</h2>
            <SearchBar onSearch={handleSearch}/>
            <SearchResults />
        </section>
    )
}

export default BookSearch;