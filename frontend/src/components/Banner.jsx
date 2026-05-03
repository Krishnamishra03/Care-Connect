import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

    const navigate = useNavigate()

    return (
        <div className='relative overflow-hidden flex flex-col md:flex-row rounded-[34px] border border-[#DCE7FF] bg-[linear-gradient(135deg,#4f63ff_0%,#3e56e8_52%,#2b46cf_100%)] px-6 sm:px-10 md:px-12 lg:px-12 my-20'>
            <div className='absolute left-8 top-8 h-28 w-28 rounded-full bg-white/10 blur-3xl'></div>
            <div className='absolute right-0 bottom-0 h-44 w-44 rounded-full bg-[#9CB5FF]/25 blur-3xl'></div>

            {/* ------- Left Side ------- */}
            <div className='relative flex-1 py-8 sm:py-10 md:py-14 lg:py-20 lg:pl-3'>
                <p className='text-sm font-medium tracking-[0.28em] text-white/80'>READY TO BEGIN</p>
                <div className='mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight'>
                    <p>Choose a doctor.</p>
                    <p className='mt-3 text-[#E9EEFF]'>Confirm the appointment with confidence.</p>
                </div>
                <p className='mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base'>
                    CareConnect keeps the process clear from the first search to the final receipt, so patients and providers stay aligned throughout the booking.
                </p>
                <button onClick={() => { navigate('/login'); scrollTo(0, 0) }} className='bg-white text-sm sm:text-base font-medium text-[#3D4B97] px-8 py-3 rounded-full mt-7 hover:scale-105 transition-all '>Create account</button>
            </div>

            {/* ------- Right Side ------- */}
            <div className='hidden md:flex md:w-1/2 lg:w-[360px] items-end justify-end relative pt-6'>
                <img className='w-full max-w-md drop-shadow-2xl' src={assets.appointment_img} alt="" />
            </div>
        </div>
    )
}

export default Banner
