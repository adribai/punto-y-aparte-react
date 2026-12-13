import { useState, useEffect } from "react";
import Book from "../models/Book.js";



  
function loadBooks() {
    try {
        const storedBooks = localStorage.getItem("library");

        if (!storedBooks) {
            return [];
        }

        const parsedBooks = JSON.parse(storedBooks);

        return parsedBooks.map(book => Book.fromJSON(book));

    } catch (error) {
        console.error("Error al recuperar la biblioteca:", error);
        return [];
    }
}











function useLibrary(){
    const [books, setBooks]=useState(loadBooks);
    useEffect(() => {localStorage.setItem("library", JSON.stringify(books));}, [books]);

    function addBook(book){

        const newBook = new Book(book.id,book.title,book.author,book.year,book.coverId,new Date(),book.localCoverUrl);

        setBooks(previousBooks=>{
            const alreadyExists=previousBooks.some(
                existingBook=> existingBook.id === newBook.id
            );

            if(alreadyExists){
                return previousBooks
            }

            return [...previousBooks,newBook]

        });
    }


    function removeBook(id){

        setBooks(previousBooks=>{

        const newBooks=previousBooks.filter(book => book.id !==id);
        return newBooks;

        });

    }


    function isBookAdded(id){

        return books.some(book=>book.id ===id);
    }

  

    return{
        books,
        addBook,
        removeBook,
        isBookAdded
    };
}

export default useLibrary;