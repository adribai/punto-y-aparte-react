function BookCard({book, buttonText, disabled=false, currentPage}){
    return(
        <article className="book">
            <img className="book__cover" src={book.getCoverUrl()} alt={book.title}/>
            <div className="book__info">
                <h3>{book.title}</h3>
                <p className="author">{book.getAuthors()}</p>

                {book.year != null && (
                    <p className="year">{book.year}</p>
                )}

                {currentPage != null && (
                    <p>Página {currentPage}</p>
                )}
                
                {buttonText && (
                <button className="button book__button" type="button" disabled={disabled}>{buttonText}</button>
                )}

            </div>
        </article>
    )
}

export default BookCard;