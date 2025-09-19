import { useEffect, useState } from 'react';
import '../index.css'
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

interface Props {
    category: string;
    mainTitle: string;
}


const Titlecard = (props: Props) => {

    const [apiData, setApiData] = useState<Movie[]>([]);

    useEffect(() => {

        const url = `https://api.themoviedb.org/3/movie/${props.category}?language=en-US&page=1`;
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZDY3ZmRkZWFjNWQyOTkyYjZhMGYxN2FhNWI0NDcxYyIsIm5iZiI6MTc1NjgzMzg1Mi45MDcsInN1YiI6IjY4YjcyODNjZGY3MDkyNTRiMDllMjVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.bSnPM2YJ44W27xaFsK-te0n0lq-ONp-gY6EKbym99to'
            }
        };

        fetch(url, options)
            .then(res => res.json())
            .then((res: ApiResponse) => setApiData(res.results))
            .catch(err => console.error(err));
    }, [props.category])



    return (
        <div className='relative'>
            <div className='ml-16 mt-10'>
                <div className='h-10'><h1 className='text-xl font-extraboldbold'>{props.mainTitle}</h1></div>

                {/* Card container */}
                <div className='flex gap-5 overflow-x-auto scrollbar-hide w-[80vw] sm:w-[90vw] md:w-[92vw] overflow-hidden'>
                    {apiData.map((data) => (
                        <Link to={`/play/${data.id}`}>
                        <div  className='sm:h-25 sm:w-40 md:h-35 md:w-60 flex-shrink-0 relative'>
                            <img className='rounded-sm h-full w-full absolute' src={`https://image.tmdb.org/t/p/w500` + data.backdrop_path} alt="Loading..." />
                            <p className='relative top-25 ml-2 font-bold'>{data.original_title}</p>
                        </div>
                        </Link>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Titlecard