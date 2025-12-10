import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {

    const { id } = useParams();
    const bookIdConvert = parseInt(id);
    console.log(bookIdConvert);

    const books = useLoaderData();

    const singleBook = books.find(book => book.bookId === bookIdConvert);
    const { image, bookName, publisher, rating, tags, category, review } = singleBook;

    return (
        <div className=''>
            <div className="hero min-h-[calc(100vh-120px)]  ">
                <div className="hero-content flex-col lg:flex-row">
                    <img
                        src={image}
                        className="max-w-sm rounded-lg  bg-base-300 p-10 "
                    />
                    <div className='space-y-5'>
                        <h1 className="text-3xl font-bold">{bookName}</h1>
                        <p className='text-lg'>By : {publisher}</p>
                        <div className='border-t-1 border-b-1 border-gray-300'>
                            {category}
                        </div>

                        <p className="">
                            <span className='font-extrabold'>Review : </span> {review}
                        </p>
                        <p className='px-12 space-x-12 '>
                            {
                                tags.map((tag, index) => <button key={index} className='bg-green-100 px-1 rounded-sm text-green-600'>#{tag}</button>)
                            }
                        </p>
                        <p className='text-lg'>Publisher : <span className='ml-16'>{publisher}</span></p>
                        <p>Rating :  <span className='ml-32'>{rating}</span></p>


                        <div className='space-x-4'>
                            <button className="btn btn-primary">Read</button>
                            <button className="btn btn-primary">Wishlist</button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;