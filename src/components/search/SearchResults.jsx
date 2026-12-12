import BookList from "../books/BookList"

function SearchResults({exactResults= [], matchingResults= []}){
    return(
        <section className="searchResults">
            {exactResults.length > 0 &&
                (
                    <>
                    <h3>Resultados exactos</h3>
                    <BookList books={exactResults} buttonText="Añadir"/>
                    </>
                ) 
            }

            {matchingResults.length > 0 &&
                (
                    <>
                    <h3>Resultados coincidentes</h3>
                    <BookList books={matchingResults} buttonText="Añadir"/>
                    </>
                ) 
            }

            {exactResults.length === 0 && matchingResults.length === 0 && (<p>No se han encontrado libros</p>)}
        </section>
    )
}

export default SearchResults;