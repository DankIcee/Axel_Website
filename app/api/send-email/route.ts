import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, phone, service, budget, message } = body

    console.log('Form data received:', { name, email, company, phone, service, budget, message })

    // Use service directly (it comes from the form)
    const formattedService = service || 'Not specified'

    const data = await resend.emails.send({
      from: 'Asyxa Contact Form <noreply@asyxa.com>',
      to: ['khasim.a@asyxa.com'],
      subject: `New Project Inquiry from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
              }
              .container {
                background: white;
                border-radius: 12px;
                padding: 40px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              }
              .header {
                border-bottom: 3px solid #9333ea;
                padding-bottom: 20px;
                margin-bottom: 30px;
              }
              h1 {
                color: #9333ea;
                margin: 0;
                font-size: 24px;
              }
              .field {
                margin-bottom: 20px;
              }
              .label {
                font-weight: 600;
                color: #666;
                font-size: 12px;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 5px;
              }
              .value {
                color: #111;
                font-size: 16px;
              }
              .message-box {
                background: #f9f9f9;
                border-left: 4px solid #9333ea;
                padding: 20px;
                border-radius: 4px;
                margin-top: 20px;
              }
              .footer {
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #eee;
                text-align: center;
                color: #999;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🚀 New Project Inquiry</h1>
              </div>

              <div class="field">
                <div class="label">Name</div>
                <div class="value">${name}</div>
              </div>

              <div class="field">
                <div class="label">Email</div>
                <div class="value">${email}</div>
              </div>

              ${company ? `
              <div class="field">
                <div class="label">Company</div>
                <div class="value">${company}</div>
              </div>
              ` : ''}

              ${phone ? `
              <div class="field">
                <div class="label">Phone</div>
                <div class="value">${phone}</div>
              </div>
              ` : ''}

              <div class="field">
                <div class="label">Service Type</div>
                <div class="value">${formattedService}</div>
              </div>

              <div class="field">
                <div class="label">Budget</div>
                <div class="value">${budget}</div>
              </div>

              <div class="message-box">
                <div class="label">Project Details</div>
                <div class="value">${message.replace(/\n/g, '<br>')}</div>
              </div>

              <div class="footer">
                Sent via Asyxa Project Blueprint Form
              </div>
            </div>
          </body>
        </html>
      `,
    })

    console.log('Email sent successfully:', data)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Error sending email:', error)
    console.error('Full error details:', JSON.stringify(error, null, 2))
    return NextResponse.json(
      { error: 'Failed to send email', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
