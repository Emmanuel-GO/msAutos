'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Trash2 } from 'lucide-react'
import Link from 'next/link'

interface ComparisonCar {
  id: string
  name: string
  price: number
  year: number
  mileage: number
  transmission: string
  fuel_type: string
}

export default function ComparePage() {
  const [compareCars, setCompareCars] = useState<ComparisonCar[]>([])
  const [carId, setCarId] = useState('')

  const addCar = () => {
    if (!carId.trim()) return
    
    const newCar: ComparisonCar = {
      id: carId,
      name: `Car ${carId}`,
      price: 5000000,
      year: 2023,
      mileage: 5000,
      transmission: 'Automatic',
      fuel_type: 'Petrol',
    }
    
    if (!compareCars.find(c => c.id === carId)) {
      setCompareCars([...compareCars, newCar])
      setCarId('')
    }
  }

  const removeCar = (id: string) => {
    setCompareCars(compareCars.filter(car => car.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Link href="/inventory" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Inventory
        </Link>

        <h1 className="text-4xl font-bold mb-8">Compare Cars</h1>

        <div className="mb-8 flex gap-4">
          <Input
            placeholder="Enter car ID to compare..."
            value={carId}
            onChange={(e) => setCarId(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCar()}
          />
          <Button onClick={addCar} className="whitespace-nowrap">
            Add to Compare
          </Button>
        </div>

        {compareCars.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">Select cars to compare from the inventory</p>
            <Link href="/inventory">
              <Button variant="outline">Browse Inventory</Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Feature</th>
                  {compareCars.map(car => (
                    <th key={car.id} className="text-left p-4">
                      <div className="font-semibold">{car.name}</div>
                      <button
                        onClick={() => removeCar(car.id)}
                        className="text-destructive hover:bg-destructive/10 p-1 rounded mt-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-muted/50">
                  <td className="p-4 font-semibold">Price</td>
                  {compareCars.map(car => (
                    <td key={car.id} className="p-4">
                      ₦{(car.price).toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="p-4 font-semibold">Year</td>
                  {compareCars.map(car => (
                    <td key={car.id} className="p-4">{car.year}</td>
                  ))}
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="p-4 font-semibold">Mileage</td>
                  {compareCars.map(car => (
                    <td key={car.id} className="p-4">{car.mileage.toLocaleString()} km</td>
                  ))}
                </tr>
                <tr className="border-b hover:bg-muted/50">
                  <td className="p-4 font-semibold">Transmission</td>
                  {compareCars.map(car => (
                    <td key={car.id} className="p-4">{car.transmission}</td>
                  ))}
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="p-4 font-semibold">Fuel Type</td>
                  {compareCars.map(car => (
                    <td key={car.id} className="p-4">{car.fuel_type}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
