"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Cpu,
  User,
  ShoppingCart,
  Heart,
  Package,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  Eye,
  Star,
} from "lucide-react"
import Link from "next/link"

export default function AccountPage() {
  const [user] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+92 300 1234567",
    avatar: "",
    joinDate: "January 2024",
    totalOrders: 12,
    totalSpent: 245000,
  })

  const recentOrders = [
    {
      id: "AC123456789",
      date: "2024-01-15",
      status: "Delivered",
      total: 73000,
      items: 3,
      image: "/intel-processor.png",
    },
    {
      id: "AC987654321",
      date: "2024-01-10",
      status: "Processing",
      total: 28000,
      items: 1,
      image: "/gaming-monitor-setup.png",
    },
    {
      id: "AC456789123",
      date: "2024-01-05",
      status: "Shipped",
      total: 30000,
      items: 2,
      image: "/gaming-headset.png",
    },
  ]

  const wishlistItems = [
    {
      id: 1,
      name: "ASUS ROG Gaming Laptop",
      price: 125000,
      originalPrice: 145000,
      image: "/gaming-laptop.png",
      inStock: true,
    },
    {
      id: 2,
      name: "Corsair 16GB DDR4 RAM",
      price: 8500,
      originalPrice: 10000,
      image: "/ddr4-ram-modules.png",
      inStock: true,
    },
  ]

  const addresses = [
    {
      id: 1,
      type: "Home",
      name: "John Doe",
      address: "123 Main Street, Block A, Karachi, Sindh 75500",
      phone: "+92 300 1234567",
      isDefault: true,
    },
    {
      id: 2,
      type: "Office",
      name: "John Doe",
      address: "456 Business Center, Clifton, Karachi, Sindh 75600",
      phone: "+92 300 1234567",
      isDefault: false,
    },
  ]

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
              <Link href="/account" className="flex flex-col items-center text-[#1C1C84]">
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

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-[#1C1C84] text-white text-xl">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="font-semibold text-lg">{user.name}</h2>
                  <p className="text-sm text-gray-600">{user.email}</p>
                  <Badge variant="secondary" className="mt-2">
                    Member since {user.joinDate}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    <Package className="h-4 w-4 mr-3" />
                    My Orders
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Heart className="h-4 w-4 mr-3" />
                    Wishlist
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <MapPin className="h-4 w-4 mr-3" />
                    Addresses
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <CreditCard className="h-4 w-4 mr-3" />
                    Payment Methods
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Bell className="h-4 w-4 mr-3" />
                    Notifications
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-3" />
                    Account Settings
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700">
                    <LogOut className="h-4 w-4 mr-3" />
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Account Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <Package className="h-8 w-8 text-[#1C1C84] mx-auto mb-2" />
                  <h3 className="font-semibold text-2xl">{user.totalOrders}</h3>
                  <p className="text-sm text-gray-600">Total Orders</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <CreditCard className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-2xl">Rs. {user.totalSpent.toLocaleString()}</h3>
                  <p className="text-sm text-gray-600">Total Spent</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-2xl">{wishlistItems.length}</h3>
                  <p className="text-sm text-gray-600">Wishlist Items</p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="orders" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="orders">Recent Orders</TabsTrigger>
                <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
                <TabsTrigger value="addresses">Addresses</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="orders" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                        <img
                          src={order.image || "/placeholder.svg"}
                          alt="Order"
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium">Order #{order.id}</h3>
                            <Badge
                              className={
                                order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "Processing"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-blue-100 text-blue-700"
                              }
                            >
                              {order.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>
                              {order.items} items • Rs. {order.total.toLocaleString()}
                            </span>
                            <span>{new Date(order.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          {order.status === "Delivered" && (
                            <Button size="sm" variant="outline">
                              <Star className="h-4 w-4 mr-1" />
                              Review
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="wishlist" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>My Wishlist</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {wishlistItems.map((item) => (
                        <div key={item.id} className="flex space-x-4 p-4 border rounded-lg">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h3 className="font-medium mb-2 line-clamp-2">{item.name}</h3>
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="font-bold text-[#1C1C84]">Rs. {item.price.toLocaleString()}</span>
                              {item.originalPrice && (
                                <span className="text-sm text-gray-500 line-through">
                                  Rs. {item.originalPrice.toLocaleString()}
                                </span>
                              )}
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">
                                Add to Cart
                              </Button>
                              <Button size="sm" variant="outline">
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="addresses" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Saved Addresses</CardTitle>
                      <Button className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">Add New Address</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {addresses.map((address) => (
                      <div key={address.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Badge variant={address.isDefault ? "default" : "secondary"}>{address.type}</Badge>
                            {address.isDefault && <Badge className="bg-green-100 text-green-700">Default</Badge>}
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              Edit
                            </Button>
                            <Button size="sm" variant="outline">
                              Delete
                            </Button>
                          </div>
                        </div>
                        <div className="text-sm">
                          <p className="font-medium">{address.name}</p>
                          <p className="text-gray-600">{address.address}</p>
                          <p className="text-gray-600">{address.phone}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-medium">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Full Name</label>
                          <p className="text-gray-600">{user.name}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Email</label>
                          <p className="text-gray-600">{user.email}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Phone</label>
                          <p className="text-gray-600">{user.phone}</p>
                        </div>
                      </div>
                      <Button variant="outline">Edit Profile</Button>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium">Security</h3>
                      <div className="space-y-2">
                        <Button variant="outline">Change Password</Button>
                        <Button variant="outline">Enable Two-Factor Authentication</Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium">Preferences</h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Email Notifications</span>
                          <Button variant="outline" size="sm">
                            Manage
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">SMS Notifications</span>
                          <Button variant="outline" size="sm">
                            Manage
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
