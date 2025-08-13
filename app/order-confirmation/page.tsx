"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  CheckCircle,
  Cpu,
  User,
  ShoppingCart,
  Heart,
  Package,
  Truck,
  MapPin,
  Calendar,
  Download,
  Share2,
} from "lucide-react"
import Link from "next/link"

export default function OrderConfirmationPage() {
  const orderNumber = "AC" + Math.random().toString(36).substr(2, 9).toUpperCase()
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const orderItems = [
    {
      id: 1,
      name: "Intel Core i7-13700K Processor",
      price: 45000,
      quantity: 1,
      image: "/intel-processor.png",
    },
    {
      id: 2,
      name: 'Dell 24" Full HD Gaming Monitor',
      price: 28000,
      quantity: 1,
      image: "/gaming-monitor-setup.png",
    },
    {
      id: 3,
      name: "Logitech G Pro X Gaming Headset",
      price: 15000,
      quantity: 2,
      image: "/gaming-headset.png",
    },
  ]

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = 200
  const total = subtotal + shippingCost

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

            <div className="flex items-center space-x-6">
              <Link href="/account" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84]">
                <User className="h-5 w-5" />
                <span className="text-xs">Account</span>
              </Link>
              <Link href="/wishlist" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84]">
                <Heart className="h-5 w-5" />
                <span className="text-xs">Wishlist</span>
              </Link>
              <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84]">
                <ShoppingCart className="h-5 w-5" />
                <span className="text-xs">Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600 mb-4">Thank you for your purchase. Your order has been successfully placed.</p>
          <div className="flex items-center justify-center space-x-4">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              Order #{orderNumber}
            </Badge>
            <Badge className="bg-green-100 text-green-700 text-sm px-3 py-1">Processing</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  Order Items
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex space-x-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-gray-600">Quantity: {item.quantity}</span>
                        <span className="font-medium">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Delivery Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Truck className="h-5 w-5 mr-2" />
                  Delivery Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="font-medium">Shipping Address</p>
                    <p className="text-sm text-gray-600">
                      John Doe
                      <br />
                      123 Main Street, Block A
                      <br />
                      Karachi, Sindh 75500
                      <br />
                      Pakistan
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="font-medium">Estimated Delivery</p>
                    <p className="text-sm text-gray-600">{estimatedDelivery}</p>
                    <p className="text-xs text-green-600 mt-1">Standard Delivery (2-3 business days)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Truck className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Cash on Delivery</p>
                    <p className="text-sm text-gray-600">
                      Pay Rs. {total.toLocaleString()} when you receive your order
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Rs. {shippingCost.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-[#1C1C84]">Rs. {total.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link href={`/track-order/${orderNumber}`}>
                <Button className="w-full bg-[#1C1C84] hover:bg-[#1C1C84]/90">Track Your Order</Button>
              </Link>
              <Button
                variant="outline"
                className="w-full border-[#1C1C84] text-[#1C1C84] hover:bg-[#1C1C84] hover:text-white bg-transparent"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Invoice
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Share2 className="h-4 w-4 mr-2" />
                Share Order
              </Button>
            </div>

            {/* Continue Shopping */}
            <Card className="p-4 text-center">
              <h3 className="font-medium mb-2">Continue Shopping</h3>
              <p className="text-sm text-gray-600 mb-4">Discover more amazing products</p>
              <Link href="/products">
                <Button variant="outline" className="w-full bg-transparent">
                  Browse Products
                </Button>
              </Link>
            </Card>

            {/* Customer Support */}
            <Card className="p-4 text-center bg-blue-50">
              <h3 className="font-medium mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">Our customer support team is here to help</p>
              <Link href="/contact">
                <Button variant="outline" size="sm">
                  Contact Support
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
