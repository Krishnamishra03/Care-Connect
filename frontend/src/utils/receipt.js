const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const formatAmount = (amount) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
}).format(Number(amount || 0))

const formatDateTime = (value) => {
    if (!value) return 'N/A'

    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return 'N/A'

    return new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(date)
}

const formatSlotDate = (slotDate) => {
    if (!slotDate) return 'N/A'

    const [day, month, year] = slotDate.split('_')
    const date = new Date(Number(year), Number(month), Number(day))

    if (Number.isNaN(date.getTime())) {
        return slotDate.replaceAll('_', '/')
    }

    return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(date)
}

const createReceiptNumber = (appointmentId, issuedAt) => {
    const date = new Date(issuedAt || Date.now()).toISOString().slice(0, 10).replaceAll('-', '')
    const appointmentSuffix = String(appointmentId || '').slice(-6).toUpperCase()
    return `CC-${date}-${appointmentSuffix || 'PAYMENT'}`
}

export const buildReceiptFromAppointment = (appointment) => {
    const paymentDetails = appointment?.paymentDetails || {}
    const issuedAt = paymentDetails.paidAt || Date.now()
    const isCashPending = paymentDetails.method === 'Cash' && !appointment?.payment
    const isCashPaid = paymentDetails.method === 'Cash' && appointment?.payment
    const isOnlinePaid = paymentDetails.method !== 'Cash' && appointment?.payment
    const receiptType = isOnlinePaid
        ? 'Online Payment Receipt'
        : isCashPaid
            ? 'Cash Payment Receipt'
            : isCashPending
                ? 'Cash Booking Receipt'
                : 'Booking Receipt'
    const paymentStatus = appointment?.payment
        ? 'Paid'
        : isCashPending
            ? 'Payment Pending'
            : 'Pending'
    const paymentMethod = paymentDetails.method === 'Cash'
        ? 'Cash on Visit'
        : paymentDetails.method || 'Online Payment'

    return {
        receiptNumber: paymentDetails.receiptNumber || createReceiptNumber(appointment?._id, issuedAt),
        appointmentId: appointment?._id,
        patientName: appointment?.userData?.name || 'Patient',
        patientEmail: appointment?.userData?.email || 'N/A',
        doctorName: appointment?.docData?.name || 'Doctor',
        speciality: appointment?.docData?.speciality || 'Consultation',
        amount: formatAmount(appointment?.amount),
        paymentMethod,
        transactionId: paymentDetails.transactionId || 'N/A',
        orderId: paymentDetails.orderId || 'N/A',
        sessionId: paymentDetails.sessionId || 'N/A',
        issuedAt: formatDateTime(issuedAt),
        appointmentDate: formatSlotDate(appointment?.slotDate),
        appointmentTime: appointment?.slotTime || 'N/A',
        clinicAddress: [
            appointment?.docData?.address?.line1,
            appointment?.docData?.address?.line2,
        ].filter(Boolean).join(', ') || 'N/A',
        paymentStatus,
        receiptType,
    }
}

const normalizeReceipt = (receipt) => {
    const clinicAddress = typeof receipt.clinicAddress === 'string'
        ? receipt.clinicAddress
        : [
            receipt.clinicAddress?.line1,
            receipt.clinicAddress?.line2,
        ].filter(Boolean).join(', ') || 'N/A'

    return {
        ...receipt,
        amount: typeof receipt.amount === 'string' ? receipt.amount : formatAmount(receipt.amount),
        issuedAt: String(receipt.issuedAt).includes(':') ? receipt.issuedAt : formatDateTime(receipt.issuedAt),
        appointmentDate: String(receipt.appointmentDate).includes('_') ? formatSlotDate(receipt.appointmentDate) : receipt.appointmentDate,
        clinicAddress,
        paymentStatus: receipt.paymentStatus || 'Pending',
        receiptType: receipt.receiptType || 'Receipt',
    }
}

