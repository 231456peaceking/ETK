import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const events = [
  {
    date: 'JUN 15',
    title: 'Community BBQ',
    time: '12:00 PM',
    location: 'Church Grounds',
    desc: 'Join us for food, fun, and fellowship with our local community.'
  },
  {
    date: 'JUN 20',
    title: 'Youth Camp Registration',
    time: '9:00 AM',
    location: 'Main Office',
    desc: 'Registration opens for our annual summer youth camp. Don\'t miss out!'
  },
  {
    date: 'THU 10',
    title: 'Women\'s Bible Study',
    time: '10:00 AM',
    location: 'Fellowship Hall',
    desc: 'Deepening our faith together through study and prayer every Thursday.'
  },
  {
    date: 'SAT 01',
    title: 'Men\'s Breakfast',
    time: '8:00 AM',
    location: 'Church Kitchen',
    desc: 'First Saturday of every month. A time for men to gather, eat, and grow.'
  }
];

export default function Events() {
  return (
    <section id="events" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-gray-600 max-w-xl">
              Stay connected with our community through these upcoming gatherings and special services.
            </p>
          </div>
          <button className="hidden md:flex items-center text-blue-600 font-bold hover:underline">
            View Full Calendar <ExternalLink className="ml-2 h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6 group hover:shadow-md transition-shadow"
            >
              <div className="bg-blue-600 text-white px-6 py-4 rounded-lg flex flex-col items-center justify-center min-w-[120px]">
                <span className="text-xs uppercase tracking-widest font-bold text-blue-100">{event.date.split(' ')[0]}</span>
                <span className="text-2xl font-bold">{event.date.split(' ')[1]}</span>
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{event.title}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-500 mb-2">
                  <span className="flex items-center"><Calendar className="mr-1 h-4 w-4 text-blue-500" /> {event.time}</span>
                  <span className="flex items-center"><MapPin className="mr-1 h-4 w-4 text-blue-500" /> {event.location}</span>
                </div>
                <p className="text-gray-600 text-sm">{event.desc}</p>
              </div>

              <button className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-full text-sm font-bold hover:bg-blue-600 hover:text-white transition-all">
                Register
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}