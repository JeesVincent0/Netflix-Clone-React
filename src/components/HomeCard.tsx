import paly_button from '../assets/logos/paly_button.png';
import info_button from '../assets/logos/info.png';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Movie {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  original_language: string;
  original_title: string;
  video: boolean;
  genre_ids: number[];
}

interface ApiResponse {
  dates: { maximum: string; minimum: string };
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZDY3ZmRkZWFjNWQyOTkyYjZhMGYxN2FhNWI0NDcxYyIsIm5iZiI6MTc1NjgzMzg1Mi45MDcsInN1YiI6IjY4YjcyODNjZGY3MDkyNTRiMDllMjVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.bSnPM2YJ44W27xaFsK-te0n0lq-ONp-gY6EKbym99to'
  }
};

const url = `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1`;

const HomeCard = () => {

  const [apiData, setApiData] = useState<Movie[]>([]);

  useEffect(() => {
    fetch(url, options)
      .then(res => res.json())
      .then((res: ApiResponse) => {
        setApiData(res.results);
      })
      .catch(err => console.error(err));
  }, []);

  console.log("data from TMDB", apiData[2])

  return (
    <div className="relative">
      {/* Background Image */}
      {apiData.length > 0 && (
        <img
          className="w-screen"
          src={`https://image.tmdb.org/t/p/original${apiData[2].backdrop_path}`}
          alt={apiData[2].title}
        />
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

      {/* Text Content */}
      <div className="absolute h-[26%] w-[20%] top-[37%] left-[4%] text-white">
        {/* Movie title */}
        <div>
          <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            {apiData.length > 0 ? apiData[2].title : "Loading..."}
          </h1>
        </div>

        {/* Action buttons */}
        <div className="mt-[10%] flex justify-between">
          {apiData.length > 2 && (
            <Link to={`/play/${apiData[2].id}`}>
              <button className="md:pt-2 md:pb-2 md:px-6 sm:pt-1 sm:pb-1 sm:px-5 rounded-md bg-white hover:bg-white/60 flex gap-2 items-center">
                <img className="h-3 sm:h-4 md:h-5 lg:h-6" src={paly_button} alt="" />
                <span className="text-black font-bold text-xl">Play</span>
              </button>
            </Link>
          )}


          <button className="md:pt-2 md:pb-2 md:px-6 sm:pt-1 sm:pb-1 sm:px-5 rounded-md bg-white/30 hover:bg-white/20 flex gap-2 items-center hover:bg-opacity-60 transition">
            <img src={info_button} alt="info" className="h-3 sm:h-4 md:h-5 lg:h-6" />
            <span className="font-bold text-white sm:text-xs md:text-lg">More Info</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeCard;