import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const AllAppointments = () => {

  const { aToken, appointments, cancelAppointment, getAllAppointments, markCashReceived } = useContext(AdminContext)
  const { slotDateFormat, calculateAge, currency } = useContext(AppContext)
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'cash-pending', label: 'Cash Pending' },
    { id: 'cash-received', label: 'Cash Received' },
    { id: 'online-paid', label: 'Online Paid' },
    { id: 'cancelled', label: 'Cancelled' },
    { id: 'completed', label: 'Completed' },
  ]

  const getPaymentMethodLabel = (appointment) => {
    if (appointment.cancelled) return 'Cancelled'
    if (appointment.payment && appointment.paymentDetails?.method === 'Cash') return 'Cash Received'
    if (appointment.payment) return 'Online Paid'
    if (appointment.paymentDetails?.method === 'Cash') return 'Cash Pending'
    return 'Payment Pending'
  }

  const getPaymentBadgeClasses = (appointment) => {
    if (appointment.cancelled) return 'border-red-200 bg-red-50 text-red-500'
    if (appointment.payment && appointment.paymentDetails?.method === 'Cash') return 'border-amber-200 bg-amber-50 text-amber-700'
    if (appointment.payment) return 'border-emerald-200 bg-emerald-50 text-emerald-700'
    if (appointment.paymentDetails?.method === 'Cash') return 'border-orange-200 bg-orange-50 text-orange-700'
    return 'border-gray-200 bg-gray-50 text-gray-500'
  }

  const filteredAppointments = appointments.filter((appointment) => {
    switch (activeFilter) {
      case 'cash-pending':
        return !appointment.cancelled && !appointment.payment && appointment.paymentDetails?.method === 'Cash'
      case 'cash-received':
        return !appointment.cancelled && appointment.payment && appointment.paymentDetails?.method === 'Cash'
      case 'online-paid':
        return !appointment.cancelled && appointment.payment && appointment.paymentDetails?.method !== 'Cash'
      case 'cancelled':
        return appointment.cancelled
      case 'completed':
        return appointment.isCompleted
      default:
        return true
    }
  })

  useEffect(() => {
    if (aToken) {
      getAllAppointments()
    }
  }, [aToken])

  return (
    <div className='w-full max-w-6xl m-5 '>

      <p className='mb-3 text-lg font-medium'>All Appointments</p>
      <div className='flex flex-wrap gap-2 mb-4'>
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-2 rounded-full border text-sm transition-all ${activeFilter === filter.id ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary'}`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr_1fr] grid-flow-col py-3 px-6 border-b'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Payment</p>
          <p>Fees</p>
          <p>Action</p>
        </div>
        {filteredAppointments.map((item, index) => (
          <div className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
            <p className='max-sm:hidden'>{index+1}</p>
            <div className='flex items-center gap-2'>
              <img src={item.userData.image} className='w-8 rounded-full' alt="" /> <p>{item.userData.name}</p>
            </div>
            <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            <div className='flex items-center gap-2'>
              <img src={item.docData.image} className='w-8 rounded-full bg-gray-200' alt="" /> <p>{item.docData.name}</p>
            </div>
            <div>
              <p className={`inline-flex px-2.5 py-1 rounded-full border text-xs font-medium ${getPaymentBadgeClasses(item)}`}>
                {getPaymentMethodLabel(item)}
              </p>
            </div>
            <p>{currency}{item.amount}</p>
            {item.cancelled ? <p className='text-red-400 text-xs font-medium'>Cancelled</p> : item.isCompleted ? <p className='text-green-500 text-xs font-medium'>Completed</p> : <div className='flex items-center gap-2'>{!item.payment && item.paymentDetails?.method === 'Cash' && <button onClick={() => markCashReceived(item._id)} className='border border-amber-500 text-amber-600 px-3 py-1 rounded-full text-xs'>Cash Received</button>}<img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" /></div>}
          </div>
        ))}
        {filteredAppointments.length === 0 && <p className='py-8 text-center text-gray-400'>No appointments found for this filter.</p>}
      </div>

    </div>
  )
}

export default AllAppointments
