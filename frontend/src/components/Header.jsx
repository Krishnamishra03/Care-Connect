import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
    return (
        <div className='relative overflow-hidden rounded-[34px] border border-[#DCE7FF] bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.22),_transparent_34%),linear-gradient(135deg,#5f6fff_0%,#4b57e8_48%,#3450d8_100%)] px-6 md:px-10 lg:px-14'>
            <div className='absolute -left-12 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl'></div>
            <div className='absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#AFC4FF]/20 blur-3xl'></div>

            {/* --------- Header Left --------- */}
            <div className='relative flex flex-col md:flex-row md:items-center gap-8'>
                <div className='md:w-1/2 flex flex-col items-start justify-center gap-5 py-10 md:py-16 lg:py-20'>
                    <div className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.22em] text-white/90'>
                        <span className='inline-block h-2 w-2 rounded-full bg-[#B8F5C7]'></span>
                        CARECONNECT HEALTH PLATFORM
                    </div>
                    <p className='text-4xl md:text-5xl lg:text-6xl text-white font-semibold leading-tight'>
                        Book care with
                        <span className='block text-[#E8EEFF]'>confidence and clarity.</span>
                    </p>
                    <p className='max-w-xl text-sm leading-7 text-white/85 sm:text-base'>
                        Explore trusted doctors, compare specialties, choose a payment mode that works for you, and keep every appointment update
                        in one simple place.
                    </p>
                    <div className='flex flex-col md:flex-row items-start md:items-center gap-3 text-white text-sm font-light'>
                        <img className='w-28 rounded-full border border-white/20 bg-white/10 p-1' src={assets.group_profiles} alt="" />
                        <p>Join patients using CareConnect to discover verified specialists and schedule appointments without the usual booking friction.</p>
                    </div>
                    <div className='flex flex-wrap gap-3'>
                        <a href='#speciality' className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-[#3D4B97] text-sm font-medium hover:scale-105 transition-all duration-300'>
                            Explore specialities <img className='w-3' src={assets.arrow_icon} alt="" />
                        </a>
                        <a href='#top-doctors' className='flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-medium text-white hover:bg-white/15 transition-all duration-300'>
                            Meet top doctors
                        </a>
                    </div>
                    <div className='grid w-full gap-3 pt-3 sm:grid-cols-3'>
                        <div className='rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm'>
                            <p className='text-2xl font-semibold text-white'>100+</p>
                            <p className='mt-1 text-xs uppercase tracking-[0.2em] text-white/70'>Doctors</p>
                        </div>
                        <div className='rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm'>
                            <p className='text-2xl font-semibold text-white'>24/7</p>
                            <p className='mt-1 text-xs uppercase tracking-[0.2em] text-white/70'>Booking access</p>
                        </div>
                        <div className='rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm'>
                            <p className='text-2xl font-semibold text-white'>Fast</p>
                            <p className='mt-1 text-xs uppercase tracking-[0.2em] text-white/70'>Payment tracking</p>
                        </div>
                    </div>
                </div>

                {/* --------- Header Right --------- */}
                <div className='md:w-1/2 relative pt-2 md:pt-8'>
                    <div className='relative mx-auto max-w-[520px]'>
                        <div className='absolute left-0 top-8 hidden rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white shadow-lg backdrop-blur-sm xl:block'>
                            <p className='text-xs uppercase tracking-[0.18em] text-white/70'>Trusted process</p>
                            <p className='mt-1 text-sm font-medium'>Book, pay, and track in one flow</p>
                        </div>
                        <div className='absolute right-0 bottom-10 hidden rounded-2xl border border-white/20 bg-white/90 px-4 py-3 text-[#3D4B97] shadow-lg xl:block'>
                            <p className='text-xs uppercase tracking-[0.18em] text-[#6A77B8]'>Flexible payments</p>
                            <p className='mt-1 text-sm font-semibold'>Online and cash supported</p>
                        </div>
                        <img className='relative w-full h-auto rounded-3xl md:max-w-[92%] md:ml-auto' src={assets.header_img} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header
