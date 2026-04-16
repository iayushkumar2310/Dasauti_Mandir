export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-temple-dark to-temple-saffron text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">About Dasauti Mandir</h1>
          <p className="text-xl opacity-90">Discover our history, mission, and values</p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-temple-dark mb-6">Our History</h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Dasauti Mandir is a historic Hindu temple located in Amba, Bihar, built by the visionary Shrisav. Originally engaged in the yarn business, Shrisav expanded his ventures into the textile industry and became a renowned figure of his time.
              </p>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                The temple stands as a testament to Shrisav's devotion and his commitment to spiritual welfare. This sacred place has been serving as a center for religious practices, community gatherings, and spiritual awakening for generations.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Today, his grandchildren continue his legacy, maintaining the temple and ensuring its role as a beacon of faith and community service in the region.
              </p>
            </div>
            <div className="bg-gradient-to-br from-temple-saffron to-temple-gold p-8 rounded-lg text-white">
              <div className="text-6xl mb-6">🏛️</div>
              <h3 className="text-2xl font-bold mb-4">A Legacy of Faith</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Founded by the visionary Shrisav</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Center for spiritual awakening</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Community service hub</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Multi-generational stewardship</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>24/7 accessibility for devotees</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Our Mission & Vision</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-temple-dark mb-4">🎯 Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To serve as a sanctuary of spiritual solace and community welfare, promoting Hindu values, devotion, and social harmony. We aim to preserve our cultural heritage while serving the spiritual and material needs of our community.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-temple-dark mb-4">✨ Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be a beacon of faith and enlightenment, fostering spiritual growth, community unity, and social development. We envision a thriving community where devotion and service go hand in hand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🙏</div>
              <h3 className="text-xl font-bold text-temple-dark mb-2">Devotion</h3>
              <p className="text-gray-600">Unwavering faith and spiritual dedication</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-bold text-temple-dark mb-2">Compassion</h3>
              <p className="text-gray-600">Service to community with love and care</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-temple-dark mb-2">Unity</h3>
              <p className="text-gray-600">Building harmony among all devotees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-temple-dark mb-12">Temple Facilities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <span className="text-3xl">♿</span>
              <div>
                <h3 className="font-bold text-temple-dark">Wheelchair Accessible</h3>
                <p className="text-gray-600">Accessible entrance for differently-abled visitors</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <span className="text-3xl">⏰</span>
              <div>
                <h3 className="font-bold text-temple-dark">24/7 Open</h3>
                <p className="text-gray-600">Always accessible for devotees and visitors</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <span className="text-3xl">🕯️</span>
              <div>
                <h3 className="font-bold text-temple-dark">Prayer Halls</h3>
                <p className="text-gray-600">Well-maintained meditation and prayer spaces</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <span className="text-3xl">📱</span>
              <div>
                <h3 className="font-bold text-temple-dark">Online Services</h3>
                <p className="text-gray-600">Virtual darshan and online engagement options</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
