import { useState } from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import BookSearchModel from "../../models/BookSearch.js"

function BookSearch(){

    const [exactResults, setExactResults]=useState([]);
    const [matchingResults, setMatchingResults]=useState([]);


    async function handleSearch(text, type){
        const bookSearch = new BookSearchModel();
        const result =await bookSearch.search(text,type);

        setExactResults(result.exactlyBooksResults);
        setMatchingResults(result.coincidencesBooksResults);
    }



    return(
        <section className="search">
            <h2>Busca un libro</h2>
            <SearchBar onSearch={handleSearch}/>
            <SearchResults exactResults={exactResults} matchingResults={matchingResults}/>
        </section>
    )
}

export default BookSearch;