const { Resend } = require('resend')
require('dotenv').config()

module.exports = async (req, res, manifest) => {
  const resend = new Resend(process.env.RESEND_API_KEY)

  resend.emails.send({
    from: 'onboarding@resend.dev',
    to: process.env.ADMIN_EMAIL,
    subject: 'New Contact Form Submission',
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${req.body['firstName']} ${req.body['lastName']}</p>
      <p><strong>Email:</strong> ${req.body['email']}</p>
      <p><strong>Message:</strong></p>
      <p>${req.body['message']}</p>
    `,
  })
}
