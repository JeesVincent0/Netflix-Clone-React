import Navbar from "../components/Navbar";
import HomeCard from "../components/HomeCard";
import Titlecard from "../components/Titlecard";
import Footer from "../components/Footer";

const Home = () => {

    const categories = [
        { category: 'now_playing', mainTitle: 'Now Playing', },
        { category: 'top_rated', mainTitle: 'Top Rated', },
        { category: 'popular', mainTitle: 'Popular', },
        { category: 'upcoming', mainTitle: 'Upcoming', },
    ]
    return (
        <div className="relative">
            <Navbar />
            <HomeCard />
            <div className="top-[75%] absolute">
                {categories.map((data) => (
                    <Titlecard category={data.category} mainTitle={data.mainTitle} />
                ))}
                {categories.map((data) => (
                    <Titlecard category={data.category} mainTitle={data.mainTitle} />
                ))}
            <Footer />
            </div>
        </div>
    )
}

export default Home