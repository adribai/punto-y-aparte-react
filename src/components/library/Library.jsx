import BookList from "../books/BookList";
import SortSelector from "./SortSelector"

function Library({books=[]}){
    return(
        <section className="section myLibrary">
            <div className="myLibrary__header">
                <h2>Mi biblioteca
                    <span className="myLibrary__count">{books.length}</span>
                </h2>
                <SortSelector />
            </div>
            <div id="libraryList">
                {books.length > 0 ? (
                    <BookList books={books} buttonText="Eliminar" />
                ) : (
                    <p>Aún no tienes libros en tu biblioteca</p>
                )}
            </div>
        </section>

    )
}

export default Library;