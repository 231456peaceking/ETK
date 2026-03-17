import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, CreditCard, Landmark, Heart } from 'lucide-react';
import { toast } from 'sonner';

export default function Giving() {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  return (
    <section id="giving" className="py-24 bg-blue-900 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-800 rounded-full opacity-50 blur-3xl" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-blue-700 rounded-full opacity-30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <Heart className="h-12 w-12 text-blue-400 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Support Our Mission</h2>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Your generosity helps us reach more people in Nakuru and beyond with the gospel and practical support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* M-Pesa */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl flex flex-col items-center text-center"
          >
            <div className="bg-green-500 p-4 rounded-full mb-6">
              <Smartphone className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">M-Pesa Paybill</h3>
            <p className="text-blue-100 mb-6">Business No: <br /><span className="text-2xl font-bold text-white">247247</span></p>
            <p className="text-blue-100 mb-6">Account No: <br /><span className="text-2xl font-bold text-white">123456</span></p>
            <button 
              onClick={() => handleCopy('247247')}
              className="mt-auto w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              Copy Paybill
            </button>
          </motion.div>

          {/* Bank Transfer */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl flex flex-col items-center text-center"
          >
            <div className="bg-blue-500 p-4 rounded-full mb-6">
              <Landmark className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">Bank Transfer</h3>
            <p className="text-blue-100 mb-2">Equity Bank Nakuru</p>
            <p className="text-blue-100 mb-6 italic">Grace Community Chapel</p>
            <p className="text-blue-100 mb-6">Acc No: <br /><span className="text-2xl font-bold text-white">0123 4567 890</span></p>
            <button 
              onClick={() => handleCopy('01234567890')}
              className="mt-auto w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              Copy Account
            </button>
          </motion.div>

          {/* Cards */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl flex flex-col items-center text-center"
          >
            <div className="bg-purple-500 p-4 rounded-full mb-6">
              <CreditCard className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">Online Giving</h3>
            <p className="text-blue-100 mb-6">
              Securely give via Credit or Debit card from anywhere in the world.
            </p>
            <button className="mt-auto w-full py-3 bg-blue-500 hover:bg-blue-400 text-white rounded-lg font-bold transition-colors shadow-lg">
              Give Online Now
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}