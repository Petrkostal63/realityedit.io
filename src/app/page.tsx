'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Sparkles, Download, Eye, CreditCard } from 'lucide-react'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import PhotoUpload from '@/components/PhotoUpload'
import StyleSelector from '@/components/StyleSelector'
import PaymentModal from '@/components/PaymentModal'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [selectedStyle, setSelectedStyle] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showPayment, setShowPayment] = useState(false)

  const handleImageUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl)
    setProcessedImage(null)
  }

  const handleStyleSelect = (style: string) => {
    setSelectedStyle(style)
  }

  const processImage = async () => {
    if (!uploadedImage || !selectedStyle) return
    
    setIsProcessing(true)
    // Simulace zpracování - zde bude GPT Vision API
    setTimeout(() => {
      setProcessedImage('/api/placeholder/processed-image.jpg')
      setIsProcessing(false)
    }, 3000)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl font-bold text-white mb-6">
              Transform Your
              <span className="gradient-text"> Property Photos</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              AI-powered photo editing for real estate professionals. 
              Enhance lighting, fix perspectives, and create stunning property images in seconds.
            </p>
            
            {/* Demo Before/After */}
            <div className="max-w-4xl mx-auto mb-12">
              <BeforeAfterSlider
                beforeImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
                afterImage="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-16 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-white mb-4">
                Start Your Photo Enhancement
              </h2>
              <p className="text-gray-300">
                Upload your property photo and choose your editing style
              </p>
            </motion.div>

            {/* Step 1: Upload */}
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="glass-effect rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                      1
                    </div>
                    <h3 className="text-xl font-semibold text-white">Upload Photo</h3>
                  </div>
                  <PhotoUpload onImageUpload={handleImageUpload} />
                </div>
              </motion.div>

              {/* Step 2: Style Selection */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="glass-effect rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                      2
                    </div>
                    <h3 className="text-xl font-semibold text-white">Choose Style</h3>
                  </div>
                  <StyleSelector onStyleSelect={handleStyleSelect} selectedStyle={selectedStyle} />
                </div>
              </motion.div>
            </div>

            {/* Process Button */}
            {uploadedImage && selectedStyle && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                <button
                  onClick={processImage}
                  disabled={isProcessing}
                  className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Enhance Photo
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {/* Results */}
            {processedImage && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">Your Enhanced Photo</h3>
                  <div className="flex gap-3">
                    <button className="btn-secondary inline-flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>
                    <button 
                      onClick={() => setShowPayment(true)}
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
                
                <BeforeAfterSlider
                  beforeImage={uploadedImage}
                  afterImage={processedImage}
                  className="rounded-xl"
                />
                
                <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <p className="text-yellow-300 text-center">
                    💎 This preview includes a watermark. Purchase to download the full resolution image without watermark.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Professional Results in Seconds
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Our AI understands real estate photography and applies the perfect enhancements for each property type.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "AI-Powered Enhancement",
                description: "Advanced algorithms analyze and improve every aspect of your property photos"
              },
              {
                icon: Eye,
                title: "Before/After Preview",
                description: "See the transformation with our interactive slider before making a purchase"
              },
              {
                icon: CreditCard,
                title: "Flexible Payments",
                description: "Pay per photo or choose subscription plans. Apple Pay, PayPal, and GoPay supported"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="glass-effect rounded-2xl p-6 text-center"
              >
                <feature.icon className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {showPayment && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          imageUrl={processedImage}
        />
      )}
    </main>
  )
}
