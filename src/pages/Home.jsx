import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <>
            <div className="text-center text-4xl m-10 text-rose-800 font-semibold">Welcome to our website...</div>
            <div className="flex gap-3 justify-center">
                <Link to='/login'>
                    <button className="w-32 bg-rose-100 p-2 rounded">Sign in</button>
                </Link>
                <Link to='/signup'>
                <button className="w-32 bg-rose-100 p-2 rounded">Sign up</button>
                </Link>
            </div>
        </>
    )
}

export default Home