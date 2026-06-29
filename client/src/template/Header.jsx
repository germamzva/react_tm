// components
import Logo from "../components/Logo"
import Navbar from "../components/Navbar"

function Header() {
  return (
    <div className="container mx-auto px-25">
        <div className="flex gap-5 py-5 pb-5">
            <div className="w-1/6">
                <Logo />
            </div>
            <div className="w-5/6 flex justify-end">
                <Navbar />
            </div>
        </div>
    </div>
  )
}

export default Header