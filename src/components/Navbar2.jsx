import { useContext } from "react"
import ThemeContext, { ThemeDataContext } from "../context/ThemeContext"

const Navbar2 = () => {
    const [theme, setTheme] = useContext(ThemeDataContext)
    // console.log(theme, setTheme)
    return (
        <div className='flex items-center justify-between gap-10 mr-6 font-semibold'>
            <h4>Home</h4>
            <h4>About</h4>
            <h4>Contact</h4>
            <h4>Project</h4>
            <h4>{theme }</h4>
        </div>
    )
}

export default Navbar2