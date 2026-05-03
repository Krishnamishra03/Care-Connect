import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const RelatedDoctors = ({ speciality, docId }) => {

    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    const [relDoc, setRelDoc] = useState([])

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData)
        }
    }, [doctors, speciality, docId])

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-[#262626]'>
            <p className='text-sm font-medium tracking-[0.28em] text-primary'>RELATED DOCTORS</p>
            <h1 className='text-3xl font-semibold text-center'>Similar specialists you can book next</h1>
            <p className='sm:w-2/3 lg:w-1/2 text-center text-sm leading-7 text-gray-500'>Explore more doctors from the same speciality with the same clear availability and consultation details.</p>
            <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
                {relDoc.map((item, index) => (
                    <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='group border border-[#D6E3FF] rounded-[26px] overflow-hidden cursor-pointer bg-white shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-500' key={index}>
                        <div className='relative'>
                            <div className='absolute inset-0 bg-gradient-to-t from-[#DCE7FF] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                            <img className='bg-[#EAEFFF]' src={item.image} alt="" />
                        </div>
                        <div className='p-5'>
                            <div className='flex items-center justify-between gap-3'>
                                <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-600' : "text-gray-500"}`}>
                                    <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : "bg-gray-500"}`}></p><p>{item.available ? 'Available' : "Not Available"}</p>
                                </div>
                                <p className='rounded-full bg-[#F3F6FF] px-3 py-1 text-xs font-medium text-primary'>{item.degree}</p>
                            </div>
                            <p className='mt-4 text-[#262626] text-lg font-semibold'>{item.name}</p>
                            <p className='text-[#5C5C5C] text-sm'>{item.speciality}</p>
                            <div className='mt-4 flex items-center justify-between text-sm text-gray-500'>
                                <p>{item.experience}</p>
                                <p className='font-medium text-gray-700'>INR {item.fees}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* <button className='bg-[#EAEFFF] text-gray-600 px-12 py-3 rounded-full mt-10'>more</button> */}
        </div>
    )
}

export default RelatedDoctors
