import { Zap, Shield, Globe, Code, Heart, Smartphone } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Convert HTML to PDF in seconds with our optimized conversion engine.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      icon: Shield,
      title: 'No Registration',
      description: 'Start converting immediately without creating an account or providing personal information.',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Globe,
      title: 'Web Content',
      description: 'Convert any website or web page directly by entering the URL.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Code,
      title: 'Developer Friendly',
      description: 'Perfect for developers with support for custom HTML, CSS, and JavaScript.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Heart,
      title: 'Completely Free',
      description: 'No hidden costs, no premium plans. All features are available for free.',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: Smartphone,
      title: 'Mobile Ready',
      description: 'Works perfectly on all devices - desktop, tablet, and mobile.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    }
  ]

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Converter?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the most reliable and feature-rich HTML to PDF conversion tool available online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="feature-card group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 ${feature.bgColor} rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Professionals</h3>
            <p className="text-gray-600 mb-6">
              Our HTML to PDF converter is used by developers, designers, marketers, and businesses 
              worldwide to create professional documents from web content.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">99.9%</div>
                <div className="text-gray-600">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">&lt;2s</div>
                <div className="text-gray-600">Average Conversion</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
                <div className="text-gray-600">Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features