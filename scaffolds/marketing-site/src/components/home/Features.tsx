'use client';

import { motion } from 'framer-motion';
import { 
  SparklesIcon,
  BoltIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  ChartBarIcon,
  CogIcon
} from '@heroicons/react/24/outline';

export default function Features() {
  const features = [
    {
      icon: SparklesIcon,
      title: "Modern Design",
      description: "Clean, modern interface built with the latest design principles and user experience best practices."
    },
    {
      icon: BoltIcon,
      title: "Lightning Fast",
      description: "Optimized for performance with fast loading times and smooth interactions across all devices."
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure & Reliable",
      description: "Built with security in mind, ensuring your data is protected with industry-standard practices."
    },
    {
      icon: DevicePhoneMobileIcon,
      title: "Responsive",
      description: "Perfect experience on all devices - desktop, tablet, and mobile with adaptive layouts."
    },
    {
      icon: ChartBarIcon,
      title: "Analytics Ready",
      description: "Built-in analytics and tracking capabilities to monitor performance and user engagement."
    },
    {
      icon: CogIcon,
      title: "Easy Customization",
      description: "Simple to customize and extend with modular components and clear documentation."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section className="py-24 bg-white">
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
            Key Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to build modern, scalable web applications with confidence.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <div className="h-full p-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 opacity-5 rounded-bl-full" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
