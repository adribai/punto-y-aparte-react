import BookCard from "./BookCard";

function BookList({books, buttonText, onBookAction, isBookDisabled=()=>false}){
    return(
        <div className="bookList">
            {books.map(book =>(
                <BookCard key={book.id} book={book} buttonText={isBookDisabled(book.id) ? "Añadido" : buttonText} disabled={isBookDisabled(book.id)} onClick={() => onBookAction(book)}/>
            ))}
        </div>

    )
}

export default BookList;