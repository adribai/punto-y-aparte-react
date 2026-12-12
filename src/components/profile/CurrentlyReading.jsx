import BookCard from "../books/BookCard";

function CurrentlyReading ({book,currentPage}){
    return(
        <section className="section nowReading">
            <h2>Leyendo ahora</h2>

            {book ? (
            <BookCard book={book} currentPage={currentPage} />) : (
                <p>Actualmente no estás leyendo ningún libro</p>
            )}
        </section>
    )
}

export default CurrentlyReading;