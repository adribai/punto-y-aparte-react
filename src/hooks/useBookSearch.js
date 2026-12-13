import { useState } from "react";
import BookSearchModel from "../models/BookSearch.js";

function useBookSearch(){

    const [exactResults, setExactResults]=useState([]);
    const [matchingResults, setMatchingResults]=useState([]);
    const [isLoading, setIsLoading]=useState(false);
    const [error, setError]=useState(null);
    const [hasSearched, setHasSearched]=useState(false);


    async function handleSearch(text, type){

        if (isLoading) return;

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
            setError("Ha habido un error al buscar los libros");
        }finally{
            setIsLoading(false);
        }
    }
    return {
        exactResults,
        matchingResults,
        isLoading,
        error,
        hasSearched,
        handleSearch
    };
}

export default useBookSearch;