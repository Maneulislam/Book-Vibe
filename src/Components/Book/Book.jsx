import React from 'react';
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from 'react-router';


const Book = ({ book }) => {

    const { image, bookName, publisher, rating, tags, category, bookId } = book;

    return (
        <Link to={`/details/${bookId}`}>
            <div className="card  w-96  border-1 border-gray-200 pt-8">
                <figure className=" w-[300px] h-[220px] bg-base-200 shadow-sm mx-auto rounded-2xl">
                    <img
                        src={image}
                        alt="Shoes"
                        className=" w-[120px] h-44  " />

                </figure>

                <p className='px-12 space-x-12 mt-8'>
                    {
                        tags.map((tag, index) => <button key={index} className='bg-green-100 px-1 rounded-sm text-green-600'>{tag}</button>)
                    }
                </p>

                <div className="card-body px-12 ">
                    <h2 className="card-title text-2xl font-bold">{bookName}</h2>
                    <p className='text-lg'>By : {publisher}</p>

                    <p className='border-t-2 border-dashed border-gray-300 my-4'>

                    </p>

                    <div className='flex justify-between font-bold'>
                        <p>{category}</p>
                        <div className='flex items-center gap-2 '>
                            <p>{rating}</p>
                            <FaRegStarHalfStroke size={18}></FaRegStarHalfStroke>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;