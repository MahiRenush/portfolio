'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';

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
    transition: { duration: 0.4 },
  },
};

// Reordered categories
const categoryOrder = [
  'Languages & Frameworks',
  'APIs & Data',
  'AI Tools',
  'State Management & DB',
  'Architecture & Tools',
  'Design Systems',
  'Performance',
  'Testing',
  'Accessibility',
  'Styling',
  'Cloud & DevOps',
  'Monitoring',
  'Security',
];

// Color mapping for skill categories
const categoryColors: Record<string, string> = {
  'Languages & Frameworks': 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
  'Architecture & Tools': 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
  'Styling': 'bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-300',
  'Design Systems': 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300',
  'Performance': 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
  'State Management & DB': 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300',
  'Accessibility': 'bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300',
  'Testing': 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300',
  'APIs & Data': 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300',
  'Cloud & DevOps': 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300',
  'Monitoring': 'bg-lime-100 dark:bg-lime-900/30 text-lime-800 dark:text-lime-300',
  'Security': 'bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-300',
  'AI Tools': 'bg-violet-100 dark:bg-violet-900/30 text-violet-800 dark:text-violet-300',
};

const INITIAL_VISIBLE_COUNT = 5;

function SkillCategory({ skillGroup }: { skillGroup: { category: string; items: string[] } }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasMore = skillGroup.items.length > INITIAL_VISIBLE_COUNT;
  const visibleSkills = isExpanded ? skillGroup.items : skillGroup.items.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = skillGroup.items.length - INITIAL_VISIBLE_COUNT;

  return (
    <motion.div
      variants={itemVariants}
      className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {skillGroup.category}
      </h3>
      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {visibleSkills.map((skill) => (
            <motion.span
              key={skill}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-transform hover:scale-105 ${
                categoryColors[skillGroup.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
              }`}
            >
              {skill}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Ellipsis / Expand button */}
        {hasMore && !isExpanded && (
          <motion.button
            layout
            onClick={() => setIsExpanded(true)}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-pointer"
          >
            +{hiddenCount} more
            <ChevronDown size={14} />
          </motion.button>
        )}

        {/* Collapse button */}
        {hasMore && isExpanded && (
          <motion.button
            layout
            onClick={() => setIsExpanded(false)}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-pointer"
          >
            Show less
            <ChevronDown size={14} className="rotate-180" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

export function Skills() {
  // Sort skills by the defined order
  const sortedSkills = [...portfolioData.skills].sort((a, b) => {
    const indexA = categoryOrder.indexOf(a.category);
    const indexB = categoryOrder.indexOf(b.category);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return (
    <section id="skills" className="py-20 md:py-32 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies and tools I've worked with across 9+ years of building enterprise applications"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sortedSkills.map((skillGroup) => (
            <SkillCategory key={skillGroup.category} skillGroup={skillGroup} />
          ))}
        </motion.div>

        {/* Featured Skills Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Core Focus Areas
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['React', 'TypeScript', 'Next.js', 'Design Systems', 'Micro-Frontends', 'Performance', 'Accessibility', 'AI Integration'].map((skill) => (
              <Badge
                key={skill}
                variant="primary"
                className="text-base px-4 py-2"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
