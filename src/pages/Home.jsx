import React, { useEffect, useState } from 'react'
import Moviecard from '../components/Moviecard'


const Home = () => {

    const [movies, setMovies] = useState([]);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    useEffect(() => {
        let url =`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=50f30abb162d88b9b2b0802a159ea3ee`;

        if(search)
            {
                url=`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=50f30abb162d88b9b2b0802a159ea3ee`;
            }


        fetch(url)
        .then((response) => response.json())
        .then((data) => setMovies(data.results))
  },[page, search]);
    return (
    <div className='p-4 pt-16'>
      <input className='border rounded p-2 w-3/4 md:1/2 z-10 border-gray-900 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white top-16 left-1/2 transform -translate-x-1/2 fixed'
      onChange={(e) => setSearch(e.target.value)} 
      type="text"
       placeholder='Search Movies...'/>
       <div className="movie-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {movies?.map((movie) => (
         <Moviecard key={movie.id} movie={movie} />

        ))}
         </div>
      <div className="pagination-container flex justify-between">
        <button 
        disabled={page === 1}
        className='bg-gray-800 rounded-md mt-5 text-white p-2'
        onClick={() => {
            setPage((prev) => prev - 1);
        }}>PREVIOUS</button>
        <button className='bg-gray-800 rounded-md mt-5 text-white p-2' 
        onClick={() => {
            setPage((prev) => prev + 1);
        }}>NEXT</button>
      </div>
    </div>
  )
}

export default Home
