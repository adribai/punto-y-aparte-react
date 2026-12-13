import styles from "./Library.module.css";
import { useState } from "react";
import BookList from "../books/BookList";
import SortSelector from "./SortSelector"

function Library({books=[], removeBook}){

    const [sortType, setSortType]=useState("date-desc");
    const sortedBooks = [...books];

    switch (sortType) {
    case "date-desc":
        sortedBooks.sort((a, b) => b.addedDate - a.addedDate);
        break;

    case "date-asc":
        sortedBooks.sort((a, b) => a.addedDate - b.addedDate);
        break;

    case "title-asc":
        sortedBooks.sort((a, b) => a.title.localeCompare(b.title, "es"));
        break;

    case "title-desc":
        sortedBooks.sort((a,b) => b.title.localeCompare(a.title, "es"));
        break;
}


    return(
        <section>
            <div className={styles.header}>
                <h2>Mi biblioteca
                    <span className={styles.count}>{books.length}</span>
                </h2>
                <SortSelector sortType={sortType} onSortChange={setSortType} />
            </div>
            <div id="libraryList">
                {books.length > 0 ? (
                    <BookList books={sortedBooks} buttonText="Eliminar"  onBookAction={book => removeBook(book.id)}/>
                ) : (
                    <p>Aún no tienes libros en tu biblioteca</p>
                )}
            </div>
        </section>

    )
}

export default Library;