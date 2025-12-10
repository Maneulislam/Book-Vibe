import React from 'react';
import Book from '../Book/Book';

const Books = ({ books }) => {
    console.log(books);
    return (
        <div className='my-28 w-[400px] md:w-[1300px] mx-auto'>
            <h1 className='text-5xl font-bold text-center  mb-16'>Books</h1>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12'>
                {
                    books.map((book) => <Book book={book} key={book.bookId}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;