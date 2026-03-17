import React from 'react';
import { motion } from 'framer-motion';
import { Play, Calendar, User, ArrowRight } from 'lucide-react';

const sermons = [
  {
    title: 'The Power of Faith',
    speaker: 'Pastor Samuel Kamau',
    date: 'Oct 15, 2023',
    image: '/etk-pictures/1773650748600.jpg',
    category: 'Spiritual Growth'
  },
  {
    title: 'Nakuru on Our Knees',
    speaker: 'Pastor Grace Wambui',
    date: 'Oct 08, 2023',
    image: '/etk-pictures/1773650757393.jpg',
    category: 'Prayer'
  },
  {
    title: 'Walking in Grace',
    speaker: 'Evangelist David Mutua',
    date: 'Oct 01, 2023',
    image: '/etk-pictures/1773650787556.jpg',
    category: 'Discipleship'
  }
];

export default function Sermons() {
  return (
    <section id="sermons" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-blue-600 font-bold uppercase text-sm tracking-widest">Latest Media</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Watch & Listen</h2>
            <p className="text-gray-600 max-w-xl">
              Missed a service? Catch up on our latest sermons and teachings from our pastoral team.
            </p>
          </div>
          <button className="hidden md:flex items-center text-blue-600 font-bold hover:underline">
            Browse All Sermons <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {sermons.map((sermon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 shadow-lg shadow-gray-200">
                <img 
                  src={sermon.image} 
                  alt={sermon.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/40 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                    <Play className="text-white fill-white h-8 w-8" />
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {sermon.category}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{sermon.title}</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center"><User className="mr-1.5 h-4 w-4" /> {sermon.speaker}</span>
                <span className="flex items-center"><Calendar className="mr-1.5 h-4 w-4" /> {sermon.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-10 md:hidden">
          <button className="w-full bg-gray-100 py-4 rounded-xl font-bold text-gray-700">
            View All Sermons
          </button>
        </div>
      </div>
    </section>
  );
}