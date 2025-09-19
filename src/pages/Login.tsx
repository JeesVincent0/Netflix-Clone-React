import login_background from '../assets/logos/login_background.jpg';
import logo from '../assets/logos/nav-logo.png';
import LoginForm from '../components/LoginForm';

const Login = () => {

  return (
    <div className='relative'>
      <div className='h-screen w-screen absolute'>
        <img className='h-full w-full' src={login_background} alt="" />
        <div className='absolute inset-0 bg-black/70'></div>
      </div>
      <div className='absolute left-[15%]'>
        <img className="w-[clamp(100px,12vw,170px)] object-contain" src={logo} alt="" />
      </div>
      <LoginForm />
    </div>
  )
}

export default Login