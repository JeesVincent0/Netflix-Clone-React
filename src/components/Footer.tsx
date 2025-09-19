import facebook_icon from '../assets/facebook.png';
import instagram_icon from '../assets/instagram.png';
import youtube_icon from '../assets/youtube.png';
import twitter_icon from '../assets/twitter.png';

const Footer = () => {
    return (
        <div className="bg-transparent h-[60vh] flex px-10 pt-30">
            <div className="h-[80%] w-1/4 bg-transparent">
                <div className="mx-10 flex justify-between gap-2">
                    <div className="h-10 w-10 bg-transparent hover:cursor-pointer"><img src={facebook_icon} alt="" /></div>
                    <div className="h-10 w-10 bg-transparent hover:cursor-pointer"><img src={instagram_icon} alt="" /></div>
                    <div className="h-10 w-10 bg-transparent hover:cursor-pointer"><img src={youtube_icon} alt="" /></div>
                    <div className="h-10 w-10 bg-transparent hover:cursor-pointer"><img src={twitter_icon} alt="" /></div>
                </div>
                <div className='ml-10 mt-7'>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Audio Description</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Investor Relations</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Legal Notices</p>
                    <p className='mt-20 hover:underline hover: cursor-pointer'>©1997 - 2025 Netflix</p>
                </div>
            </div>
            <div className="h-[80%] w-1/4 bg-transparent">
                <div className='ml-5 mt-17'>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Help Centre</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Jobs</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Cookies Preference</p>
                </div>
            </div>
            <div className="h-[80%] w-1/4 bg-transparent">
                <div className='ml-5 mt-17'>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Gift Cards</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Terms of Use</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Corparate Information</p>
                </div>
            </div>
            <div className="h-[80%] w-1/4 bg-transparent">
                <div className='ml-5 mt-17'>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Media Centre</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Privacy</p>
                    <p className='mt-2 hover:underline hover: cursor-pointer'>Contact Us</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;