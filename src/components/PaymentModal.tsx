'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CreditCard, Smartphone, Building2 } from 'lucide-react'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  imageUrl: string | null
}

export default function PaymentModal({ isOpen, onClose, imageUrl }: PaymentModalProps) {
  const [selectedPayment, setSelectedPayment] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)

  const paymentMethods = [
    {
      id: 'apple-pay',
      name: 'Apple Pay',
      icon: Smartphone,
      description: 'Quick and secure payment',
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: CreditCard,
      description: 'Pay with your PayPal account',
    },
    {
      id: 'gopay',
      name: 'GoPay',
      icon: Building2,
      description: 'Czech payment gateway',
    },
  ]

  const handlePayment = async () => {
    if (!selectedPayment) return
    
    setIsProcessing(true)
    
    // Simulace platby
    setTimeout(() => {
      setIsProcessing(false)
      // Zde by se stáhl obrázek bez vodoznaku
      const link = document.createElement('a')
      link.href = imageUrl || ''
      link.download = 'enhanced-property-photo.jpg'
      link.click()
      onClose()
    }, 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-slate-800 rounded-2xl p-6 max-w-md w-full border border-gray-200/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Purchase Photo</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview */}
            {imageUrl && (
              <div className="mb-6">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
            )}

            {/* Price */}
            <div className="mb-6 p-4 bg-primary-50/10 border border-primary-200/20 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-white">Enhanced Photo (High Resolution)</span>
                <span className="text-2xl font-bold text-primary-300">$9.99</span>
              </div>
              <p className="text-sm text-gray-300 mt-1">
                Watermark-free, full resolution download
              </p>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Payment Method</h3>
              <div className="space-y-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                      selectedPayment === method.id
                        ? 'border-primary-400 bg-primary-50/10'
                        : 'border-gray-200/20 hover:border-primary-300 bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        selectedPayment === method.id ? 'bg-primary-400' : 'bg-gray-100/10'
                      }`}>
                        <method.icon className={`w-5 h-5 ${
                          selectedPayment === method.id ? 'text-white' : 'text-gray-300'
                        }`} />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className={`font-semibold ${
                          selectedPayment === method.id ? 'text-primary-300' : 'text-white'
                        }`}>
                          {method.name}
                        </h4>
                        <p className="text-sm text-gray-300">
                          {method.description}
                        </p>
                      </div>

                      {selectedPayment === method.id && (
                        <div className="w-5 h-5 bg-primary-400 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 px-4 bg-gray-100/10 text-white rounded-lg hover:bg-gray-100/20 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                disabled={!selectedPayment || isProcessing}
                className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Processing...
                  </div>
                ) : (
                  'Pay $9.99'
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
