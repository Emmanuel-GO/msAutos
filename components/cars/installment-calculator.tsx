'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { useState } from 'react'
import { formatPrice } from '@/lib/utils/formatting'

interface InstallmentCalculatorProps {
  price: number
}

export default function InstallmentCalculator({ price }: InstallmentCalculatorProps) {
  const [downPayment, setDownPayment] = useState(price * 0.3) // 30% down
  const [months, setMonths] = useState(36) // 36 months
  const interestRate = 0.08 // 8% annual interest

  const loanAmount = price - downPayment
  const monthlyRate = interestRate / 12
  const monthlyPayment =
    loanAmount > 0
      ? (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : 0

  const totalPayment = monthlyPayment * months + downPayment
  const totalInterest = totalPayment - price



  const downPaymentPercent = ((downPayment / price) * 100).toFixed(0)

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">Installment Calculator</CardTitle>
        <CardDescription>Plan your car financing</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Down Payment */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-foreground">Down Payment</label>
            <span className="text-sm font-semibold text-primary">
              {formatPrice(downPayment)} ({downPaymentPercent}%)
            </span>
          </div>
          <Slider
            value={[downPayment]}
            onValueChange={(value) => setDownPayment(value[0])}
            min={0}
            max={price}
            step={100000}
            className="w-full"
          />
          <div className="flex gap-2 mt-2 text-xs text-muted-foreground">
            <button
              onClick={() => setDownPayment(price * 0.1)}
              className="px-2 py-1 bg-muted rounded hover:bg-muted/70"
            >
              10%
            </button>
            <button
              onClick={() => setDownPayment(price * 0.3)}
              className="px-2 py-1 bg-muted rounded hover:bg-muted/70"
            >
              30%
            </button>
            <button
              onClick={() => setDownPayment(price * 0.5)}
              className="px-2 py-1 bg-muted rounded hover:bg-muted/70"
            >
              50%
            </button>
          </div>
        </div>

        {/* Loan Term */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-foreground">Loan Term</label>
            <span className="text-sm font-semibold text-primary">{months} months</span>
          </div>
          <Slider
            value={[months]}
            onValueChange={(value) => setMonths(value[0])}
            min={12}
            max={60}
            step={6}
            className="w-full"
          />
          <div className="flex gap-2 mt-2 text-xs text-muted-foreground">
            <button
              onClick={() => setMonths(24)}
              className="px-2 py-1 bg-muted rounded hover:bg-muted/70"
            >
              24 months
            </button>
            <button
              onClick={() => setMonths(36)}
              className="px-2 py-1 bg-muted rounded hover:bg-muted/70"
            >
              36 months
            </button>
            <button
              onClick={() => setMonths(48)}
              className="px-2 py-1 bg-muted rounded hover:bg-muted/70"
            >
              48 months
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Car Price</span>
            <span className="font-medium text-foreground">{formatPrice(price)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Loan Amount</span>
            <span className="font-medium text-foreground">{formatPrice(loanAmount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Interest (8% p.a.)</span>
            <span className="font-medium text-foreground">{formatPrice(totalInterest)}</span>
          </div>
          <div className="bg-primary/10 p-3 rounded-lg mt-4">
            <p className="text-xs text-muted-foreground mb-1">Monthly Payment</p>
            <p className="text-2xl font-bold text-primary">{formatPrice(monthlyPayment)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Total to pay: {formatPrice(totalPayment)}
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground italic">
          Interest rates may vary based on credit assessment and loan terms.
        </p>
      </CardContent>
    </Card>
  )
}
