import { useContext } from 'react'
import Navbar2 from './Navbar2'

const Navbar = () => {

    return (
        <div className="flex items-center justify-between bg-green-400 px-5 py-5">
            <h2 className='ml-6 font-bold text-2xl'>Samiullah</h2>
            <Navbar2/>
        </div>
    )
}

export default Navbar