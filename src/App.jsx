import React, { useState } from 'react'
import { LuSiren } from "react-icons/lu";
import { LiaRocketSolid } from "react-icons/lia";
import { MdContentCopy } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const charset = "gC=Fx]AejN7Z|8iKw0v@p{uR_WJ~Yr6Bt3o$nm9X+#>[&}Vh5}Mdq*2PLQ<(1Ub!scazOETklDHy4Ifg";
  const [password, setPassword] = useState('') 
  const genretedPasword = (e) => {
    e.preventDefault()
    let p = ''
    const len = e.target[0].value
    const lengthOfch = charset.length - 1
    for (let i = 0; i < len; i++) {
      const rendemindex = Math.floor(Math.random() * lengthOfch)

      p = p + charset[rendemindex]

      setPassword(p);
    }

  }
  const copyPas = () => {
    navigator.clipboard.writeText(password)
    toast.success('Copy Password')

  }
  return (
    <>
      <div className='h-screen bg-gray-700 flex justify-center items-center'>
        <div className='p-5 w-[300px] flex justify-center items-center flex-col gap-5 
                bg-white/10 backdrop-blur-md rounded-xl shadow-xl border border-white/90'>

          <div className='flex justify-center items-center flex-col'>
            <LuSiren className='text-5xl text-white' />
            <h2 className='text-xl font-semibold text-white'>Password Generator</h2>
          </div>

          <form onSubmit={genretedPasword} action="" className='flex flex-col gap-3 w-full'>

            <input
              type="number"
              placeholder='Enter a Length'
              className='bg-white/20 placeholder-white text-white border border-white/30 rounded-lg p-2 backdrop-blur-md focus:outline-none'
            />

            <button className='bg-green-500 hover:scale-105 hover:bg-green-600 placeholder-white text-white border border-white/30 rounded-lg p-2 backdrop-blur-md focus:outline-none flex items-center justify-center gap-1' >
              <LiaRocketSolid className='text-3xl' />
              Generator
            </button>


          </form>
          {
            password !== '' &&
            <div className='bg-white/ w-full flex justify-between items-center placeholder-white text-white border border-white/30 rounded-lg p-2 backdrop-blur-md focus:outline-none'>

              <p>{password}</p>
              <div>
                <MdContentCopy onClick={copyPas} className='hover:scale-150 duration-500 cursor-pointer transition-transform' />

              </div>

            </div>

          }

        </div>
        <ToastContainer />

      </div>
    </>
  )
}

export default App
