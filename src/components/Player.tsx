import { useNavigate, useParams } from 'react-router-dom'
import back_arrow from '../assets/logos/arrow.png'
import { useEffect, useState } from 'react';

const Player = () => {

    const [apiData, setApiData] = useState({
        key: "",
    })

    const { id } = useParams<{ id: string }>();
    useEffect(() => {

        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZDY3ZmRkZWFjNWQyOTkyYjZhMGYxN2FhNWI0NDcxYyIsIm5iZiI6MTc1NjgzMzg1Mi45MDcsInN1YiI6IjY4YjcyODNjZGY3MDkyNTRiMDllMjVjNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.bSnPM2YJ44W27xaFsK-te0n0lq-ONp-gY6EKbym99to'
            }
        };

        const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`

        fetch(url, options)
            .then(res => res.json())
            .then(res => setApiData(res.results[0]))
            .catch(err => console.error(err));
    })

    const navigate = useNavigate();

    return (
        <div className='relative'>
            <iframe
                className='w-screen h-screen absolute'
                title='trailer'
                src={`https://www.youtube-nocookie.com/embed/${apiData.key}`}>
            </iframe>
            <img onClick={() => navigate(-2)} className='w-10 h-10 relative top-8 left-8 hover:cursor-pointer' src={back_arrow} alt="" />
        </div>
    )
}

export default Player
