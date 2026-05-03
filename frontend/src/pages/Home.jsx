import React from 'react'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div>
      <Header />
      <section className='relative my-12 overflow-hidden rounded-[32px] border border-[#E6ECF7] bg-gradient-to-br from-white via-[#F7FAFF] to-[#EEF4FF] px-6 py-10 sm:px-10 md:px-14'>
        <div className='absolute right-0 top-0 h-36 w-36 rounded-full bg-primary/10 blur-3xl'></div>
        <div className='relative'>
          <p className='text-sm font-medium tracking-[0.28em] text-primary'>WHY CARECONNECT</p>
          <div className='mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
            <div className='max-w-2xl'>
              <h2 className='text-3xl font-semibold leading-tight text-gray-800 sm:text-4xl'>A calmer and more dependable way to manage care.</h2>
              <p className='mt-4 text-sm leading-7 text-gray-600 sm:text-base'>
                CareConnect is designed to make the full appointment journey easier to understand, from discovering specialists to tracking payments,
                receipts, and consultation status without confusion.
              </p>
            </div>
            <div className='grid gap-4 sm:grid-cols-3 lg:min-w-[520px]'>
              <div className='rounded-3xl border border-white/70 bg-white/90 p-5 shadow-sm'>
                <p className='text-2xl font-semibold text-gray-800'>100+</p>
                <p className='mt-2 text-sm text-gray-500'>Verified doctors across high-demand specialties.</p>
              </div>
              <div className='rounded-3xl border border-white/70 bg-white/90 p-5 shadow-sm'>
                <p className='text-2xl font-semibold text-gray-800'>3 ways</p>
                <p className='mt-2 text-sm text-gray-500'>Flexible payments with receipts and clear status tracking.</p>
              </div>
              <div className='rounded-3xl border border-white/70 bg-white/90 p-5 shadow-sm'>
                <p className='text-2xl font-semibold text-gray-800'>1 place</p>
                <p className='mt-2 text-sm text-gray-500'>Booking, follow-up, and consultation coordination in one flow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SpecialityMenu />
      <TopDoctors />
      <Banner />
    </div>
  )
}

export default Home
