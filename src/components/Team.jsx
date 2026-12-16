import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiCode, FiShare2 } from 'react-icons/fi'

const team = [
  {
    name: 'Salvi Rajawat',
    role: 'Founder & CEO',
    focus: 'Business & Overall Management',
    desc: 'Leads the vision, strategy, and overall management of United Engineering Works — from client relationships to business growth.',
    icon: FiBriefcase,
    color: '#00d4ff',
    tags: ['Business Strategy', 'Management', 'Client Relations'],
  },
  {
    name: 'Shewtang Singh',
    role: 'Co-Founder & CTO',
    focus: 'Coding, Websites & Apps',
    desc: 'Heads all technical development — building websites, web apps, and software solutions that power our clients\' businesses.',
    icon: FiCode,
    color: '#7c3aed',
    tags: ['Web Development', 'Apps', 'Software', 'Architecture'],
  },
  {
    name: 'Abhinav',
    role: 'Social Media Marketing',
    focus: 'Social Media & Brand Growth',
    desc: 'Handles social media strategy, content creation, and brand promotion — helping clients grow their online presence and reach.',
    icon: FiShare2,
    color: '#ec4899',
    tags: ['Social Media', 'Content Strategy', 'Brand Promotion'],
  },
]

const TeamCard = ({ member, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const Icon = member.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -10 }}
      className="glass rounded-3xl p-8 group relative overflow-hidden flex flex-col text-center"
    >
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-3xl"
        style={{ background: member.color }}
      />

      <div className="relative z-10 flex flex-col flex-1 items-center">
        {/* Avatar / Icon */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mb-6 relative"
          style={{ background: `${member.color}20`, border: `1px solid ${member.color}40` }}
        >
          <Icon className="text-4xl" style={{ color: member.color }} />
          <div
            className="absolute inset-0 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity"
            style={{ background: member.color }}
          />
        </div>

        <span
          className="text-xs font-display tracking-widest mb-2 block"
          style={{ color: member.color }}
        >
          {member.role.toUpperCase()}
        </span>
        <h3 className="text-2xl font-display font-bold text-white mb-1">{member.name}</h3>
        <p className="text-white/40 text-sm mb-4">{member.focus}</p>
        <p className="text-white/50 leading-relaxed mb-6 flex-1">{member.desc}</p>

        <div className="flex flex-wrap gap-2 justify-center">
          {member.tags.map((tag, i) => (
            <span key={i} className="px-3 py-1 rounded-full text-xs glass text-white/60">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const Team = () => {
  return (
    <section id="team" className="relative py-24 px-6">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-display text-sm tracking-[0.3em] mb-4 block">
            OUR TEAM
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-black mb-4">
            Meet the <span className="text-gradient">Minds</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            A small, focused team of builders and strategists driving United Engineering Works —
            combining business vision, technical expertise, and operational strength.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team