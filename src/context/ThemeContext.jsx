import React, { createContext, useState } from 'react'

// context create huaa
export const ThemeDataContext = createContext()


const ThemeContext = (props) => {
    const [theme, setTheme] = useState("light")
    return (
        <div>
            {/* Data provide huaa */}
            <ThemeDataContext.Provider value={[theme, setTheme]}>
                {props.children}
            </ThemeDataContext.Provider>
        </div>
    )
}

export default ThemeContext