export const openReceiptWindow = (receipt) => {
    const normalizedReceipt = normalizeReceipt(receipt)
    const title = `${normalizedReceipt.receiptNumber} - CareConnect Receipt`
    const receiptHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #f4f7fb; color: #1f2937; }
    .page { max-width: 820px; margin: 32px auto; background: #fff; border-radius: 20px; box-shadow: 0 18px 45px rgba(15, 23, 42, 0.12); overflow: hidden; }
    .header { padding: 28px 32px; background: linear-gradient(135deg, #4f46e5, #2563eb); color: #fff; }
    .header h1 { margin: 0 0 8px; font-size: 32px; }
    .header p { margin: 0; opacity: 0.92; }
    .content { padding: 32px; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-bottom: 28px; }
    .card { border: 1px solid #e5e7eb; border-radius: 16px; padding: 18px; background: #f8fafc; }
    .label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px; }
    .value { font-size: 16px; font-weight: 600; color: #0f172a; }
    .meta { margin-top: 6px; color: #475569; font-size: 14px; }
    .total { display: flex; justify-content: space-between; align-items: center; padding: 22px 24px; border-radius: 16px; background: #eef2ff; margin-top: 8px; }
    .total strong { font-size: 28px; color: #312e81; }
    .footer { padding: 0 32px 32px; color: #475569; font-size: 14px; }
    @media print {
      body { background: #fff; }
      .page { margin: 0; box-shadow: none; border-radius: 0; }
    }
  </style>
  <script>
    window.addEventListener('load', function () {
      setTimeout(function () {
        window.print();
      }, 300);
    });
  </script>
</head>
<body>
  <div class="page">
    <div class="header">
      <h1>CareConnect</h1>
      <p>${escapeHtml(normalizedReceipt.receiptType)} for your consultation booking</p>
    </div>
    <div class="content">
      <div class="grid">
        <div class="card">
          <div class="label">Receipt Number</div>
          <div class="value">${escapeHtml(normalizedReceipt.receiptNumber)}</div>
          <div class="meta">Issued on ${escapeHtml(normalizedReceipt.issuedAt)}</div>
        </div>
        <div class="card">
          <div class="label">Appointment ID</div>
          <div class="value">${escapeHtml(normalizedReceipt.appointmentId)}</div>
          <div class="meta">${escapeHtml(normalizedReceipt.paymentMethod)} payment • ${escapeHtml(normalizedReceipt.paymentStatus)}</div>
        </div>
        <div class="card">
          <div class="label">Patient</div>
          <div class="value">${escapeHtml(normalizedReceipt.patientName)}</div>
          <div class="meta">${escapeHtml(normalizedReceipt.patientEmail)}</div>
        </div>
        <div class="card">
          <div class="label">Doctor</div>
          <div class="value">${escapeHtml(normalizedReceipt.doctorName)}</div>
          <div class="meta">${escapeHtml(normalizedReceipt.speciality)}</div>
        </div>
        <div class="card">
          <div class="label">Appointment Schedule</div>
          <div class="value">${escapeHtml(normalizedReceipt.appointmentDate)}</div>
          <div class="meta">${escapeHtml(normalizedReceipt.appointmentTime)}</div>
        </div>
        <div class="card">
          <div class="label">Clinic Address</div>
          <div class="value">${escapeHtml(normalizedReceipt.clinicAddress)}</div>
        </div>
        <div class="card">
          <div class="label">Transaction ID</div>
          <div class="value">${escapeHtml(normalizedReceipt.transactionId)}</div>
        </div>
        <div class="card">
          <div class="label">Order / Session Ref</div>
          <div class="value">${escapeHtml(normalizedReceipt.orderId !== 'N/A' ? normalizedReceipt.orderId : normalizedReceipt.sessionId)}</div>
        </div>
      </div>
      <div class="total">
        <span>${escapeHtml(normalizedReceipt.paymentStatus === 'Paid' ? 'Total Paid' : 'Amount Due')}</span>
        <strong>${escapeHtml(normalizedReceipt.amount)}</strong>
      </div>
    </div>
    <div class="footer">
      This is a system-generated receipt from CareConnect for your appointment booking.
    </div>
  </div>
</body>
 </html>`

    const blob = new Blob([receiptHtml], { type: 'text/html' })
    const receiptUrl = URL.createObjectURL(blob)
    const receiptWindow = window.open(receiptUrl, '_blank')

    if (!receiptWindow) {
        URL.revokeObjectURL(receiptUrl)
        return false
    }

    setTimeout(() => URL.revokeObjectURL(receiptUrl), 60000)

    return true
}
