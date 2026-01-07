import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Button = () => {
    const [theme, setTheme] = useContext(ThemeDataContext)
    const changeTheme = () => {
        setTheme("Dark")
    }
    return (
        <div className='p-9'>
            <button onClick={changeTheme} className='bg-amber-950 px-3 py-2 flex items-center rounded-full'>Change Theme</button>
        </div>
    )
}

export default Button