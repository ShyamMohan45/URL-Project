import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <main >
     <section className="grid grid-cols-2 h-[50vh]  ">
<div className="bg-white text-black flex flex-col gap-2 justify-center items-center ">
  <p className="text-2xl font-extrabold font-serif">
  The best URL shortener in the market
  </p>
  <p className="font-serif px-36">
    We are the most straightforward URL shortener in the world. Most of the url shortener will track you or ask you to give your complete details for login but we understand your need and gives you the most appropriate results.
  </p>
    <li className='flex gap-5 text-white'>
            <Link href="/shorten">  <button className='  bg-purple-600 rounded-lg p-4 py-2 cursor-pointer font-bold'>Try now</button></Link>
         <Link href="/github">    <button className='bg-purple-600 rounded-lg p-4 py-2 cursor-pointer font-bold'>Github</button></Link>
           </li>
</div>
<div className=" flex justify-start relative ">
<Image  alt="An Image of Office" src={"/office.jpg"} fill={true}  />
</div>
     </section>
    </main>
  );
}
