import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-4 py-16 text-[#262626]'>
            <p className='text-sm font-medium tracking-[0.28em] text-primary'>SPECIALITIES</p>
            <h1 className='text-3xl font-semibold text-center'>Find the right care path faster</h1>
            <p className='sm:w-2/3 lg:w-1/2 text-center text-sm leading-7 text-gray-500'>
                Browse focused specialties and move directly into doctor discovery with a cleaner, more guided appointment flow.
            </p>
            <div className='flex sm:justify-center gap-4 pt-6 w-full overflow-scroll pb-2'>
                {specialityData.map((item, index) => (
                    <Link to={`/doctors/${item.speciality}`} onClick={() => scrollTo(0, 0)} className='min-w-[128px] rounded-3xl border border-[#E6ECF7] bg-gradient-to-b from-white to-[#F6F9FF] px-4 py-5 text-center text-xs cursor-pointer flex-shrink-0 shadow-sm hover:-translate-y-2 hover:border-primary/30 hover:shadow-md transition-all duration-500' key={index}>
                        <img className='w-16 sm:w-20 mb-3 mx-auto' src={item.image} alt="" />
                        <p className='text-sm font-medium text-gray-700'>{item.speciality}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu
