import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import { specialityData } from '../assets/assets'

const Doctors = () => {

  const { speciality } = useParams()

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div className='pb-16'>
      <div className='rounded-[32px] border border-[#E6ECF7] bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEF4FF] px-6 py-8 sm:px-8 md:px-10'>
        <p className='text-sm font-medium tracking-[0.28em] text-primary'>DOCTOR DIRECTORY</p>
        <div className='mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-2xl'>
            <h1 className='text-3xl font-semibold text-gray-800 sm:text-4xl'>Find doctors by speciality and availability.</h1>
            <p className='mt-3 text-sm leading-7 text-gray-500 sm:text-base'>
              Browse specialists, compare experience, and move directly into appointment booking with clearer doctor profiles and cleaner category filters.
            </p>
          </div>
          <div className='rounded-2xl border border-white/70 bg-white/80 px-5 py-4 shadow-sm'>
            <p className='text-sm text-gray-500'>Showing</p>
            <p className='mt-1 text-2xl font-semibold text-gray-800'>{filterDoc.length}</p>
            <p className='text-sm text-gray-500'>{speciality ? `${speciality} doctors` : 'total doctors'}</p>
          </div>
        </div>
      </div>

      <div className='flex flex-col lg:flex-row items-start gap-6 mt-8'>
        <div className='w-full lg:max-w-[280px] rounded-[28px] border border-[#E6ECF7] bg-white p-5 shadow-sm'>
          <div className='flex items-center justify-between gap-3'>
            <div>
              <p className='text-sm font-semibold tracking-[0.2em] text-primary'>FILTERS</p>
              <p className='mt-2 text-sm text-gray-500'>Choose a speciality to narrow the doctor list.</p>
            </div>
            <button onClick={() => setShowFilter(!showFilter)} className={`py-2 px-4 border rounded-full text-sm transition-all lg:hidden ${showFilter ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600'}`}>Filters</button>
          </div>
          <div className={`mt-5 flex-col gap-3 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden lg:flex'}`}>
            <button onClick={() => navigate('/doctors')} className={`text-left rounded-2xl border px-4 py-3 transition-all ${!speciality ? 'bg-[#E8EEFF] border-[#C9D8FF] text-gray-900' : 'border-gray-200 hover:border-primary/30 hover:bg-[#F8FAFF]'}`}>All Specialities</button>
            {specialityData.map((item) => (
              <button
                key={item.speciality}
                onClick={() => speciality === item.speciality ? navigate('/doctors') : navigate(`/doctors/${item.speciality}`)}
                className={`text-left rounded-2xl border px-4 py-3 transition-all ${speciality === item.speciality ? 'bg-[#E8EEFF] border-[#C9D8FF] text-gray-900' : 'border-gray-200 hover:border-primary/30 hover:bg-[#F8FAFF]'}`}
              >
                {item.speciality}
              </button>
            ))}
          </div>
        </div>

        <div className='w-full grid grid-cols-auto gap-4 gap-y-6'>
          {filterDoc.map((item, index) => (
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
          {filterDoc.length === 0 && (
            <div className='col-span-full rounded-[28px] border border-dashed border-gray-200 bg-white px-6 py-12 text-center text-gray-500'>
              No doctors found for this speciality right now.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors
