import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  ShoppingCart,
  Search,
  User,
  Heart,
  Menu,
  Smartphone,
  Laptop,
  Monitor,
  Headphones,
  HardDrive,
  Cpu,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Phone,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const featuredProducts = [
    {
      id: 1,
      name: "Intel Core i7-13700K Processor",
      category: "Processors",
      price: 45000,
      originalPrice: 52000,
      image: "/intel-processor.png",
      rating: 4.8,
      reviews: 324,
      sold: 150,
      discount: 13,
      freeShipping: true,
    },
    {
      id: 2,
      name: 'Dell 24" Full HD Gaming Monitor',
      category: "Monitors",
      price: 28000,
      originalPrice: 35000,
      image: "/gaming-monitor-setup.png",
      rating: 4.6,
      reviews: 189,
      sold: 89,
      discount: 20,
      freeShipping: true,
    },
    {
      id: 3,
      name: "Logitech G Pro X Gaming Headset",
      category: "Gaming Accessories",
      price: 15000,
      originalPrice: 18000,
      image: "/gaming-headset.png",
      rating: 4.7,
      reviews: 456,
      sold: 256,
      discount: 17,
      freeShipping: false,
    },
    {
      id: 4,
      name: "Samsung 1TB NVMe SSD",
      category: "Storage",
      price: 12000,
      originalPrice: 15000,
      image: "/placeholder-emjo3.png",
      rating: 4.9,
      reviews: 612,
      sold: 312,
      discount: 20,
      freeShipping: true,
    },
    {
      id: 5,
      name: "ASUS ROG Gaming Laptop",
      category: "Laptops",
      price: 125000,
      originalPrice: 145000,
      image: "/gaming-laptop.png",
      rating: 4.5,
      reviews: 89,
      sold: 45,
      discount: 14,
      freeShipping: true,
    },
    {
      id: 6,
      name: "Corsair 16GB DDR4 RAM",
      category: "Memory",
      price: 8500,
      originalPrice: 10000,
      image: "/ddr4-ram-modules.png",
      rating: 4.8,
      reviews: 234,
      sold: 178,
      discount: 15,
      freeShipping: true,
    },
  ]

  const categories = [
    { name: "Laptops", icon: <Laptop className="h-8 w-8" />, count: "500+" },
    { name: "Processors", icon: <Cpu className="h-8 w-8" />, count: "200+" },
    { name: "Monitors", icon: <Monitor className="h-8 w-8" />, count: "300+" },
    { name: "Storage", icon: <HardDrive className="h-8 w-8" />, count: "400+" },
    { name: "Gaming", icon: <Headphones className="h-8 w-8" />, count: "250+" },
    { name: "Mobile", icon: <Smartphone className="h-8 w-8" />, count: "150+" },
  ]

  const flashSaleProducts = [
    {
      id: 7,
      name: "Mechanical Gaming Keyboard",
      price: 6500,
      originalPrice: 9000,
      image: "/mechanical-keyboard.png",
      discount: 28,
      timeLeft: "2h 15m",
    },
    {
      id: 8,
      name: "Wireless Gaming Mouse",
      price: 4200,
      originalPrice: 6000,
      image: "/gaming-mouse.png",
      discount: 30,
      timeLeft: "1h 45m",
    },
    {
      id: 9,
      name: "USB-C Hub 7-in-1",
      price: 3500,
      originalPrice: 5000,
      image: "/usb-hub.png",
      discount: 30,
      timeLeft: "3h 20m",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-[#1C1C84] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>Welcome to Ali Smart Computers!</span>
            <span>Free Shipping on orders over Rs. 5000</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/help" className="hover:underline">
              Help & Support
            </Link>
            <Link href="/track" className="hover:underline">
              Track Order
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-[#1C1C84] p-2 rounded">
                <Cpu className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl text-[#1C1C84]">Ali Smart Computers</span>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Input
                  placeholder="Search for products, brands and more..."
                  className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 focus:border-[#1C1C84] rounded-lg"
                />
                <Button size="sm" className="absolute right-1 top-1 bg-[#1C1C84] hover:bg-[#1C1C84]/90 px-4">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Right Navigation */}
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

      {/* Categories Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center space-x-8 overflow-x-auto">
            <Button variant="ghost" className="flex items-center space-x-2 text-gray-700 hover:text-[#1C1C84]">
              <Menu className="h-4 w-4" />
              <span>All Categories</span>
            </Button>
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/category/${category.name.toLowerCase()}`}
                className="flex items-center space-x-2 text-gray-700 hover:text-[#1C1C84] whitespace-nowrap"
              >
                {category.icon}
                <div>
                  <div className="font-medium">{category.name}</div>
                  <div className="text-xs text-gray-500">{category.count}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#1C1C84] to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Gilgit's #1 Computer Store</h1>
              <p className="text-xl mb-6 opacity-90">
                Best prices on laptops, processors, gaming gear & more. Free delivery nationwide!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-[#1C1C84] hover:bg-gray-100 px-8">
                  Shop Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#1C1C84] px-8 bg-transparent"
                >
                  View Deals
                </Button>
              </div>
            </div>
            <div className="text-center">
              <img
                src="/gaming-computer-setup.png"
                alt="Computer Setup"
                className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className="py-8 bg-red-50 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold text-red-600">⚡ Flash Sale</h2>
              <div className="bg-red-600 text-white px-3 py-1 rounded text-sm font-medium">Ends in 2h 15m</div>
            </div>
            <Link href="/flash-sale" className="text-[#1C1C84] hover:underline font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {flashSaleProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-32 object-cover rounded"
                    />
                    <Badge className="absolute top-2 left-2 bg-red-600">-{product.discount}%</Badge>
                  </div>
                  <h3 className="font-medium mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-lg font-bold text-red-600">Rs. {product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 line-through">
                      Rs. {product.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-xs text-red-600 font-medium">Ends in {product.timeLeft}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Just For You</h2>
            <Link href="/products" className="text-[#1C1C84] hover:underline font-medium">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-3">
                  <div className="relative mb-3">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-32 object-cover rounded group-hover:scale-105 transition-transform"
                    />
                    {product.discount > 0 && (
                      <Badge className="absolute top-2 left-2 bg-red-600 text-xs">-{product.discount}%</Badge>
                    )}
                    {product.freeShipping && (
                      <Badge variant="secondary" className="absolute top-2 right-2 text-xs bg-green-100 text-green-700">
                        Free Ship
                      </Badge>
                    )}
                  </div>

                  <h3 className="font-medium text-sm mb-2 line-clamp-2 group-hover:text-[#1C1C84]">{product.name}</h3>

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

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#1C1C84]">Rs. {product.price.toLocaleString()}</span>
                    </div>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-500 line-through">
                        Rs. {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                    <div className="text-xs text-gray-500">{product.sold} sold</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3 p-4 bg-white rounded-lg">
              <Truck className="h-8 w-8 text-[#1C1C84]" />
              <div>
                <h3 className="font-semibold">Free Delivery</h3>
                <p className="text-sm text-gray-600">On orders over Rs. 5000</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-white rounded-lg">
              <Shield className="h-8 w-8 text-[#1C1C84]" />
              <div>
                <h3 className="font-semibold">Warranty</h3>
                <p className="text-sm text-gray-600">Official brand warranty</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-white rounded-lg">
              <RotateCcw className="h-8 w-8 text-[#1C1C84]" />
              <div>
                <h3 className="font-semibold">Easy Returns</h3>
                <p className="text-sm text-gray-600">7 days return policy</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-white rounded-lg">
              <Phone className="h-8 w-8 text-[#1C1C84]" />
              <div>
                <h3 className="font-semibold">24/7 Support</h3>
                <p className="text-sm text-gray-600">Customer service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Minimalistic Footer */}
      <footer className="py-8" style={{ backgroundColor: "#1C1C84" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Cpu className="h-6 w-6 text-white" />
              <span className="font-bold text-lg text-white">Ali Smart Computers</span>
            </div>
            
            <p className="text-white text-sm">&copy; 2024 Ali Smart Computers. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
