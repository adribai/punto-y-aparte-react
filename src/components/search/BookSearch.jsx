import styles from "./BookSearch.module.css";
import useBookSearch from "../../hooks/useBookSearch";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";

function BookSearch({addBook, isBookAdded}){

  const { exactResults, matchingResults, isLoading, error, hasSearched, handleSearch} = useBookSearch();

    return(
        <section className={styles.search}>
            <h2>Busca un libro</h2>
            <SearchBar onSearch={handleSearch} isLoading={isLoading}/>
            {isLoading && (<p className={styles.message}>Buscando libros...</p>)}
            {error && (<p className={styles.message}>{error}</p>)}
            {hasSearched && (<SearchResults exactResults={exactResults} matchingResults={matchingResults} addBook={addBook} isBookAdded={isBookAdded} />)}
            {hasSearched && exactResults.length === 0 && matchingResults.length === 0 && (<p className={styles.message}>No se han encontrado libros</p>)}
            
        </section>
    )
}

export default BookSearch;