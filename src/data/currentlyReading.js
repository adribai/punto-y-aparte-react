import Book from "../models/Book";
import victoriaCover from "../assets/images/victoria.jpg";

const currentlyReading = {
    book: new Book(
        "victoria",
        "Victoria",
        ["Paloma Sánchez-Garnica"],
        null,
        null,
        null,
        victoriaCover
    ),
    currentPage: 412
};

export default currentlyReading;