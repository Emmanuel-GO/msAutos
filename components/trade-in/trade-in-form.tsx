'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'

export default function TradeInForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    carBrand: '',
    carModel: '',
    carYear: '',
    carCondition: '',
    additionalInfo: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.customerName || !formData.customerEmail || !formData.carBrand) {
      toast.error('Please fill in all required fields')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/trade-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success('Trade-in request submitted! We&apos;ll contact you soon.')
        setFormData({
          customerName: '',
          customerEmail: '',
          customerPhone: '',
          carBrand: '',
          carModel: '',
          carYear: '',
          carCondition: '',
          additionalInfo: '',
        })
      } else {
        toast.error('Failed to submit. Please try again.')
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
        <Input
          type="text"
          placeholder="Your name"
          value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          disabled={loading}
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
        <Input
          type="email"
          placeholder="your@email.com"
          value={formData.customerEmail}
          onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
          disabled={loading}
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
        <Input
          type="tel"
          placeholder="+234..."
          value={formData.customerPhone}
          onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
          disabled={loading}
        />
      </div>

      {/* Car Brand */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Car Brand *</label>
        <Input
          type="text"
          placeholder="e.g., Toyota, BMW"
          value={formData.carBrand}
          onChange={(e) => setFormData({ ...formData, carBrand: e.target.value })}
          disabled={loading}
        />
      </div>

      {/* Car Model */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Car Model</label>
        <Input
          type="text"
          placeholder="e.g., Camry, X5"
          value={formData.carModel}
          onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
          disabled={loading}
        />
      </div>

      {/* Car Year */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Car Year</label>
        <Input
          type="number"
          placeholder="e.g., 2020"
          value={formData.carYear}
          onChange={(e) => setFormData({ ...formData, carYear: e.target.value })}
          disabled={loading}
        />
      </div>

      {/* Car Condition */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Condition</label>
        <Select
          value={formData.carCondition}
          onValueChange={(value) => setFormData({ ...formData, carCondition: value })}
        >
          <SelectTrigger disabled={loading}>
            <SelectValue placeholder="Select condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="excellent">Excellent</SelectItem>
            <SelectItem value="good">Good</SelectItem>
            <SelectItem value="fair">Fair</SelectItem>
            <SelectItem value="poor">Poor</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Additional Info */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Additional Information
        </label>
        <textarea
          placeholder="Any other details about your vehicle..."
          value={formData.additionalInfo}
          onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
          disabled={loading}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          rows={4}
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Get Trade-In Quote'}
      </Button>

      <p className="text-xs text-muted-foreground">
        We&apos;ll review your information and contact you within 24 hours with a quote.
      </p>
    </form>
  )
}
