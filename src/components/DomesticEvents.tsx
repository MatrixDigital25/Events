import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function DomesticEvents() {
  const corporateEvents = [
    "Tata Steel Galvano Launch – Across 6 Cities",
    "Tata Structura Launch – Across 2 Cities",
    "Tata Steel Dealer Meets – Across Multiple Locations",
    "Tata Steel Aspire Launch – Jamshedpur",
    "Tata Tubes 50 Years Celebration – Jamshedpur",
    "Tata Tubes Parivaar Meet – ITC, Manesar",
    "Tata Steel Kalinganagar Plant Launch",
    "Structural Symphony Meet – Tata Steel & L&T",
    "JCAPCPL Plant Launch",
    "Tata BlueScope Plant Launch",
    "Tata BlueScope Durashine Launch – Across 9 Cities",
    "Tata BlueScope Lysaght Conference – Across 3 Cities",
    "Lafarge Concreto Launch – Across 4 Cities",
    "Indian Institute of Metallurgy – Exhibition & Convention",
    "Tata Building India Felicitation Ceremonies"
  ];

  const culturalEvents = [
    "Gopalpur Beach Festival",
    "Kalinganagar Festival",
    "Rajgir Mahotsav",
    "West Bengal Tourism Festival",
    "Essel Mining Bhubaneswar Conference"
  ];

  const galleryImages = [
    "https://img.sanishtech.com/u/27ddef925c7c16e19d014dc6883d035f.jpg",
    "https://img.sanishtech.com/u/65c0341e7f1fa166a9c08cd9d41f3a3b.jpg",
    "https://img.sanishtech.com/u/22d1c607e7a5783befc016899b6c7501.jpg",
    "https://img.sanishtech.com/u/685f9171a1398ac24dd3ac370b7170a9.jpg"
  ];

  return (
    <section id="domestic" className="py-24 relative bg-white overflow-hidden">
      {/* Subtle blue radial glow */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(30,64,175,0.05),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-navy-900 tracking-tight">Domestic & Cultural Events</h2>
          <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-semibold">Nationwide Execution & Community Celebrations</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left: Corporate List */}
          <div className="lg:col-span-6">
            <h3 className="text-xl font-bold text-navy-900 mb-6 flex items-center">
              <span className="w-8 h-px bg-gold-500 mr-3"></span>
              Corporate & Industrial
            </h3>
            <div className="glass-card p-6 md:p-8 max-h-[500px] overflow-y-auto custom-scrollbar">
              <ul className="space-y-2">
                {corporateEvents.map((event, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.03 }}
                    className="group flex items-start p-2 rounded-xl hover:bg-gold-500/5 transition-colors duration-300 cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-2 mr-3 shrink-0"></span>
                    <span className="text-slate-700 text-sm font-medium group-hover:text-navy-900 transition-colors">
                      {event}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Cultural List */}
          <div className="lg:col-span-6">
            <h3 className="text-xl font-bold text-navy-900 mb-6 flex items-center">
              <span className="w-8 h-px bg-gold-500 mr-3"></span>
              Cultural & Public Festivals
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {culturalEvents.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-5 flex items-center group hover:bg-navy-900 hover:text-white transition-all duration-300"
                >
                  <div className="p-2 bg-gold-500/10 rounded-lg mr-4 group-hover:bg-gold-500/20">
                    <Star className="w-5 h-5 text-gold-500" />
                  </div>
                  <span className="font-semibold">{event}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Merged Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`rounded-2xl overflow-hidden shadow-lg h-64 relative group ${i === 0 || i === 3 ? 'md:mt-8' : ''}`}
            >
              <img 
                src={src} 
                alt={`Domestic Event ${i + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white text-sm font-medium">Event Showcase</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
