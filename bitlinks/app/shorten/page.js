"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
function Shorten() {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")

    const generate = () => {
      const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "url": url,
  "shorturl": shorturl
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("/api/generate", requestOptions)
  .then((response) => response.json())
  .then((result) =>{ 
   setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)

    seturl("")
    setshorturl("")
    
    console.log(result)
alert(result.message)

})
  .catch((error) => console.error(error));
    }
    
    
  return (
    <div className='mx-auto  bg-purple-100 max-w-lg   my-25 p-8 h-90 rounded-lg '>
      <h1 className='font-bold text-2xl py-5'>Generate your short URLs</h1>
      <div className='flex flex-col gap-10'>
      <input value={url}  className=' focus:outline-purple-500 border-2 border-purple-500  rounded-lg' type="text" placeholder='Enter your URL ' onChange={e=>{seturl(e.target.value)}} />
      <input value={shorturl} className=' focus:outline-purple-500  border-2 border-purple-500  rounded-lg ' type="text " placeholder='Enter your prefered short url text' onChange={e=>{setshorturl(e.target.value)}} />
      <button onClick={generate} className='bg-purple-600 rounded-lg p-4 py-2 cursor-pointer font-bold shadow-lg' >Generate</button>
      </div>
{   generated && <>
<span className='font-bold text-lg '>Your link :</span>
<code> <Link target="_blank" href={generated}> {generated}</Link></code>
</>
}

    </div>
  )
}

export default Shorten
