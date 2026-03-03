import { motion } from 'motion/react';
import { Globe2 } from 'lucide-react';

export default function InternationalEvents() {
  const events = [
    { name: "Construction Conclave", location: "Dubai" },
    { name: "Driving Steel Conferences", location: "Pattaya & Abu Dhabi" },
    { name: "Tata Steel Manufacturing Conference", location: "Hong Kong" },
    { name: "Tata Steel HRM Conference", location: "Hong Kong" },
    { name: "Tata Steelium Launch", location: "Colombo" },
    { name: "Tata Steelium 10th Anniversary", location: "Vienna" },
    { name: "Tata Steel Tubes Division Meets", location: "Dubai, Malaysia, Kuala Lumpur, Vietnam, Cambodia, Shanghai" },
    { name: "Tata Steel Flat Products Meets", location: "Mauritius, Hong Kong, Bali" },
    { name: "Tata Tiscon Parivaar Meets", location: "Beijing, Bali, Istanbul, Moscow, St. Petersburg, Cape Town" },
    { name: "Tata Steel TQM Meet", location: "Bali & Rome" },
    { name: "TMILL Meet", location: "Langkawi & Abu Dhabi" },
    { name: "Tata Tiscon Readybuild Meet", location: "Singapore" },
    { name: "Tata Agrico Meet", location: "Istanbul" },
    { name: "BPRS Meet", location: "Barcelona & Madrid" },
    { name: "Tata Steel Engineering & Projects Meet", location: "Bangkok" },
    { name: "Tata Tinplate – International Conference", location: "Tinplate Packaging" }
  ];

  return (
    <section id="international" className="py-24 relative bg-white overflow-hidden">
      {/* Faint world map texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">International Events</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Global Reach</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: List */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[700px] overflow-y-auto custom-scrollbar pr-4">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 8) * 0.05 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-5 flex items-start group hover:shadow-xl transition-all duration-300"
              >
                <div className="p-2 bg-slate-50 rounded-full mr-3 group-hover:bg-gold-500/10 transition-colors">
                  <Globe2 className="w-5 h-5 text-navy-800 group-hover:text-gold-500 transition-colors" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-navy-900 mb-1 leading-tight">{event.name}</h3>
                  <p className="text-gold-500 font-medium text-xs">{event.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Image Gallery */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-lg h-48 relative group"
            >
              <img src="https://img.sanishtech.com/u/33ec1ebf1b86e07035e19f6bee19ac61.jpg" alt="International Event Russia" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl overflow-hidden shadow-lg h-64 relative group"
            >
              <img src="https://img.sanishtech.com/u/5df5975e5f325817047c0b014af03891.jpg" alt="International Event Russia" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl overflow-hidden shadow-lg h-80 relative group col-span-1 -mt-16"
            >
              <img src="https://img.sanishtech.com/u/41d6ffbe90535116656a471107cc3b85.jpg" alt="International Event Russia" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-lg h-64 relative group"
            >
              <img src="https://img.sanishtech.com/u/d9fbdeec042b6f9ce91537e92112b222.jpg" alt="International Event Dubai" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl overflow-hidden shadow-lg h-56 relative group -mt-16"
            >
              <img src="https://img.sanishtech.com/u/36a947c875d282ca89c782306fa2fee1.jpg" alt="International Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-lg h-64 relative group"
            >
              <img src="https://img.sanishtech.com/u/eccfdc70126ba24ae4d119e2872d6c21.jpg" alt="International Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
