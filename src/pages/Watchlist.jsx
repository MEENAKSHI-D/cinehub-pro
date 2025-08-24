import React, { useContext, useState } from 'react'
import GenreFilter from '../components/GenreFilter'
import { WatchlistContext } from '../context/WatchlistContext'
import Moviecard from '../components/Moviecard';

const Watchlist = () => {
    const {watchlist, genreList} = useContext(WatchlistContext)
    const [search, setSearch] = useState("");
const [selectedGenre, setSelectedGenre] = useState("");

  return (
    
        <div className='p-4 pt-16'>
      <input className='border rounded p-2 w-3/4 md:w-1/2 z-10 border-gray-900 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white top-16 left-1/2 transform -translate-x-1/2 fixed' 
      type="text"
       placeholder='Search Movies...'
       onChange={(e) => setSearch(e.target.value)}/>

       <div className='flex justify-center mt-16'>
        <GenreFilter genreList = {genreList}
        setSelectedGenre={setSelectedGenre} />
       </div>
       <div className="movie-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {watchlist
        .filter(movie => ( !selectedGenre || movie.genre_ids.includes(selectedGenre)))
        .filter(movie => movie.title.toLowerCase().includes(search.toLowerCase()))
        .map((movie) => (
         <Moviecard key={movie.id} movie={movie} />

        ))}
         </div>
  
    
    </div>
  )
}

export default Watchlist
