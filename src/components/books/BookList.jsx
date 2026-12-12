import BookCard from "./BookCard";

function BookList({books, buttonText}){
    return(
        <div className="bookList">
            {books.map(book =>(
                <BookCard key={book.id} book={book} buttonText={buttonText}/>
            ))}
        </div>

    )
}

export default BookList;