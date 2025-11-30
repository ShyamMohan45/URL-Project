import React from 'react'
import Link from 'next/link'
function Navbar() {
  return (
    <nav className='h-15 bg-purple-700 flex justify-between px-7  items-center text-white '>
        <div className=" font-bold text-lg  ">
         
             <Link href="/"> BitLinks</Link> 
            </div>
        <ul className='flex justify-center items-center gap-5 '>
       <Link href="/"> <li>Home</li></Link>     
       <Link href="/about"> <li>About</li></Link>     
       <Link href="/contact"> <li>Contact</li></Link>     
       <Link href="/shorten"> <li>Shorten</li></Link>     
           <div className='flex gap-5'>
            <Link href="/shorten">  <button className='bg-purple-600 rounded-lg p-4 py-2 cursor-pointer font-bold'>Try now</button></Link>
         <Link href="/github">    <button className='bg-purple-600 rounded-lg p-4 py-2 cursor-pointer font-bold'>Github</button></Link>
           </div>
        </ul>
    </nav>
  )
}

export default Navbar
