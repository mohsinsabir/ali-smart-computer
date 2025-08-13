"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Cpu,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
  Star,
  Eye,
  Edit,
  Trash2,
  Plus,
  BarChart3,
  DollarSign,
} from "lucide-react"
import Link from "next/link"

export default function SellerDashboard() {
  const [seller] = useState({
    name: "Ali Tech Store",
    email: "ali@techstore.com",
    phone: "+92 300 1234567",
    location: "Karachi, Pakistan",
    joinDate: "January 2023",
    rating: 4.8,
    totalReviews: 1247,
    totalProducts: 156,
    totalOrders: 2341,
    totalRevenue: 2450000,
  })

  const [products] = useState([
    {
      id: 1,
      name: "Intel Core i7-13700K Processor",
      category: "Processors",
      price: 45000,
      stock: 25,
      sold: 150,
      rating: 4.8,
      reviews: 324,
      status: "Active",
      image: "/intel-processor.png",
    },
    {
      id: 2,
      name: "AMD Ryzen 7 7700X",
      category: "Processors",
      price: 42000,
      stock: 0,
      sold: 123,
      rating: 4.7,
      reviews: 267,
      status: "Out of Stock",
      image: "/placeholder-emjo3.png",
    },
    {
      id: 3,
      name: "NVIDIA RTX 4070 Graphics Card",
      category: "Graphics Cards",
      price: 85000,
      stock: 12,
      sold: 89,
      rating: 4.9,
      reviews: 156,
      status: "Active",
      image: "/placeholder-emjo3.png",
    },
  ])

  const [recentOrders] = useState([
    {
      id: "AC123456789",
      customer: "John Doe",
      product: "Intel Core i7-13700K",
      amount: 45000,
      status: "Processing",
      date: "2024-01-15",
    },
    {
      id: "AC987654321",
      customer: "Sarah Khan",
      product: "AMD Ryzen 7 7700X",
      amount: 42000,
      status: "Shipped",
      date: "2024-01-14",
    },
    {
      id: "AC456789123",
      customer: "Ahmed Ali",
      product: "NVIDIA RTX 4070",
      amount: 85000,
      status: "Delivered",
      date: "2024-01-13",
    },
  ])

  const [reviews] = useState([
    {
      id: 1,
      customer: "John Doe",
      product: "Intel Core i7-13700K",
      rating: 5,
      comment: "Excellent processor, very fast delivery!",
      date: "2024-01-15",
      reply: "",
    },
    {
      id: 2,
      customer: "Sarah Khan",
      product: "AMD Ryzen 7 7700X",
      rating: 4,
      comment: "Good performance but packaging could be better.",
      date: "2024-01-14",
      reply: "Thank you for the feedback. We'll improve our packaging.",
    },
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-[#1C1C84] p-2 rounded">
                <Cpu className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl text-[#1C1C84]">Ali Computers</span>
            </Link>

            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-700">Seller Dashboard</Badge>
              <Link href="/seller/profile">
                <Button variant="outline">View Store</Button>
              </Link>
              <Link href="/">
                <Button variant="outline">Back to Site</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Dashboard</h1>
          <p className="text-gray-600">Welcome back, {seller.name}</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-600">Rs. {seller.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-[#1C1C84]">{seller.totalOrders.toLocaleString()}</p>
                </div>
                <ShoppingCart className="h-8 w-8 text-[#1C1C84]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Products</p>
                  <p className="text-2xl font-bold text-blue-600">{seller.totalProducts}</p>
                </div>
                <Package className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Store Rating</p>
                  <div className="flex items-center space-x-1">
                    <p className="text-2xl font-bold text-yellow-600">{seller.rating}</p>
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  </div>
                </div>
                <Users className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Product Management</CardTitle>
                  <Button className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{product.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <span>Rs. {product.price.toLocaleString()}</span>
                          <span>Stock: {product.stock}</span>
                          <span>Sold: {product.sold}</span>
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span>
                              {product.rating} ({product.reviews})
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          className={
                            product.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }
                        >
                          {product.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">Order #{order.id}</h3>
                        <div className="text-sm text-gray-600 mt-1">
                          <p>
                            {order.customer} • {order.product}
                          </p>
                          <p>{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">Rs. {order.amount.toLocaleString()}</p>
                        <Badge
                          className={
                            order.status === "Processing"
                              ? "bg-yellow-100 text-yellow-700"
                              : order.status === "Shipped"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-green-100 text-green-700"
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-medium">{review.customer}</h3>
                          <p className="text-sm text-gray-600">{review.product}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-gray-600">{new Date(review.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3">{review.comment}</p>
                      {review.reply ? (
                        <div className="bg-gray-50 p-3 rounded">
                          <p className="text-sm font-medium text-[#1C1C84] mb-1">Your Reply:</p>
                          <p className="text-sm text-gray-700">{review.reply}</p>
                        </div>
                      ) : (
                        <div className="flex space-x-2">
                          <Input placeholder="Write a reply..." className="flex-1" />
                          <Button size="sm" className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">
                            Reply
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Sales Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>This Month</span>
                      <span className="font-bold text-green-600">Rs. 245,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Last Month</span>
                      <span className="font-bold">Rs. 198,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Growth</span>
                      <span className="font-bold text-green-600">+23.7%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Top Products
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Intel Core i7-13700K</span>
                      <span className="text-sm font-medium">150 sold</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">AMD Ryzen 7 7700X</span>
                      <span className="text-sm font-medium">123 sold</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">NVIDIA RTX 4070</span>
                      <span className="text-sm font-medium">89 sold</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Store Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="storeName">Store Name</Label>
                    <Input id="storeName" defaultValue={seller.name} />
                  </div>
                  <div>
                    <Label htmlFor="storeEmail">Email</Label>
                    <Input id="storeEmail" type="email" defaultValue={seller.email} />
                  </div>
                  <div>
                    <Label htmlFor="storePhone">Phone</Label>
                    <Input id="storePhone" defaultValue={seller.phone} />
                  </div>
                  <div>
                    <Label htmlFor="storeLocation">Location</Label>
                    <Input id="storeLocation" defaultValue={seller.location} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="storeDescription">Store Description</Label>
                  <Textarea
                    id="storeDescription"
                    placeholder="Tell customers about your store..."
                    className="min-h-[100px]"
                  />
                </div>
                <Button className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
