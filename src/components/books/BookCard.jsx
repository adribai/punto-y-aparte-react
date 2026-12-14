import styles from "./BookCard.module.css";

function BookCard({book, buttonText, disabled=false, currentPage, onClick}){
    return(
        <article className={styles.book}>
            <img cclassName={styles.cover} src={book.getCoverUrl()} alt={book.title}/>
            <div className={styles.info}>
                <h3>{book.title}</h3>
                <p className={styles.author}>{book.getAuthors()}</p>

                {book.year != null && (
                    <p className={styles.year}>{book.year}</p>
                )}

                {currentPage != null && (
                    <p>Página {currentPage}</p>
                )}
                
                {buttonText && (
                <button 	className={`button ${styles.button}`} type="button" disabled={disabled} onClick={onClick}>{buttonText}</button>
                )}

            </div>
        </article>
    )
}

export default BookCard;