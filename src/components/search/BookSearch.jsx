import { useState } from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import BookSearchModel from "../../models/BookSearch.js"

function BookSearch(){

    const [exactResults, setExactResults]=useState([]);
    const [matchingResults, setMatchingResults]=useState([]);
    const [isLoading, setIsLoading]=useState(false);
    const [error, setError]=useState(null);
    const [hasSearched, setHasSearched]=useState(false);


    async function handleSearch(text, type){

        if(!text.trim()) {
            setError("Introduce un término de búsqueda");
            setHasSearched(false);
            return;
        }

        setIsLoading(true);
        setError(null);
        setHasSearched(false);


        try{
            const bookSearch = new BookSearchModel();
            const result =await bookSearch.search(text,type);

            setExactResults(result.exactlyBooksResults);
            setMatchingResults(result.coincidencesBooksResults);
            setHasSearched(true);

        }catch(error){
            console.error(error)
            setError(error.message);setError("Ha habido un error al buscar los libros");
        }finally{
            setIsLoading(false);
        }
    }

    return(
        <section className="search">
            <h2>Busca un libro</h2>
            <SearchBar onSearch={handleSearch} isLoading={isLoading}/>
            {isLoading && (<p className="searchMessage">Buscando libros...</p>)}
            {error && (<p className="searchMessage">{error}</p>)}
            {hasSearched && (<SearchResults exactResults={exactResults} matchingResults={matchingResults}/>)}
            {hasSearched && exactResults.length === 0 && matchingResults.length === 0 && (<p className="searchMessage">No se han encontrado libros</p>)}
            
        </section>
    )
}

export default BookSearch;