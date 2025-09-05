"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Activity, Menu, Search, Calendar, Clock, User, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"

// Mock blog data
const featuredPost = {
  id: 1,
  title: "Complete Guide to H1B Processing Times in 2024",
  excerpt:
    "Everything you need to know about current H1B processing times, service center differences, and what factors affect your case timeline.",
  content:
    "The H1B visa process has seen significant changes in 2024, with processing times varying dramatically across different service centers...",
  author: "H1BTracker Team",
  publishedAt: "2024-01-15",
  readTime: "8 min read",
  category: "Processing Times",
  featured: true,
  imageUrl: "/placeholder.svg?height=400&width=800&text=H1B+Processing+Guide",
  tags: ["H1B", "Processing Times", "USCIS", "2024"],
}

const blogPosts = [
  {
    id: 2,
    title: "How to Respond to an H1B RFE: A Step-by-Step Guide",
    excerpt:
      "Received an RFE? Don't panic. Our comprehensive guide walks you through the response process and common RFE types.",
    author: "Sarah Chen",
    publishedAt: "2024-01-12",
    readTime: "6 min read",
    category: "RFE Help",
    imageUrl: "/placeholder.svg?height=300&width=500&text=RFE+Response+Guide",
    tags: ["RFE", "H1B", "Response", "Documentation"],
  },
  {
    id: 3,
    title: "Vermont vs California Service Center: Which is Faster?",
    excerpt:
      "A detailed analysis of processing times and approval rates across different USCIS service centers for H1B cases.",
    author: "Mike Rodriguez",
    publishedAt: "2024-01-10",
    readTime: "5 min read",
    category: "Service Centers",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Service+Center+Comparison",
    tags: ["Service Centers", "Vermont", "California", "Processing"],
  },
  {
    id: 4,
    title: "Premium Processing: Is It Worth the Extra Cost?",
    excerpt: "Weighing the pros and cons of premium processing for your H1B petition, including cost-benefit analysis.",
    author: "Priya Patel",
    publishedAt: "2024-01-08",
    readTime: "4 min read",
    category: "Premium Processing",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Premium+Processing",
    tags: ["Premium Processing", "Cost", "Timeline", "Benefits"],
  },
  {
    id: 5,
    title: "Understanding H1B Cap Season: Timeline and Tips",
    excerpt: "Everything you need to know about H1B cap season, lottery process, and how to prepare your petition.",
    author: "David Kim",
    publishedAt: "2024-01-05",
    readTime: "7 min read",
    category: "Cap Season",
    imageUrl: "/placeholder.svg?height=300&width=500&text=H1B+Cap+Season",
    tags: ["Cap Season", "Lottery", "Preparation", "Timeline"],
  },
  {
    id: 6,
    title: "Common H1B Denial Reasons and How to Avoid Them",
    excerpt: "Learn about the most common reasons for H1B denials and practical steps to strengthen your petition.",
    author: "Jennifer Liu",
    publishedAt: "2024-01-03",
    readTime: "6 min read",
    category: "Denials",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Avoiding+H1B+Denials",
    tags: ["Denials", "Prevention", "Documentation", "Requirements"],
  },
  {
    id: 7,
    title: "H1B Transfer vs Extension: What's the Difference?",
    excerpt:
      "Understanding the key differences between H1B transfers and extensions, and which option is right for you.",
    author: "Alex Thompson",
    publishedAt: "2024-01-01",
    readTime: "5 min read",
    category: "Transfers & Extensions",
    imageUrl: "/placeholder.svg?height=300&width=500&text=H1B+Transfer+vs+Extension",
    tags: ["Transfer", "Extension", "Process", "Requirements"],
  },
]

const categories = [
  "All",
  "Processing Times",
  "RFE Help",
  "Service Centers",
  "Premium Processing",
  "Cap Season",
  "Denials",
  "Transfers & Extensions",
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      "Processing Times": "bg-blue-100 text-blue-800",
      "RFE Help": "bg-red-100 text-red-800",
      "Service Centers": "bg-green-100 text-green-800",
      "Premium Processing": "bg-purple-100 text-purple-800",
      "Cap Season": "bg-orange-100 text-orange-800",
      Denials: "bg-gray-100 text-gray-800",
      "Transfers & Extensions": "bg-indigo-100 text-indigo-800",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-[#FDFCF7]">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#FDFCF7]/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Activity className="h-6 w-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">H1BTracker</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/community" className="text-gray-700 hover:text-gray-900 transition-colors">
                Community
              </Link>
              <Link href="/blog" className="text-gray-900 font-medium border-b-2 border-blue-600 pb-1">
                Blog
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                  Login
                </Button>
              </Link>
              <Link href="/form-select">
                <Button className="bg-black text-white hover:bg-gray-800">Get Started</Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-80 space-y-6">
            {/* Search */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Articles</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        selectedCategory === category
                          ? "bg-blue-100 text-blue-700 font-medium"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {["H1B", "Processing Times", "RFE", "Premium Processing", "USCIS", "Service Centers"].map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs cursor-pointer hover:bg-gray-200">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Stay Updated</h3>
                <p className="text-blue-700 text-sm mb-4">
                  Get the latest H1B insights and guides delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Enter your email" className="bg-white border-blue-200" />
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Subscribe</Button>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6 text-blue-600" />
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  H1B Insights
                </Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">H1B Blog & Resources</h1>
              <p className="text-gray-600 text-lg">
                Expert insights, guides, and updates to help you navigate your H1B journey successfully.
              </p>
            </div>

            {/* Featured Article */}
            <Card className="mb-8 overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img
                    src={featuredPost.imageUrl || "/placeholder.svg"}
                    alt={featuredPost.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Badge className="bg-red-600 text-white">Featured</Badge>
                    <Badge variant="secondary" className={getCategoryColor(featuredPost.category)}>
                      {featuredPost.category}
                    </Badge>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{featuredPost.title}</h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(featuredPost.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Read Article
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Articles Grid */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2">Latest Articles</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video">
                      <img
                        src={post.imageUrl || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <Badge variant="secondary" className={`text-xs ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <User className="h-4 w-4" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">{formatDate(post.publishedAt)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <Button variant="outline" className="px-8 bg-transparent">
                Load More Articles
              </Button>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-blue-500" />
                <h3 className="text-lg font-semibold">H1BTracker</h3>
              </div>
              <p className="text-gray-400">Track your immigration case with confidence and clarity.</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <div className="space-y-2">
                <Link href="/tracker" className="block text-gray-400 hover:text-white transition-colors">
                  Case Tracker
                </Link>
                <Link href="/community" className="block text-gray-400 hover:text-white transition-colors">
                  Community
                </Link>
                <Link href="/blog" className="block text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Resources</h4>
              <div className="space-y-2">
                <Link href="/blog" className="block text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
                <Link href="/help" className="block text-gray-400 hover:text-white transition-colors">
                  Help Center
                </Link>
                <Link href="/guides" className="block text-gray-400 hover:text-white transition-colors">
                  Guides
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <div className="space-y-2">
                <Link href="/about" className="block text-gray-400 hover:text-white transition-colors">
                  About
                </Link>
                <Link href="/privacy" className="block text-gray-400 hover:text-white transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="block text-gray-400 hover:text-white transition-colors">
                  Terms
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} H1BTracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
