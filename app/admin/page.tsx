'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Plus, Edit2, Trash2, Eye } from 'lucide-react'
import Link from 'next/link'

interface Car {
  id: string
  title: string
  price: number
  year: number
  mileage: number
}

export default function AdminPage() {
  const [cars, setCars] = useState<Car[]>([])
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    // Load cars from localStorage for demo
    const saved = localStorage.getItem('admin_cars')
    if (saved) {
      setCars(JSON.parse(saved))
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="cars">Manage Cars</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
            <TabsTrigger value="subscribers">Subscribers</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Total Cars</p>
                <p className="text-3xl font-bold">{cars.length}</p>
              </Card>
              <Card className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Pending Inquiries</p>
                <p className="text-3xl font-bold">0</p>
              </Card>
              <Card className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Newsletter Subscribers</p>
                <p className="text-3xl font-bold">0</p>
              </Card>
              <Card className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Trade-In Requests</p>
                <p className="text-3xl font-bold">0</p>
              </Card>
            </div>

            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
              <p className="text-muted-foreground">No recent activity yet</p>
            </Card>
          </TabsContent>

          <TabsContent value="cars">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Manage Inventory</h2>
              <Link href="/admin/cars/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Car
                </Button>
              </Link>
            </div>

            {cars.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground mb-4">No cars in inventory</p>
                <Link href="/admin/cars/new">
                  <Button variant="outline">Add First Car</Button>
                </Link>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4">Title</th>
                      <th className="text-left p-4">Year</th>
                      <th className="text-left p-4">Mileage</th>
                      <th className="text-left p-4">Price</th>
                      <th className="text-left p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cars.map(car => (
                      <tr key={car.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">{car.title}</td>
                        <td className="p-4">{car.year}</td>
                        <td className="p-4">{car.mileage.toLocaleString()} km</td>
                        <td className="p-4">₦{car.price.toLocaleString()}</td>
                        <td className="p-4 flex gap-2">
                          <Link href={`/cars/${car.id}`}>
                            <button className="p-2 hover:bg-muted rounded">
                              <Eye className="w-4 h-4" />
                            </button>
                          </Link>
                          <Link href={`/admin/cars/${car.id}/edit`}>
                            <button className="p-2 hover:bg-muted rounded">
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </Link>
                          <button className="p-2 hover:bg-destructive/10 rounded text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="inquiries">
            <Card className="p-12 text-center">
              <p className="text-muted-foreground mb-4">No inquiries yet</p>
            </Card>
          </TabsContent>

          <TabsContent value="subscribers">
            <Card className="p-12 text-center">
              <p className="text-muted-foreground mb-4">No subscribers yet</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
