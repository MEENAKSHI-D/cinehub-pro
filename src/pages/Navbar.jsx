import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { WatchlistContext } from '../context/WatchlistContext';

const Navbar = () => {

    const { watchlist } = useContext(WatchlistContext);
  return (
    <nav className='bg-black flex p-3 z-10 font-bold font-serif fixed w-full justify-between text-white'>
        <Link to="/" className='text-xl font-bold'>CineHub</Link>
        <Link to="/watchlist" className='text-xl '>Watchlist({watchlist.length})</Link>
    </nav>
)
}

export default Navbar
