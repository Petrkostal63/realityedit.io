'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Eye, Sparkles, Palette, Building, TreePine } from 'lucide-react'

interface StyleSelectorProps {
  onStyleSelect: (style: string) => void
  selectedStyle: string
}

const styles = [
  {
    id: 'lighting',
    name: 'Lighting Enhancement',
    description: 'Brighten dark areas and balance exposure',
    icon: Lightbulb,
    preview: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
  },
  {
    id: 'perspective',
    name: 'Perspective Correction',
    description: 'Fix angles and straighten lines',
    icon: Eye,
    preview: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
  },
  {
    id: 'staging',
    name: 'Virtual Staging',
    description: 'Add furniture and decorations',
    icon: Palette,
    preview: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
  },
  {
    id: 'exterior',
    name: 'Exterior Enhancement',
    description: 'Improve sky, lawn, and landscaping',
    icon: TreePine,
    preview: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400',
  },
  {
    id: 'luxury',
    name: 'Luxury Filter',
    description: 'Premium look with warm tones',
    icon: Sparkles,
    preview: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400',
  },
  {
    id: 'commercial',
    name: 'Commercial Space',
    description: 'Professional business property look',
    icon: Building,
    preview: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
  },
]

export default function StyleSelector({ onStyleSelect, selectedStyle }: StyleSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {styles.map((style, index) => (
          <motion.button
            key={style.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            onClick={() => onStyleSelect(style.id)}
            className={`relative p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              selectedStyle === style.id
                ? 'border-primary-400 bg-primary-50/10'
                : 'border-gray-200/20 hover:border-primary-300 bg-white/5'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${
                selectedStyle === style.id ? 'bg-primary-400' : 'bg-gray-100/10'
              }`}>
                <style.icon className={`w-5 h-5 ${
                  selectedStyle === style.id ? 'text-white' : 'text-gray-300'
                }`} />
              </div>
              
              <div className="flex-1">
                <h4 className={`font-semibold mb-1 ${
                  selectedStyle === style.id ? 'text-primary-300' : 'text-white'
                }`}>
                  {style.name}
                </h4>
                <p className="text-sm text-gray-300">
                  {style.description}
                </p>
              </div>
            </div>

            {selectedStyle === style.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-6 h-6 bg-primary-400 rounded-full flex items-center justify-center"
              >
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {selectedStyle && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 bg-primary-50/10 border border-primary-200/20 rounded-lg"
        >
          <div className="flex items-center gap-2 text-primary-300">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">
              Selected: {styles.find(s => s.id === selectedStyle)?.name}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  )
}
