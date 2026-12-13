import BookList from "../books/BookList"

function SearchResults({exactResults= [], matchingResults= [], addBook, isBookAdded}){
    return(
        <section className="searchResults">
            {exactResults.length > 0 &&
                (
                    <>
                    <h3>Resultados exactos</h3>
                    <BookList books={exactResults} buttonText="Añadir" onBookAction={addBook} isBookDisabled={isBookAdded}/>
                    </>
                ) 
            }

            {matchingResults.length > 0 &&
                (
                    <>
                    <h3>Resultados coincidentes</h3>
                    <BookList books={matchingResults} buttonText="Añadir" onBookAction={addBook} isBookDisabled={isBookAdded}/>
                    </>
                ) 
            }

          
        </section>
    )
}

export default SearchResults;