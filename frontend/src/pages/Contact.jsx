import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Will integrate with backend API
    console.log(formData)
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90">We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-temple-dark mb-8">Get in Touch</h2>
                <p className="text-gray-700 mb-8">
                  Have any questions or inquiries? We're here to help. Fill out the form or reach us directly through the following details.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <span className="text-3xl">📍</span>
                  <div>
                    <h3 className="font-bold text-temple-dark text-lg mb-2">Address</h3>
                    <p className="text-gray-700">
                      Dadhpa Bigha, Amba<br/>
                      Bihar 824111, India
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <span className="text-3xl">⏰</span>
                  <div>
                    <h3 className="font-bold text-temple-dark text-lg mb-2">Opening Hours</h3>
                    <p className="text-gray-700">
                      Open 24 Hours<br/>
                      All Days of the Week
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <span className="text-3xl">📧</span>
                  <div>
                    <h3 className="font-bold text-temple-dark text-lg mb-2">Email</h3>
                    <p className="text-gray-700">
                      info@dasautimandir.com<br/>
                      (Coming Soon)
                    </p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-start space-x-4">
                  <span className="text-3xl">📱</span>
                  <div>
                    <h3 className="font-bold text-temple-dark text-lg mb-2">Follow Us</h3>
                    <div className="space-y-2">
                      <a
                        href="https://facebook.com/DasautiMandir"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-temple-gold hover:text-temple-saffron font-semibold"
                      >
                        Facebook →
                      </a>
                      <p className="text-gray-600 text-sm">Stay updated with our latest events and announcements</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-temple-dark mb-6">Send us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXXXXXXX"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  >
                    <option value="">Select a subject</option>
                    <option value="inquiry">General Inquiry</option>
                    <option value="donation">Donation Query</option>
                    <option value="event">Event Booking</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    rows="5"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-temple-gold text-temple-dark py-2 rounded-lg font-bold hover:bg-temple-saffron transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <details className="bg-white p-6 rounded-lg shadow-lg cursor-pointer">
              <summary className="font-bold text-temple-dark text-lg">What are your visiting hours?</summary>
              <p className="text-gray-700 mt-3">Dasauti Mandir is open 24 hours, 7 days a week. Visitors are welcome at any time for prayers and spiritual activities.</p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-lg cursor-pointer">
              <summary className="font-bold text-temple-dark text-lg">Can I make donations online?</summary>
              <p className="text-gray-700 mt-3">Yes! We accept online donations through our website using various payment methods. Visit our Donate page to contribute.</p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-lg cursor-pointer">
              <summary className="font-bold text-temple-dark text-lg">Is the temple wheelchair accessible?</summary>
              <p className="text-gray-700 mt-3">Yes, we have a wheelchair accessible entrance to ensure all devotees can visit comfortably.</p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-lg cursor-pointer">
              <summary className="font-bold text-temple-dark text-lg">Can I organize events at the temple?</summary>
              <p className="text-gray-700 mt-3">We welcome inquiries for religious events and ceremonies. Please contact us through the form above for more details.</p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow-lg cursor-pointer">
              <summary className="font-bold text-temple-dark text-lg">Are there facilities for large groups?</summary>
              <p className="text-gray-700 mt-3">Yes, we can accommodate group visits. Please get in touch with us in advance to arrange for your group.</p>
            </details>
          </div>
        </div>
      </section>
    </div>
  )
}
