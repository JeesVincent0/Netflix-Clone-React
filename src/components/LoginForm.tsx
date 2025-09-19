import { useState, type FormEvent } from "react"
import { signIn, signUp } from "../firebase";

const LoginForm = () => {

  const [signState, setSignState] = useState("Sign In");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const changeSignState = (value: string) => {
    setSignState(value);
    setName("");
    setEmail("");
    setPassword("");
  }

  const userAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (signState === 'Sign In') await signIn(email, password);
    if (signState === 'Sign Up') await signUp(name, email, password);
  }

  return (
    <div className="relative mx-auto top-[15vw] sm:top-[10vw] bg-black/70
        lg:h-120 md:h-100 h-100
        lg:w-130 md:w-119 w-90">

      <div className="py-10">
        <h1 className="font-bold text-4xl h-13 w-[80%] text-white mx-auto">{signState === 'Sign In' ? 'Sign In' : 'Sign Up'}</h1>
        <form className="mx-auto" onSubmit={userAuth}>
          <div className="flex flex-col items-center">

            <input
              value={name} onChange={(e) => setName(e.target.value)}
              className={`h-13 w-[80%] bg-white/10 m-2 px-3 text-white border-1 rounded-sm mx-auto ${signState === `Sign In` ? `hidden` : ``}`}
              type="text"
              placeholder="Your name" />
            <input
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="h-13 w-[80%] bg-white/10 m-2 px-3 text-white border-1 rounded-sm mx-auto"
              type="email"
              placeholder="Email or mobile number" />
            <input
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="h-13 w-[80%] bg-white/10 m-2 px-3 text-white border-1 rounded-sm mx-auto"
              type="password"
              placeholder="Password" />
            <button
              type="submit"
              className="h-10 w-[80%] bg-red-600 m-2 px-3 text-white rounded-sm mx-auto">
              {signState === 'Sign In' ? 'Sign In' : 'Sign Up'}
            </button>

          </div>
        </form>

        {/* Bottom Text Section */}
        <div className="w-[80%] mx-auto text-white text-sm mt-4">
          <div className={`flex ${signState === `Sign Up` ? `hidden` : ``}`}>
            <span className="text-white/50">New to Netflix? </span>
            <span onClick={() => changeSignState("Sign Up")} className="cursor-pointer font-bold"> Sign Up</span>
          </div>

          <div className={`flex mt-2 ${signState === `Sign In` ? `hidden` : ``}`}>
            <span className="text-white/50">Already have an account?</span>
            <span onClick={() => changeSignState("Sign In")} className="cursor-pointer font-bold">Sign In</span>
          </div>
        </div>

      </div>


    </div>
  )
}

export default LoginForm