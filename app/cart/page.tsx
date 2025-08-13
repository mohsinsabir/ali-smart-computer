"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Minus, Plus, Trash2, Heart, Cpu, User, ArrowLeft, Truck, Shield, CreditCard } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Intel Core i7-13700K Processor",
      category: "Processors",
      price: 45000,
      originalPrice: 52000,
      image: "/intel-processor.png",
      quantity: 1,
      seller: "Ali Tech Store",
      location: "Karachi",
      freeShipping: true,
      inStock: true,
    },
    {
      id: 2,
      name: 'Dell 24" Full HD Gaming Monitor',
      category: "Monitors",
      price: 28000,
      originalPrice: 35000,
      image: "/gaming-monitor-setup.png",
      quantity: 1,
      seller: "Tech World",
      location: "Lahore",
      freeShipping: true,
      inStock: true,
    },
    {
      id: 3,
      name: "Logitech G Pro X Gaming Headset",
      category: "Gaming Accessories",
      price: 15000,
      originalPrice: 18000,
      image: "/gaming-headset.png",
      quantity: 2,
      seller: "Gaming Hub",
      location: "Islamabad",
      freeShipping: false,
      inStock: true,
    },
  ])

  const [promoCode, setPromoCode] = useState("")

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const moveToWishlist = (id: number) => {
    // In a real app, this would add to wishlist and remove from cart
    removeItem(id)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const savings = cartItems.reduce((sum, item) => {
    const originalTotal = (item.originalPrice || item.price) * item.quantity
    const currentTotal = item.price * item.quantity
    return sum + (originalTotal - currentTotal)
  }, 0)
  const shippingCost = cartItems.some((item) => !item.freeShipping) ? 200 : 0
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
              <Link href="/cart" className="flex flex-col items-center text-[#1C1C84] relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="text-xs">Cart</span>
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </Badge>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-[#1C1C84] flex items-center">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Continue Shopping
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">{cartItems.length} items in your cart</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some products to get started</p>
            <Link href="/products">
              <Button className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="p-4">
                  <div className="flex space-x-4">
                    <div className="w-24 h-24 flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link href={`/products/${item.id}`}>
                            <h3 className="font-medium text-gray-900 hover:text-[#1C1C84] line-clamp-2">{item.name}</h3>
                          </Link>
                          <p className="text-sm text-gray-600">
                            Sold by {item.seller} • {item.location}
                          </p>
                          {item.freeShipping && (
                            <Badge variant="secondary" className="mt-1 text-xs bg-green-100 text-green-700">
                              Free Shipping
                            </Badge>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => moveToWishlist(item.id)}
                            className="text-gray-500 hover:text-[#1C1C84]"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="text-gray-500 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-[#1C1C84] text-lg">Rs. {item.price.toLocaleString()}</span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              Rs. {item.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-3">
                          <div className="flex items-center border rounded">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Promo Code */}
              <Card className="p-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    className="border-[#1C1C84] text-[#1C1C84] hover:bg-[#1C1C84] hover:text-white bg-transparent"
                  >
                    Apply
                  </Button>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>You Save</span>
                      <span>-Rs. {savings.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? "Free" : `Rs. ${shippingCost.toLocaleString()}`}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-[#1C1C84]">Rs. {total.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Link href="/checkout">
                <Button className="w-full bg-[#1C1C84] hover:bg-[#1C1C84]/90 text-white py-3 text-lg">
                  Proceed to Checkout
                </Button>
              </Link>

              {/* Security Features */}
              <Card className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Truck className="h-4 w-4 text-blue-600" />
                    <span>Free shipping on orders over Rs. 5000</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CreditCard className="h-4 w-4 text-purple-600" />
                    <span>Multiple payment options available</span>
                  </div>
                </div>
              </Card>

              {/* Continue Shopping */}
              <Link href="/products">
                <Button
                  variant="outline"
                  className="w-full border-[#1C1C84] text-[#1C1C84] hover:bg-[#1C1C84] hover:text-white bg-transparent"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
