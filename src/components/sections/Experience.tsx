'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, Users, MapPin, ChevronDown, ChevronRight } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import type { Experience as ExperienceType, ExperienceHighlight } from '@/types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

function ExperienceCard({ job, index }: { job: ExperienceType; index: number }) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [isCardExpanded, setIsCardExpanded] = useState(index === 0); // First job expanded by default

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <motion.div
      variants={itemVariants}
      className="relative mb-8"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 w-4 h-4 bg-blue-600 rounded-full transform -translate-x-1/2 border-4 border-white dark:border-gray-900 z-10 top-6" />

      {/* Content card */}
      <div className="ml-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden">
          {/* Card Header - Always visible */}
          <button
            onClick={() => setIsCardExpanded(!isCardExpanded)}
            className="w-full p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {job.role}
                  </h3>
                  {job.level && (
                    <Badge variant="primary" className="text-xs">
                      {job.level}
                    </Badge>
                  )}
                </div>

                {/* Company info */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Briefcase size={14} />
                    {job.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {job.period}
                  </span>
                  {job.teamSize && (
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {job.teamSize}
                    </span>
                  )}
                </div>

                {/* Context */}
                {job.context && (
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mt-2">
                    {job.context}
                  </p>
                )}
              </div>

              {/* Expand/Collapse icon */}
              <motion.div
                animate={{ rotate: isCardExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-gray-400 ml-4"
              >
                <ChevronDown size={24} />
              </motion.div>
            </div>
          </button>

          {/* Expandable Content */}
          <AnimatePresence>
            {isCardExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-700">
                  {/* Highlight Categories */}
                  <div className="mt-4 space-y-3">
                    {job.highlights.map((highlight) => (
                      <HighlightSection
                        key={highlight.category}
                        highlight={highlight}
                        isExpanded={expandedCategories.includes(highlight.category)}
                        onToggle={() => toggleCategory(highlight.category)}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function HighlightSection({
  highlight,
  isExpanded,
  onToggle,
}: {
  highlight: ExperienceHighlight;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const previewItems = highlight.items.slice(0, 2);
  const hasMore = highlight.items.length > 2;

  return (
    <div className="rounded-lg bg-gray-50 dark:bg-gray-900/50 overflow-hidden">
      {/* Category Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
      >
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <motion.span
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight size={16} className="text-blue-500" />
          </motion.span>
          {highlight.category}
          <span className="text-xs font-normal text-gray-500 dark:text-gray-500">
            ({highlight.items.length} items)
          </span>
        </h4>
      </button>

      {/* Items */}
      <AnimatePresence>
        {(isExpanded || !hasMore) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <ul className="px-4 pb-4 space-y-2">
              {(isExpanded ? highlight.items : previewItems).map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                >
                  <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview when collapsed */}
      {!isExpanded && hasMore && (
        <div className="px-4 pb-4">
          <ul className="space-y-2">
            {previewItems.map((item, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
              >
                <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={onToggle}
            className="mt-2 text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            Show {highlight.items.length - 2} more items
            <ChevronDown size={12} />
          </button>
        </div>
      )}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey building enterprise-scale applications"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-blue-400 to-gray-200 dark:to-gray-700" />

          {portfolioData.experience.map((job, index) => (
            <ExperienceCard key={job.id} job={job} index={index} />
          ))}
        </motion.div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            View Full Resume →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
