import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img 
                src="/etk-pictures/1773650714856.jpg" 
                alt="Evangelistic Temple Kenya Building" 
                className="rounded-2xl shadow-2xl relative z-10 w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-100 rounded-2xl -z-0 hidden md:block" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">About Our Church</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Deeply Rooted in Nakuru, <br />Reaching the World</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Founded in the heart of Nakuru City, Grace Community Chapel has been a lighthouse of faith for over 15 years. We believe in building a church that looks like our community—vibrant, diverse, and full of grace.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Clock className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Service Times</h4>
                  <p className="text-gray-600 text-sm">Every Sunday at 9:30 AM (Sunday School) & 10:45 AM (Main Service)</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <MapPin className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Location</h4>
                  <p className="text-gray-600 text-sm">Heshima, along Sitaroad, Nakuru County</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Users className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Community Outreach</h4>
                  <p className="text-gray-600 text-sm">Active programs supporting local families and youth.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}