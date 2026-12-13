import useBookSearch from "../../hooks/useBookSearch";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";

function BookSearch({addBook, isBookAdded}){

  const { exactResults, matchingResults, isLoading, error, hasSearched, handleSearch} = useBookSearch();

    return(
        <section className="search">
            <h2>Busca un libro</h2>
            <SearchBar onSearch={handleSearch} isLoading={isLoading}/>
            {isLoading && (<p className="searchMessage">Buscando libros...</p>)}
            {error && (<p className="searchMessage">{error}</p>)}
            {hasSearched && (<SearchResults exactResults={exactResults} matchingResults={matchingResults} addBook={addBook} isBookAdded={isBookAdded} />)}
            {hasSearched && exactResults.length === 0 && matchingResults.length === 0 && (<p className="searchMessage">No se han encontrado libros</p>)}
            
        </section>
    )
}

export default BookSearch;