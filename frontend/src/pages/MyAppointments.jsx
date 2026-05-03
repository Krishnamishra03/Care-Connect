import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import { buildReceiptFromAppointment, openReceiptWindow } from '../utils/receipt'

const MyAppointments = () => {

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [payment, setPayment] = useState('')

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Function to format the date eg. ( 20_01_2000 => 20 Jan 2000 )
    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

    // Getting User Appointments Data Using API
    const getUserAppointments = async () => {
        try {

            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            setAppointments(data.appointments.reverse())

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Function to cancel appointment Using API
    const cancelAppointment = async (appointmentId) => {

        try {

            const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                getUserAppointments()
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }

    }

    const verifyDemoRazorpay = async (appointmentId) => {
        try {
            const { data } = await axios.post(
                backendUrl + "/api/user/verifyRazorpay",
                { appointmentId, demo: true },
                { headers: { token } }
            )

            if (data.success) {
                toast.success(data.message)
                if (data.receipt) {
                    openReceiptWindow(data.receipt)
                }
                setPayment('')
                getUserAppointments()
                navigate('/my-appointments')
                return
            }

            toast.error(data.message)
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const initPay = (order, keyId) => {
        const razorpayKey = keyId || import.meta.env.VITE_RAZORPAY_KEY_ID

        if (!razorpayKey) {
            toast.error('Razorpay key is missing')
            return
        }

        const options = {
            key: razorpayKey,
            amount: order.amount,
            currency: order.currency,
            name: 'Appointment Payment',
            description: "Appointment Payment",
            order_id: order.id,
            receipt: order.receipt,
            theme: {
                color: '#5f6fff'
            },
            handler: async (response) => {

                console.log(response)

                try {
                    const { data } = await axios.post(backendUrl + "/api/user/verifyRazorpay", response, { headers: { token } });
                    if (data.success) {
                        toast.success(data.message)
                        if (data.receipt) {
                            openReceiptWindow(data.receipt)
                        }
                        setPayment('')
                        navigate('/my-appointments')
                        getUserAppointments()
                    } else {
                        toast.error(data.message)
                    }
                } catch (error) {
                    console.log(error)
                    toast.error(error.message)
                }
            }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    // Function to make payment using razorpay
    const appointmentRazorpay = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, { headers: { token } })
            if (data.success) {
                if (data.isDemo) {
                    toast.success(data.message)
                    await verifyDemoRazorpay(appointmentId)
                    return
                }

                if (!window.Razorpay) {
                    toast.error('Razorpay SDK failed to load')
                    return
                }

                initPay(data.order, data.keyId)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const downloadReceipt = (appointment) => {
        const opened = openReceiptWindow(buildReceiptFromAppointment(appointment))

        if (!opened) {
            toast.error('Please allow pop-ups to download the receipt')
        }
    }

    // Function to make payment using stripe
    const appointmentStripe = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-stripe', { appointmentId }, { headers: { token } })
            if (data.success) {
                if (data.message) {
                    toast.success(data.message)
                }
                const { session_url } = data
                window.location.replace(session_url)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const appointmentCash = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-cash', { appointmentId }, { headers: { token } })

            if (data.success) {
                toast.success(data.message)
                if (data.receipt) {
                    openReceiptWindow(data.receipt)
                }
                setPayment('')
                getUserAppointments()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const getPaymentLabel = (appointment) => {
        if (appointment.cancelled) return 'Cancelled'
        if (appointment.payment && appointment.paymentDetails?.method === 'Cash') return 'Cash Received'
        if (appointment.payment) return 'Online Paid'
        if (appointment.paymentDetails?.method === 'Cash') return 'Cash Pending'
        return 'Payment Pending'
    }

    const getPaymentBadgeClasses = (appointment) => {
        if (appointment.cancelled) return 'text-red-500 bg-red-50 border-red-200'
        if (appointment.payment && appointment.paymentDetails?.method === 'Cash') return 'text-amber-700 bg-amber-50 border-amber-200'
        if (appointment.payment) return 'text-emerald-700 bg-emerald-50 border-emerald-200'
        if (appointment.paymentDetails?.method === 'Cash') return 'text-orange-700 bg-orange-50 border-orange-200'
        return 'text-gray-500 bg-gray-50 border-gray-200'
    }

    const getReceiptButtonLabel = (appointment) => {
        if (appointment.payment && appointment.paymentDetails?.method === 'Cash') return 'Download Cash Receipt'
        if (appointment.payment) return 'Download Online Receipt'
        if (appointment.paymentDetails?.method === 'Cash') return 'Download Cash Receipt'
        return 'Download Receipt'
    }



    useEffect(() => {
        if (token) {
            getUserAppointments()
        }
    }, [token])

    return (
        <div>
            <p className='pb-3 mt-12 text-lg font-medium text-gray-600 border-b'>My appointments</p>
            <div className=''>
                {appointments.map((item, index) => (
                    <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b'>
                        <div>
                            <img className='w-36 bg-[#EAEFFF]' src={item.docData.image} alt="" />
                        </div>
                        <div className='flex-1 text-sm text-[#5E5E5E]'>
                            <p className='text-[#262626] text-base font-semibold'>{item.docData.name}</p>
                            <p>{item.docData.speciality}</p>
                            <p className='text-[#464646] font-medium mt-1'>Address:</p>
                            <p className=''>{item.docData.address.line1}</p>
                            <p className=''>{item.docData.address.line2}</p>
                            <p className=' mt-1'><span className='text-sm text-[#3C3C3C] font-medium'>Date & Time:</span> {slotDateFormat(item.slotDate)} |  {item.slotTime}</p>
                        </div>
                        <div></div>
                        <div className='flex flex-col gap-2 justify-end text-sm text-center'>
                            {!item.cancelled && !item.payment && !item.isCompleted && payment !== item._id && <button onClick={() => setPayment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>Pay Online</button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentStripe(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 hover:text-white transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.stripe_logo} alt="" /></button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentRazorpay(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 hover:text-white transition-all duration-300 flex items-center justify-center'><img className='max-w-20 max-h-5' src={assets.razorpay_logo} alt="" /></button>}
                            {!item.cancelled && !item.payment && !item.isCompleted && payment === item._id && <button onClick={() => appointmentCash(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-gray-100 transition-all duration-300'>Cash on Visit</button>}
                            {!item.isCompleted && <button className={`sm:min-w-48 py-2 border rounded font-medium ${getPaymentBadgeClasses(item)}`}>{getPaymentLabel(item)}</button>}
                            {(item.payment || item.paymentDetails?.method === 'Cash') && <button onClick={() => downloadReceipt(item)} className='sm:min-w-48 py-2 border rounded text-[#4B5563] hover:bg-gray-100 transition-all duration-300'>{getReceiptButtonLabel(item)}</button>}

                            {item.isCompleted && <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>Completed</button>}

                            {!item.cancelled && <button onClick={() => navigate(`/video-call/${item._id}`)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>Join Video Call</button>}
                            {!item.cancelled && !item.isCompleted && <button onClick={() => cancelAppointment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel appointment</button>}
                            {item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment cancelled</button>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppointments
