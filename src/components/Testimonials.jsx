import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Web Developer',
      content: 'This tool has saved me countless hours. The conversion quality is excellent and it handles complex CSS perfectly.',
      rating: 5,
      avatar: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Manager',
      content: 'We use this daily for generating reports from our web dashboards. Fast, reliable, and completely free!',
      rating: 5,
      avatar: 'MC'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Freelance Designer',
      content: 'The best HTML to PDF converter I\'ve found. Great for client deliverables and maintaining design integrity.',
      rating: 5,
      avatar: 'ER'
    },
    {
      name: 'David Kim',
      role: 'Software Engineer',
      content: 'Clean interface, fast processing, and excellent output quality. Exactly what I needed for my projects.',
      rating: 5,
      avatar: 'DK'
    },
    {
      name: 'Lisa Thompson',
      role: 'Content Creator',
      content: 'Simple to use and produces professional-looking PDFs. The mobile version works great too!',
      rating: 5,
      avatar: 'LT'
    },
    {
      name: 'James Wilson',
      role: 'Business Analyst',
      content: 'Reliable tool for converting our web reports to PDF. No registration hassle and always works perfectly.',
      rating: 5,
      avatar: 'JW'
    }
  ]

  const trustIndicators = [
    { label: 'SSL Secured', value: '256-bit' },
    { label: 'Privacy First', value: 'No Data Stored' },
    { label: 'Global CDN', value: 'Fast Worldwide' },
    { label: 'Open Source', value: 'Transparent' }
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied users who trust our HTML to PDF converter for their daily needs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-semibold text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex items-center mb-3">
                {renderStars(testimonial.rating)}
              </div>
              
              <div className="relative">
                <Quote className="absolute -top-2 -left-1 h-6 w-6 text-gray-300" />
                <p className="text-gray-700 leading-relaxed pl-6">
                  {testimonial.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Trusted & Secure</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-bold text-primary-600 mb-1">
                  {indicator.value}
                </div>
                <div className="text-sm text-gray-600">
                  {indicator.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Rating */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-yellow-50 px-6 py-3 rounded-full border border-yellow-200">
            <div className="flex items-center space-x-1">
              {renderStars(5)}
            </div>
            <span className="text-gray-700 font-medium">4.9/5 from 10,000+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials