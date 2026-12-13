import { useState } from "react";
import Book from "../models/Book.js";

function useLibrary(){
    const [books, setBooks]=useState([]);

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