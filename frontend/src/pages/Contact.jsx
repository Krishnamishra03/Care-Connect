import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className='pb-16'>
      <div className='pt-10 text-center'>
        <p className='text-sm font-medium tracking-[0.3em] text-primary'>CONTACT CARECONNECT</p>
        <h1 className='mt-3 text-3xl sm:text-4xl font-semibold text-gray-800'>We are here to help you stay connected to care.</h1>
        <p className='max-w-3xl mx-auto mt-4 text-sm sm:text-base text-gray-500 leading-7'>
          Reach out for appointment support, platform questions, or partnership enquiries. We aim to keep communication clear and responsive.
        </p>
      </div>

      <div className='my-12 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center'>
        <div className='relative overflow-hidden rounded-[32px] border border-[#E6ECF7] bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEF4FF] p-4 shadow-sm'>
          <div className='absolute -top-8 -left-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl'></div>
          <img className='relative w-full rounded-[24px] object-cover' src={assets.contact_image} alt="Contact CareConnect support team" />
        </div>
        <div className='grid gap-5'>
          <div className='rounded-3xl border border-gray-100 bg-white p-6 shadow-sm'>
            <p className='text-xs font-semibold tracking-[0.25em] text-primary'>OUR OFFICE</p>
            <p className='mt-4 text-lg font-semibold text-gray-800'>CareConnect Support Desk</p>
            <p className='mt-3 text-sm leading-7 text-gray-500'>
              MP Nagar, DB Mall Front
              <br />
              Bhopal, Madhya Pradesh
            </p>
          </div>
          <div className='rounded-3xl border border-gray-100 bg-white p-6 shadow-sm'>
            <p className='text-xs font-semibold tracking-[0.25em] text-primary'>REACH US</p>
            <p className='mt-4 text-sm leading-7 text-gray-500'>
              Tel: +91-7067991838
              <br />
              Email: himanshutripathi1838@gmail.com
            </p>
          </div>
          <div className='rounded-3xl border border-gray-100 bg-white p-6 shadow-sm'>
            <p className='text-xs font-semibold tracking-[0.25em] text-primary'>CAREERS AT CARECONNECT</p>
            <p className='mt-4 text-sm leading-7 text-gray-500'>
              Learn more about the teams building appointment workflows, patient support tools, and doctor operations at CareConnect.
            </p>
            <button className='mt-5 border border-gray-800 px-7 py-3 rounded-full text-sm font-medium hover:bg-gray-900 hover:text-white transition-all duration-300'>Explore Jobs</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
