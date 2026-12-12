function BookCard({book, buttonText, disable=false}){
    return(
        <article className="book">
            <img className="book__cover" src={book.coverUrl} alt={book.title}></img>
            <div className="book__info">
                <h3>{book.title}</h3>
                <p className="author">{book.author}</p>
                <p className="year">{book.year}</p>
                <button className="button book__button" type="button" disabled={disable}>{buttonText}</button>
            </div>
        </article>
    )
}

export default BookCard;