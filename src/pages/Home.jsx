import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import Footer from '../components/Footer';
import products from '../data/products.json';

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="bg-gradient-to-r from-orange-50 to-orange-100 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm text-gray-600">Updated March 2025</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-[#d4af37]">Top 10</span>{' '}
                <span className="text-gray-800">Best Mattresses</span>
              </h1>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                You will spend a third of your life on a mattress. MattressVerdict is here to help you make a better choice on your next mattress. We provide detailed reviews of the best mattresses in 2025.
              </p>
              
              <p className="text-sm text-gray-500 italic">
                Disclosure: We receive referral fees from the brands listed below.{' '}
                <a href="#" className="underline hover:text-gray-700">More</a>
              </p>
            </div>
            
            <div className="hidden lg:block">
              <img 
                src="/images/Bla.png"  
                alt="Luxury bedroom with mattress" 
                className="rounded-lg shadow-xl w-full"
                />
            </div>
          </div>
        </div>
      </div>

      {/* Main Product List */}
      <div className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {products.map((product, index) => (
            <Card key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Our Top Choice Section */}
      <div className="bg-gray-100 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Our Top Choice
          </h2>
          
          <div className="max-w-5xl mx-auto">
            <Card product={products[0]} index={0} isTopChoice={true} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;