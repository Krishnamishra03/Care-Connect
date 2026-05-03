import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='pb-16'>
      <div className='pt-10 text-center'>
        <p className='text-sm font-medium tracking-[0.3em] text-primary'>ABOUT CARECONNECT</p>
        <h1 className='mt-3 text-3xl sm:text-4xl font-semibold text-gray-800'>Healthcare access made simple, clear, and reliable.</h1>
        <p className='max-w-3xl mx-auto mt-4 text-sm sm:text-base text-gray-500 leading-7'>
          CareConnect helps patients discover trusted doctors, book appointments quickly, and manage consultations with less friction.
          Our goal is to make everyday healthcare coordination feel straightforward instead of stressful.
        </p>
      </div>

      <div className='my-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center'>
        <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EAF1FF] via-white to-[#F7FAFF] p-4 shadow-sm border border-[#E8EEF8]'>
          <div className='absolute -top-8 -right-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl'></div>
          <img className='relative w-full rounded-2xl object-cover' src={assets.about_image} alt="CareConnect platform overview" />
        </div>
        <div className='space-y-6'>
          <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-sm'>
            <p className='text-xs font-semibold tracking-[0.25em] text-primary'>WHO WE ARE</p>
            <p className='mt-3 text-sm leading-7 text-gray-600'>
              CareConnect is a modern healthcare booking platform built to connect patients with verified doctors across key specialties.
              From first-time consultations to follow-up appointments, we provide a smoother way to plan care, track bookings, and stay informed.
            </p>
          </div>
          <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-sm'>
            <p className='text-xs font-semibold tracking-[0.25em] text-primary'>WHAT WE FOCUS ON</p>
            <p className='mt-3 text-sm leading-7 text-gray-600'>
              We focus on reducing confusion in the appointment process. That means clearer doctor discovery, simpler booking, flexible payment
              options, and better visibility into appointment status, receipts, and follow-up actions.
            </p>
          </div>
          <div className='rounded-2xl border border-gray-100 bg-white p-6 shadow-sm'>
            <p className='text-xs font-semibold tracking-[0.25em] text-primary'>OUR VISION</p>
            <p className='mt-3 text-sm leading-7 text-gray-600'>
              Our vision is to create a dependable digital healthcare experience where patients can access care confidently and providers can
              manage appointments efficiently, without unnecessary delays or operational friction.
            </p>
          </div>
        </div>
      </div>

      <div className='mt-14 text-center'>
        <p className='text-sm font-medium tracking-[0.3em] text-primary'>WHY CHOOSE US</p>
        <h2 className='mt-3 text-2xl sm:text-3xl font-semibold text-gray-800'>Designed for real appointment workflows</h2>
      </div>

      <div className='mt-8 grid gap-5 md:grid-cols-3'>
        <div className='rounded-3xl border border-gray-100 bg-white px-8 py-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md'>
          <p className='text-xs font-semibold tracking-[0.25em] text-primary'>EFFICIENCY</p>
          <h3 className='mt-4 text-lg font-semibold text-gray-800'>Fast booking flow</h3>
          <p className='mt-3 text-sm leading-7 text-gray-600'>
            Search doctors, compare availability, and confirm appointments in a few clear steps without unnecessary back-and-forth.
          </p>
        </div>
        <div className='rounded-3xl border border-gray-100 bg-white px-8 py-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md'>
          <p className='text-xs font-semibold tracking-[0.25em] text-primary'>CLARITY</p>
          <h3 className='mt-4 text-lg font-semibold text-gray-800'>Transparent status tracking</h3>
          <p className='mt-3 text-sm leading-7 text-gray-600'>
            Patients and providers can clearly see payment mode, booking state, receipt status, and appointment progress at a glance.
          </p>
        </div>
        <div className='rounded-3xl border border-gray-100 bg-white px-8 py-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md'>
          <p className='text-xs font-semibold tracking-[0.25em] text-primary'>TRUST</p>
          <h3 className='mt-4 text-lg font-semibold text-gray-800'>Reliable care coordination</h3>
          <p className='mt-3 text-sm leading-7 text-gray-600'>
            CareConnect supports both patients and doctors with a more organized consultation journey, from booking to follow-up.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
