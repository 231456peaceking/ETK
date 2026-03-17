import React from 'react';
import { motion } from 'framer-motion';
import { Users, Music, ShieldCheck, HeartPulse } from 'lucide-react';

const ministries = [
  {
    title: 'Youth Ministry',
    description: 'Empowering the next generation to lead and live for Christ.',
    icon: <Users className="h-8 w-8 text-blue-600" />,
    image: '/etk-pictures/1773650789986.jpg'
  },
  {
    title: 'Worship Team',
    description: 'Leading our congregation into a deep encounter with God.',
    icon: <Music className="h-8 w-8 text-blue-600" />,
    image: '/etk-pictures/1773650792899.jpg'
  },
  {
    title: "Children's Church",
    description: 'Building a strong spiritual foundation in a fun environment.',
    icon: <ShieldCheck className="h-8 w-8 text-blue-600" />,
    image: '/etk-pictures/1773650795699.jpg'
  },
  {
    title: 'Welfare & Care',
    description: 'Serving the physical and emotional needs of our community.',
    icon: <HeartPulse className="h-8 w-8 text-blue-600" />,
    image: '/etk-pictures/1773650798077.jpg'
  }
];

export default function Ministries() {
  return (
    <section id="ministries" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Ministries</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            There is a place for everyone at Evangelistic Temple Kenya. Find where you belong and start your journey of service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ministries.map((ministry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={ministry.image} 
                  alt={ministry.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-6">
                <div className="mb-4">{ministry.icon}</div>
                <h3 className="text-xl font-bold mb-2">{ministry.title}</h3>
                <p className="text-gray-600 text-sm">{ministry.description}</p>
                <button className="mt-4 text-blue-600 font-semibold text-sm flex items-center hover:underline">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}