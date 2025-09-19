import navlogo from '../assets/logos/nav-logo.png'
import search_icon from '../assets/logos/search-icon.png'
import bell_icon from '../assets/logos/bell-icon.png'
import profile_icon from '../assets/logos/profile_icon.jpg'
import drop_icon from '../assets/logos/drop_icon.png'
import { useEffect, useState } from 'react'
import { logOut } from '../firebase'

const Navbar = () => {
    const [isScrolled, setisScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setisScrolled(window.scrollY > 1);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
            <div
                className={`flex fixed top-0 left-0 z-50 w-full justify-between items-center 
                px-[clamp(8px,4vw,48px)] h-[clamp(48px,5vw,64px)] 
                ${isScrolled ? "bg-black" : "bg-gradient-to-b from-black/40 to-transparent"} 
                transition-colors duration-700 text-white`}
            >
                {/* Left Side */}
                <div className="flex items-center gap-[clamp(8px,2vw,24px)]">
                    <img
                        src={navlogo}
                        alt="Netflix"
                        className="w-[clamp(80px,12vw,128px)] object-contain"
                    />
                    <ul className="hidden md:flex gap-[clamp(8px,1.5vw,16px)] font-semibold text-[clamp(12px,1.2vw,16px)]">
                        <li className="cursor-pointer">Home</li>
                        <li className="hover:text-gray-400 transition-colors cursor-pointer">TV Shows</li>
                        <li className="hover:text-gray-400 transition-colors cursor-pointer">Movies</li>
                        <li className="hover:text-gray-400 transition-colors cursor-pointer">Games</li>
                        <li className="hover:text-gray-400 transition-colors cursor-pointer">New & Popular</li>
                        <li className="hover:text-gray-400 transition-colors cursor-pointer">My List</li>
                        <li className="hover:text-gray-400 transition-colors cursor-pointer">Browse My Languages</li>
                    </ul>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-[clamp(8px,1.5vw,16px)] px-2">
                    <img src={search_icon} alt="search" className="h-[clamp(16px,2vw,28px)] w-auto cursor-pointer" />
                    <p className="text-[clamp(10px,1vw,14px)] font-semibold cursor-pointer">Children</p>
                    <img src={bell_icon} alt="notifications" className="h-[clamp(16px,2vw,28px)] w-auto cursor-pointer" />

                    {/* Profile Dropdown */}
                    <div className="flex items-center gap-1 md:gap-2 cursor-pointer relative group">
                        <img src={profile_icon} alt="profile" className="h-[clamp(20px,2.5vw,32px)] w-auto rounded-sm object-cover" />
                        <img src={drop_icon} alt="dropdown" className="h-[clamp(8px,1vw,12px)] w-auto" />

                        {/* Dropdown menu (only on hover) */}
                        <div className='absolute top-[100%] right-0 z-10 h-10 w-max underline hidden group-hover:block'>
                            <div className='mt-5 h-10 bg-black px-5 pt-3 opacity-50'>
                                <p onClick={() => logOut()} className='cursor-pointer text-white font-bold opacity-100'>sign out of Netflix</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    )
}

export default Navbar