import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Loader } from "lucide-react";


const App = () => {

  const [UserData, setUserData] = useState([])
  const [index, setindex] = useState(1);


  const getdata= async()=>{
  const responce =await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setUserData(responce.data);
    
  }

  useEffect(function(){
    getdata()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-2xl absolute top-1/2 items-center left-1/2 -translate-x-1/2 -translate-y-1/2'> <Loader size={35} color="#908e8e" strokeWidth={2.5} /></h3>
  if(UserData.length>0){
    printUserData = UserData.map(function(elem,idx){
      return <div key={idx}>
       <a href={elem.url} target='_blank'>
         <div className='h-50 w-54 overflow-hidden  rounded-xl'>
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
      </div>
      <h2 className='font-bold text-xl'>{elem.author}</h2>
       </a>
      </div>
    })
  }
  return (
    <div className='bg-[#010101] overflow-auto h-screen p-4 text-white'>
      

      <div className='flex flex-wrap gap-4 p-2'>
        {printUserData}
      </div>
      <div className='flex justify-center gap-6 item-center p-4'>
        <button style={{opacity: index == 1? 0.5 : 1}} onClick={()=>{
          if (index > 1) {
            
            setindex(index- 1)
            setUserData([])
          }
        }}
        className='flex bg-amber-400 active:scale-95 text-black rounded px-4 py-2 cursor-pointer gap-6 text-sm '>Prev
        
        </button>
        <h4>Page {index}</h4>                                   
        <button onClick={()=>{
          setUserData([])
            setindex(index+1)
        }}
        className= 'flex  bg-amber-400  active:scale-95 text-black rounded px-4 py-2  cursor-pointer gap-6 text-sm'>Next
        </button>
      </div>
    </div>
  )
}

export default App
