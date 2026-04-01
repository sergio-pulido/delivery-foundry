'use client';

import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function Showcase() {
  const showcases = [
    {
      title: "Dashboard Overview",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      image: "/images/placeholder.webp",
      features: ["Real-time data", "Interactive charts", "Custom widgets"]
    },
    {
      title: "Mobile Experience",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      image: "/images/placeholder.webp",
      features: ["Responsive design", "Touch optimized", "Offline support"]
    },
    {
      title: "Analytics Dashboard",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      image: "/images/placeholder.webp",
      features: ["Data visualization", "Export capabilities", "Custom reports"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Product Showcase
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the key features and capabilities that make our solution stand out from the rest.
          </p>
        </motion.div>

        {/* Showcase Items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-24"
        >
          {showcases.map((showcase, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {showcase.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {showcase.description}
                </p>
                
                {/* Features List */}
                <ul className="space-y-3">
                  {showcase.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Learn More
                  <ArrowRightIcon className="w-4 h-4 ml-2" />
                </button>
              </div>

              {/* Image */}
              <div className="flex-1">
                <div className="relative">
                  <div className="w-full h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-lg flex items-center justify-center">
                    <div className="text-center text-blue-600">
                      <div className="text-6xl mb-4">📱</div>
                      <p className="text-lg font-medium">Screenshot Placeholder</p>
                      <p className="text-sm opacity-75">Replace with actual product image</p>
                    </div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-20" />
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full opacity-30" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
