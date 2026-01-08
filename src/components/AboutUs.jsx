import { Leaf, Heart, Award, Users } from 'lucide-react';

function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">About Paradise Nursery</h1>
          <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bringing nature's beauty to your doorstep since 2010
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Paradise Nursery began with a simple vision: to make beautiful, healthy houseplants accessible to everyone.
              What started as a small family-owned greenhouse has blossomed into a thriving online plant shop serving
              thousands of happy customers across the country.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe that every home deserves the touch of nature. Our carefully curated collection features plants
              that not only beautify your space but also purify your air and enhance your well-being. Each plant is
              hand-selected by our expert horticulturists to ensure you receive only the finest quality.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At Paradise Nursery, we're committed to fostering a greener planet, one plant at a time. Our mission
              extends beyond selling plants - we're dedicated to educating and inspiring our community about the joys
              and benefits of indoor gardening.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We work directly with sustainable growers who share our values of environmental responsibility. Every
              plant purchase supports eco-friendly growing practices and helps reduce our carbon footprint. Together,
              we're cultivating a more sustainable future.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-md p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h3>
            <p className="text-gray-600">
              Hand-selected plants grown with care and expertise
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Care</h3>
            <p className="text-gray-600">
              Detailed care guides and ongoing support for every plant
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable</h3>
            <p className="text-gray-600">
              Eco-friendly practices from greenhouse to your home
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Community</h3>
            <p className="text-gray-600">
              Join thousands of plant lovers in our growing community
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Why Choose Paradise Nursery?</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
            We're more than just a plant shop. We're your partners in creating a greener, healthier, and more
            beautiful living space. Every plant comes with our satisfaction guarantee and lifetime support.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-left">
            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-full p-2 mt-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Free Shipping</h4>
                <p className="text-sm opacity-90">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-full p-2 mt-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">30-Day Guarantee</h4>
                <p className="text-sm opacity-90">Healthy plants or your money back</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-full p-2 mt-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Expert Support</h4>
                <p className="text-sm opacity-90">24/7 plant care assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
