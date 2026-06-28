'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: portfolioData.personal.email,
    href: `mailto:${portfolioData.personal.email}`,
    description: 'Best for detailed discussions',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/crazy-dev',
    href: 'https://linkedin.com/in/crazy-dev',
    description: 'Connect professionally',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/MahiRenush',
    href: 'https://github.com/MahiRenush',
    description: 'Check out my code',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: portfolioData.personal.phone,
    href: `tel:${portfolioData.personal.phone.replace(/-/g, '')}`,
    description: 'For urgent matters',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Let's Work Together"
          subtitle="I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, I'd love to hear from you."
        />

        {/* Availability Status */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            {portfolioData.personal.availability}
          </div>
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {contactMethods.map((method) => (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Card variant="bordered" className="h-full hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                <div className="flex flex-col items-center text-center">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                    <method.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {method.label}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-2 group-hover:underline">
                    {method.value}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {method.description}
                  </p>
                </div>
              </Card>
            </motion.a>
          ))}
        </motion.div>

        {/* Location & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 mb-6">
            <MapPin className="w-4 h-4" />
            <span>{portfolioData.personal.location}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => window.location.href = `mailto:${portfolioData.personal.email}`}
              className="group"
            >
              <Mail className="w-5 h-5 mr-2" />
              Send me an email
              <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.open('/resume.pdf', '_blank')}
            >
              Download Resume
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
