import styles from "./SearchResults.module.css";
import BookList from "../books/BookList"

function SearchResults({exactResults= [], matchingResults= [], addBook, isBookAdded}){
    return(
        <section className="searchResults">
            {exactResults.length > 0 &&
                (
                    <div>
                    <h3>Resultados exactos</h3>
                    <BookList books={exactResults} buttonText="Añadir" onBookAction={addBook} isBookDisabled={isBookAdded} variant="search"/>
                    </div>
                ) 
            }

            {matchingResults.length > 0 &&
                (
                    <div>
                    <h3>Resultados coincidentes</h3>
                    <BookList books={matchingResults} buttonText="Añadir" onBookAction={addBook} isBookDisabled={isBookAdded} variant="search"/>
                    </div>
                ) 
            }

          
        </section>
    )
}

export default SearchResults;