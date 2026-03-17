import React from 'react';
import { Church, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Church className="h-8 w-8 text-blue-500" />
              <span className="text-xl font-bold text-white uppercase tracking-tighter">Evangelistic Temple Kenya</span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              A vibrant family of faith in Nakuru County dedicated to sharing God's love and building strong communities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Facebook size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-blue-500 transition-colors">About Our Church</a></li>
              <li><a href="#ministries" className="hover:text-blue-500 transition-colors">Our Ministries</a></li>
              <li><a href="#events" className="hover:text-blue-500 transition-colors">Upcoming Events</a></li>
              <li><a href="#giving" className="hover:text-blue-500 transition-colors">Ways to Give</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Prayer Request</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Service Hours</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between">
                <span>Sunday School</span>
                <span className="text-blue-400">09:30 AM</span>
              </li>
              <li className="flex justify-between">
                <span>Main Service</span>
                <span className="text-blue-400">10:45 AM</span>
              </li>
              <li className="flex justify-between border-t border-gray-800 pt-4 mt-4">
                <span>Bible Study & Prayer</span>
                <span className="text-blue-400">Wed 7:00 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Location</h4>
            <div className="space-y-4 text-sm">
              <p className="flex items-start">
                <MapPin size={18} className="mr-3 text-blue-500 shrink-0" />
                <span>Heshima, along Sitaroad, Nakuru County</span>
              </p>
              <p className="flex items-center">
                <Phone size={18} className="mr-3 text-blue-500 shrink-0" />
                <span>+254 700 000 000</span>
              </p>
              <p className="flex items-center">
                <Mail size={18} className="mr-3 text-blue-500 shrink-0" />
                <span>pastor@etk.com</span>
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Evangelistic Temple Kenya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}