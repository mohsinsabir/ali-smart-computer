"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Grid3X3, List, Star, Heart, ShoppingCart, Cpu, User } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

const categoryProducts = {
  laptops: [
    {
      id: 5,
      name: "ASUS ROG Gaming Laptop",
      category: "Laptops",
      brand: "ASUS",
      price: 125000,
      originalPrice: 145000,
      image: "/gaming-laptop.png",
      rating: 4.5,
      reviews: 89,
      sold: 45,
      discount: 14,
      freeShipping: true,
      inStock: true,
      seller: "Laptop Center",
      location: "Lahore",
    },
    {
      id: 10,
      name: "HP Pavilion 15.6 Laptop",
      category: "Laptops",
      brand: "HP",
      price: 85000,
      originalPrice: 95000,
      image: "/placeholder-emjo3.png",
      rating: 4.3,
      reviews: 156,
      sold: 89,
      discount: 11,
      freeShipping: true,
      inStock: true,
      seller: "HP Store",
      location: "Karachi",
    },
  ],
  processors: [
    {
      id: 1,
      name: "Intel Core i7-13700K Processor",
      category: "Processors",
      brand: "Intel",
      price: 45000,
      originalPrice: 52000,
      image: "/intel-processor.png",
      rating: 4.8,
      reviews: 324,
      sold: 150,
      discount: 13,
      freeShipping: true,
      inStock: true,
      seller: "Ali Tech Store",
      location: "Karachi",
    },
    {
      id: 11,
      name: "AMD Ryzen 7 7700X",
      category: "Processors",
      brand: "AMD",
      price: 42000,
      originalPrice: 48000,
      image: "/placeholder-emjo3.png",
      rating: 4.7,
      reviews: 267,
      sold: 123,
      discount: 12,
      freeShipping: true,
      inStock: true,
      seller: "AMD Store",
      location: "Lahore",
    },
  ],
  monitors: [
    {
      id: 2,
      name: 'Dell 24" Full HD Gaming Monitor',
      category: "Monitors",
      brand: "Dell",
      price: 28000,
      originalPrice: 35000,
      image: "/gaming-monitor-setup.png",
      rating: 4.6,
      reviews: 189,
      sold: 89,
      discount: 20,
      freeShipping: true,
      inStock: true,
      seller: "Tech World",
      location: "Lahore",
    },
  ],
  gaming: [
    {
      id: 3,
      name: "Logitech G Pro X Gaming Headset",
      category: "Gaming",
      brand: "Logitech",
      price: 15000,
      originalPrice: 18000,
      image: "/gaming-headset.png",
      rating: 4.7,
      reviews: 456,
      sold: 256,
      discount: 17,
      freeShipping: false,
      inStock: true,
      seller: "Gaming Hub",
      location: "Islamabad",
    },
    {
      id: 7,
      name: "Mechanical Gaming Keyboard RGB",
      category: "Gaming",
      brand: "Razer",
      price: 6500,
      originalPrice: 9000,
      image: "/mechanical-keyboard.png",
      rating: 4.6,
      reviews: 145,
      sold: 89,
      discount: 28,
      freeShipping: true,
      inStock: true,
      seller: "Gaming Gear",
      location: "Islamabad",
    },
    {
      id: 8,
      name: "Wireless Gaming Mouse",
      category: "Gaming",
      brand: "Logitech",
      price: 4200,
      originalPrice: 6000,
      image: "/gaming-mouse.png",
      rating: 4.7,
      reviews: 267,
      sold: 156,
      discount: 30,
      freeShipping: false,
      inStock: true,
      seller: "Gaming Hub",
      location: "Lahore",
    },
  ],
  storage: [
    {
      id: 4,
      name: "Samsung 1TB NVMe SSD",
      category: "Storage",
      brand: "Samsung",
      price: 12000,
      originalPrice: 15000,
      image: "/placeholder-emjo3.png",
      rating: 4.9,
      reviews: 612,
      sold: 312,
      discount: 20,
      freeShipping: true,
      inStock: true,
      seller: "Storage Solutions",
      location: "Karachi",
    },
  ],
  memory: [
    {
      id: 6,
      name: "Corsair 16GB DDR4 RAM",
      category: "Memory",
      brand: "Corsair",
      price: 8500,
      originalPrice: 10000,
      image: "/ddr4-ram-modules.png",
      rating: 4.8,
      reviews: 234,
      sold: 178,
      discount: 15,
      freeShipping: true,
      inStock: true,
      seller: "Memory Store",
      location: "Karachi",
    },
  ],
}

