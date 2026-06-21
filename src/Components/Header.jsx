import React from 'react'

export default function Header() {
  return (
    <div>

        <ul className = 'flex  gap-4 p-4'>
            <li>
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Blinkit-yellow-rounded.svg" alt="blinkit" width="40"/>
            </li>
            <li><b>My Location</b></li>
            <li>
                <input
                value ="search"
                className=" border border-gray-300
                rounded- md px-2 py-1 focus: outline-none
                focus:ring-2 focus:ring-blue-500"></input>
            </li>
            <li>
                <button className='bg-blue-600
                text-white px-4 py-2 roundend-md hover:bg- blue-600
                focus:outline-none focus:ring-2 focus:ring-blue-500'>
                    Logiin
                </button>
                
            </li>
            <li>
                <button classname=' bg-green-500 text-white px-4 py-2'>
                    My Cart
            </button>
            </li>
        </ul>
    </div>
  )
}