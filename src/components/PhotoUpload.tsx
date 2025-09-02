'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Upload, Image as ImageIcon, X } from 'lucide-react'

interface PhotoUploadProps {
  onImageUpload: (imageUrl: string) => void
}

export default function PhotoUpload({ onImageUpload }: PhotoUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        setUploadedImage(imageUrl)
        onImageUpload(imageUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
  }

  if (uploadedImage) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <img
          src={uploadedImage}
          alt="Uploaded property"
          className="w-full h-64 object-cover rounded-lg"
        />
        <button
          onClick={removeImage}
          className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
          <p className="text-white text-sm">✅ Photo uploaded successfully</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer ${
          dragActive 
            ? 'border-primary-400 bg-primary-50/10' 
            : 'border-gray-300 hover:border-primary-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input
          id="file-upload"
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
        />
        
        <motion.div
          animate={{ y: dragActive ? -5 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
            {dragActive ? (
              <Upload className="w-8 h-8 text-primary-600" />
            ) : (
              <ImageIcon className="w-8 h-8 text-primary-600" />
            )}
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-2">
            {dragActive ? 'Drop your photo here' : 'Upload Property Photo'}
          </h3>
          
          <p className="text-gray-300 mb-4">
            Drag and drop your image, or click to browse
          </p>
          
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Supports:</span>
            <span className="bg-gray-100/10 px-2 py-1 rounded">JPG</span>
            <span className="bg-gray-100/10 px-2 py-1 rounded">PNG</span>
            <span className="bg-gray-100/10 px-2 py-1 rounded">WebP</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