export default function CategoryPage() {
  const params = useParams()
  const category = params.category as string
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [sortBy, setSortBy] = useState("relevance")
  const [viewMode, setViewMode] = useState("grid")

  const products = categoryProducts[category as keyof typeof categoryProducts] || []
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  const brands = ["all", ...Array.from(new Set(products.map((p) => p.brand)))]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBrand = selectedBrand === "all" || product.brand === selectedBrand
    return matchesSearch && matchesBrand
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.id - a.id
      default:
        return 0
    }
  })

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

            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Input
                  placeholder={`Search ${categoryName}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 focus:border-[#1C1C84] rounded-lg"
                />
                <Button size="sm" className="absolute right-1 top-1 bg-[#1C1C84] hover:bg-[#1C1C84]/90 px-4">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <Link href="/account" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84]">
                <User className="h-5 w-5" />
                <span className="text-xs">Account</span>
              </Link>
              <Link href="/wishlist" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84]">
                <Heart className="h-5 w-5" />
                <span className="text-xs">Wishlist</span>
              </Link>
              <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-[#1C1C84] relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="text-xs">Cart</span>
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  3
                </Badge>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-[#1C1C84]">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#1C1C84]">
            Products
          </Link>
          <span>/</span>
          <span className="text-[#1C1C84] font-medium">{categoryName}</span>
        </div>

        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{categoryName}</h1>
          <p className="text-gray-600">
            Showing {sortedProducts.length} products in {categoryName}
          </p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <div className="w-64 space-y-6">
            <Card className="p-4">
              <h3 className="font-semibold mb-4">Brands</h3>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <div key={brand} className="flex items-center space-x-2">
                    <Checkbox
                      id={brand}
                      checked={selectedBrand === brand}
                      onCheckedChange={() => setSelectedBrand(brand)}
                    />
                    <label htmlFor={brand} className="text-sm cursor-pointer">
                      {brand === "all" ? "All Brands" : brand}
                    </label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">Features</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="free-shipping" />
                  <label htmlFor="free-shipping" className="text-sm cursor-pointer">
                    Free Shipping
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="in-stock" />
                  <label htmlFor="in-stock" className="text-sm cursor-pointer">
                    In Stock
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="on-sale" />
                  <label htmlFor="on-sale" className="text-sm cursor-pointer">
                    On Sale
                  </label>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Showing {sortedProducts.length} products</span>
              </div>

              <div className="flex items-center space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Best Match</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={viewMode === "grid" ? "bg-[#1C1C84]" : ""}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={viewMode === "list" ? "bg-[#1C1C84]" : ""}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                  : "space-y-4"
              }
            >
              {sortedProducts.map((product) => (
                <Card
                  key={product.id}
                  className={`group hover:shadow-lg transition-all duration-300 ${viewMode === "list" ? "flex" : ""}`}
                >
                  <CardContent className={`p-4 ${viewMode === "list" ? "flex space-x-4 w-full" : ""}`}>
                    <div className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : "mb-3"}`}>
                      <Link href={`/products/${product.id}`}>
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className={`w-full object-cover rounded group-hover:scale-105 transition-transform ${
                            viewMode === "list" ? "h-32" : "h-48"
                          }`}
                        />
                      </Link>
                      {product.discount > 0 && (
                        <Badge className="absolute top-2 left-2 bg-red-600 text-xs">-{product.discount}%</Badge>
                      )}
                      {product.freeShipping && (
                        <Badge
                          variant="secondary"
                          className="absolute top-2 right-2 text-xs bg-green-100 text-green-700"
                        >
                          Free Ship
                        </Badge>
                      )}
                    </div>

                    <div className={`${viewMode === "list" ? "flex-1" : ""}`}>
                      <Link href={`/products/${product.id}`}>
                        <h3
                          className={`font-medium group-hover:text-[#1C1C84] transition-colors ${
                            viewMode === "list" ? "text-base mb-2" : "text-sm mb-2 line-clamp-2"
                          }`}
                        >
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                      </div>

                      <div className={`space-y-1 ${viewMode === "list" ? "mb-4" : "mb-3"}`}>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-[#1C1C84] text-lg">Rs. {product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              Rs. {product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">{product.sold} sold</div>
                        <div className="text-xs text-gray-600">
                          {product.seller} • {product.location}
                        </div>
                      </div>

                      <Button
                        size="sm"
                        className="w-full bg-[#1C1C84] hover:bg-[#1C1C84]/90 text-white"
                        disabled={!product.inStock}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
