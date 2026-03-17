import React from 'react';
import { motion } from 'framer-motion';
import { Heart, UserPlus, HelpCircle, MapPin } from 'lucide-react';

export default function VisitorInfo() {
  const steps = [
    {
      icon: <UserPlus className="h-6 w-6" />,
      title: 'Plan a Visit',
      desc: 'Let us know you are coming and we will have someone meet you at the door.'
    },
    {
      icon: <HelpCircle className="h-6 w-6" />,
      title: 'What to Expect',
      desc: 'Casual atmosphere, modern worship, and practical Bible teaching.'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'How to Find Us',
      desc: 'We are located in Heshima, Nakuru County, easily accessible from Sitara Road.'
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: 'For Your Kids',
      desc: 'A safe and fun environment where children learn about God at their level.'
    }
  ];

  return (
    <section className="py-20 bg-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">New to Evangelistic Temple?</h2>
          <p className="mt-4 text-gray-600">We would love to welcome you to our family.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-blue-100"
            >
              <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}