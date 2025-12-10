import React from 'react';

const Banner = () => {
    return (
        <div className="hero bg-base-200 my-14 rounded-3xl">
            <div className="hero-content flex-col lg:flex-row-reverse p-20 gap-32">
                <img
                    src={'books.jpg'}
                    className="w-[300px] h-[350px] rounded-lg shadow-2xl "
                />
                <div className='space-y-24'>
                    <h1 className="text-6xl font-bold">Books to freshen up <br /> your bookshelf</h1>

                    <button className="btn bg-[#23BE0A]">View The List</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;