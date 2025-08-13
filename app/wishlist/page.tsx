"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cpu, User, ShoppingCart, Heart, Star, Trash2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "ASUS ROG Gaming Laptop",
      category: "Laptops",
      price: 125000,
      originalPrice: 145000,
      image: "/gaming-laptop.png",
      rating: 4.5,
      reviews: 89,
      inStock: true,
      discount: 14,
      seller: "Laptop Center",
    },
    {
      id: 2,
      name: "Corsair 16GB DDR4 RAM",
      category: "Memory",
      price: 8500,
      originalPrice: 10000,
      image: "/ddr4-ram-modules.png",
      rating: 4.8,
      reviews: 234,
      inStock: true,
      discount: 15,
      seller: "Memory Store",
    },
    {
      id: 3,
      name: "Samsung 1TB NVMe SSD",
      category: "Storage",
      price: 12000,
      originalPrice: 15000,
      image: "/placeholder-emjo3.png",
      rating: 4.9,
      reviews: 612,
      inStock: false,
      discount: 20,
      seller: "Storage Solutions",
    },
  ])

  const removeFromWishlist = (id: number) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id))
  }

  const addToCart = (id: number) => {
    // In a real app, this would add to cart
    console.log("Added to cart:", id)
  }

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
              <Link href="/wishlist" className="flex flex-col items-center text-[#1C1C84]">
                <Heart className="h-5 w-5" />
                <span className="text-xs">Wishlist</span>
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {wishlistItems.length}
                </Badge>
              </Link>
              <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84]">
                <ShoppingCart className="h-5 w-5" />
                <span className="text-xs">Cart</span>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-600">{wishlistItems.length} items saved for later</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-6">Save items you love to buy them later</p>
            <Link href="/products">
              <Button className="bg-[#1C1C84] hover:bg-[#1C1C84]/90">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <Link href={`/products/${item.id}`}>
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-48 object-cover rounded group-hover:scale-105 transition-transform"
                      />
                    </Link>
                    {item.discount > 0 && (
                      <Badge className="absolute top-2 left-2 bg-red-600 text-xs">-{item.discount}%</Badge>
                    )}
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                    {!item.inStock && (
                      <div className="absolute inset-0 bg-black/50 rounded flex items-center justify-center">
                        <Badge variant="destructive">Out of Stock</Badge>
                      </div>
                    )}
                  </div>

                  <Link href={`/products/${item.id}`}>
                    <h3 className="font-medium text-sm mb-2 line-clamp-2 group-hover:text-[#1C1C84] transition-colors">
                      {item.name}
                    </h3>
                  </Link>

                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(item.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">({item.reviews})</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#1C1C84] text-lg">Rs. {item.price.toLocaleString()}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          Rs. {item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600">Sold by {item.seller}</p>
                  </div>

                  <div className="space-y-2">
                    <Button
                      onClick={() => addToCart(item.id)}
                      className="w-full bg-[#1C1C84] hover:bg-[#1C1C84]/90"
                      disabled={!item.inStock}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {item.inStock ? "Add to Cart" : "Out of Stock"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => removeFromWishlist(item.id)}
                      className="w-full bg-transparent"
                    >
                      Remove from Wishlist
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Recommended Products */}
        {wishlistItems.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h2>
            <div className="text-center">
              <Link href="/products">
                <Button
                  variant="outline"
                  className="border-[#1C1C84] text-[#1C1C84] hover:bg-[#1C1C84] hover:text-white bg-transparent"
                >
                  Browse More Products
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
