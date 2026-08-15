import { useState } from 'react'

export default function Donate() {
  const [amount, setAmount] = useState('')
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [message, setMessage] = useState('')

  const quickAmounts = [100, 500, 1000, 5000, 10000]

  const handleSubmit = (e) => {
    e.preventDefault()
    // Will integrate with Razorpay API
    console.log({
      amount,
      donorName,
      donorEmail,
      donorPhone,
      message
    })
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Support दसौती मंदीर</h1>
          <p className="text-xl opacity-90">Your donations help us serve the community better</p>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold text-temple-dark mb-8">Make a Donation</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Quick Amount Buttons */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Quick Donation Amount (₹)</label>
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {quickAmounts.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setAmount(String(amt))}
                        className={`py-2 rounded font-bold transition ${
                          amount === String(amt)
                            ? 'bg-temple-gold text-temple-dark'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Custom Amount (₹)</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Donor Name */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Donor Email */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Donor Phone */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+91 XXXXXXXXXX"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message (Optional)</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your blessings or prayers..."
                    rows="4"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-temple-gold"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-temple-saffron to-temple-gold text-temple-dark py-3 rounded-lg font-bold text-lg hover:opacity-90 transition"
                >
                  🙏 Proceed to Payment
                </button>
              </form>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-temple-saffron to-temple-gold p-8 rounded-lg text-white">
                <h3 className="text-2xl font-bold mb-4">Where Your Donation Goes</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🏛️</span>
                    <div>
                      <p className="font-bold">Temple Maintenance</p>
                      <p className="text-sm opacity-90">Preservation of sacred spaces</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">📚</span>
                    <div>
                      <p className="font-bold">Community Programs</p>
                      <p className="text-sm opacity-90">Religious education & services</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🤝</span>
                    <div>
                      <p className="font-bold">Social Welfare</p>
                      <p className="text-sm opacity-90">Supporting local community</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">✨</span>
                    <div>
                      <p className="font-bold">Spiritual Activities</p>
                      <p className="text-sm opacity-90">Daily rituals & celebrations</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-temple-dark mb-4">🎯 Our Goal</h3>
                <p className="text-gray-700 mb-4">
                  We aim to enhance the temple facilities and expand our community service initiatives.
                </p>
                <div className="w-full bg-gray-300 rounded-full h-4">
                  <div className="bg-temple-gold h-4 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">₹6,50,000 of ₹10,00,000 raised</p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <p className="text-sm text-blue-700">
                  ℹ️ <strong>Tax Benefit:</strong> Donations to temples may be eligible for tax deductions. Consult your tax advisor for details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Donor Testimonials</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-yellow-500 mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-4 italic">
                "Supporting दसौती मंदीर has been a fulfilling spiritual experience. Highly recommend!"
              </p>
              <p className="font-bold text-temple-dark">- Rajesh Kumar</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-yellow-500 mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-4 italic">
                "Transparent management and excellent community work. Proud to be part of this mission!"
              </p>
              <p className="font-bold text-temple-dark">- Priya Singh</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-yellow-500 mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-4 italic">
                "My donations have made a real difference in the community. Thank you दसौती मंदीर!"
              </p>
              <p className="font-bold text-temple-dark">- Amit Sharma</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-temple-dark mb-6">Need Assistance?</h2>
          <p className="text-gray-600 mb-8">If you have any questions about donations or need more information, please contact us.</p>
          
          <div className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white p-8 rounded-lg shadow-lg inline-block">
            <p className="text-lg font-semibold mb-4">📞 Contact Shri Anand Kumar</p>
            <a
              href="tel:+917903396071"
              className="inline-block bg-white text-temple-dark px-8 py-3 rounded-lg font-bold hover:bg-temple-gold transition transform hover:scale-105"
            >
              +91 7903396071
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
