import styles from "./BookList.module.css";
import BookCard from "./BookCard";

function BookList({books, buttonText, onBookAction, isBookDisabled=()=>false, variant = "default"}){
    return(
        <div className={variant === "search" ? styles.searchList : styles.list}>
            {books.map(book =>(
                <BookCard key={book.id} book={book} buttonText={isBookDisabled(book.id) ? "Añadido" : buttonText} disabled={isBookDisabled(book.id)} onClick={() => onBookAction(book)}/>
            ))}
        </div>

    )
}

export default BookList;