"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Activity,
  Menu,
  Search,
  Plus,
  MessageCircle,
  Heart,
  Share2,
  TrendingUp,
  Clock,
  Filter,
  ChevronDown,
  Pin,
  CheckCircle,
  FileText,
  Lock,
  UserPlus,
  ArrowRight,
  Tag,
  Globe,
} from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

// Mock authentication state - in real app, this would come from auth context
const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is logged in (mock implementation)
    const authToken = localStorage.getItem("authToken")
    if (authToken) {
      setIsLoggedIn(true)
      setUser({
        name: "John Doe",
        email: "john@example.com",
        plan: "pro",
      })
    }
  }, [])

  return { isLoggedIn, user }
}

// Community types
const communityTypes = [
  {
    id: "h1b",
    name: "H1B Community",
    description: "H-1B visa discussions and support",
    icon: "🏢",
    members: 8234,
    posts: 1247,
  },
  {
    id: "l1",
    name: "L1 Community",
    description: "L-1A and L-1B visa discussions",
    icon: "🌐",
    members: 2156,
    posts: 432,
  },
  {
    id: "greencard",
    name: "Green Card Community",
    description: "I-485 and permanent residency discussions",
    icon: "🟢",
    members: 5678,
    posts: 892,
  },
]

// Available tags
const availableTags = [
  "I-129",
  "I-140",
  "I-485",
  "I-765",
  "I-131",
  "Visa Interview",
  "RFE",
  "Premium Processing",
  "Consular Processing",
  "H1B Transfer",
  "H1B Extension",
  "L1A",
  "L1B",
  "EB1",
  "EB2",
  "EB3",
  "Priority Date",
  "Medical Exam",
  "Background Check",
  "Biometrics",
]

// Mock data for community posts with tags
const mockPosts = [
  {
    id: 1,
    author: {
      name: "Sarah Chen",
      avatar: "/placeholder.svg?height=40&width=40",
      badge: "H1B Approved",
      joinDate: "Member since Dec 2023",
    },
    title: "Finally got my H1B approval after 8 months! 🎉",
    content:
      "Just wanted to share the good news with everyone here. My case (EAC239001****) was approved yesterday after exactly 8 months of waiting. For those still waiting, don't lose hope! The timeline estimates on H1BTracker were pretty accurate.",
    timestamp: "2 hours ago",
    category: "Success Stories",
    community: "h1b",
    tags: ["I-129", "H1B Extension"],
    likes: 47,
    comments: 12,
    isPinned: true,
    caseType: "I-129",
    serviceCenter: "Vermont SC",
    processingDays: 245,
  },
  {
    id: 2,
    author: {
      name: "Mike Rodriguez",
      avatar: "/placeholder.svg?height=40&width=40",
      badge: "Pro Member",
      joinDate: "Member since Oct 2023",
    },
    title: "RFE Response Timeline - What to Expect",
    content:
      "For those who recently received an RFE, here's what I learned from my experience. Submitted my RFE response 3 weeks ago and got a decision yesterday. The key is to be thorough and address every point they mention.",
    timestamp: "5 hours ago",
    category: "Tips & Advice",
    community: "h1b",
    tags: ["RFE", "I-129"],
    likes: 23,
    comments: 8,
    isPinned: false,
    caseType: "I-129",
    serviceCenter: "California SC",
    processingDays: 189,
  },
  {
    id: 3,
    author: {
      name: "Priya Patel",
      avatar: "/placeholder.svg?height=40&width=40",
      badge: "Active Member",
      joinDate: "Member since Nov 2023",
    },
    title: "I-140 Priority Date Movement - EB2 India",
    content:
      "Great news! The priority dates for EB2 India moved forward by 2 months this month. Anyone else seeing movement in their cases? This could mean faster processing for I-485 applications.",
    timestamp: "1 day ago",
    category: "Processing Updates",
    community: "greencard",
    tags: ["I-140", "EB2", "Priority Date"],
    likes: 34,
    comments: 18,
    isPinned: false,
    caseType: "I-140",
    serviceCenter: "Texas SC",
    processingDays: 156,
  },
  {
    id: 4,
    author: {
      name: "David Kim",
      avatar: "/placeholder.svg?height=40&width=40",
      badge: "New Member",
      joinDate: "Member since Jan 2024",
    },
    title: "L1A to Green Card - Timeline Questions",
    content:
      "Currently on L1A and planning to file for green card. Has anyone gone through this process recently? What should I expect in terms of timeline and any potential issues?",
    timestamp: "2 days ago",
    category: "Questions",
    community: "l1",
    tags: ["L1A", "I-140", "EB1"],
    likes: 12,
    comments: 16,
    isPinned: false,
    caseType: "I-140",
    serviceCenter: "Nebraska SC",
    processingDays: 7,
  },
  {
    id: 5,
    author: {
      name: "Jennifer Liu",
      avatar: "/placeholder.svg?height=40&width=40",
      badge: "Immigration Expert",
      joinDate: "Member since Aug 2023",
    },
    title: "Consular Processing vs Adjustment of Status - Complete Guide",
    content:
      "I've helped many people navigate both paths to permanent residency. Here's a comprehensive comparison of consular processing vs adjustment of status, including pros, cons, and timelines for each.",
    timestamp: "3 days ago",
    category: "Tips & Advice",
    community: "greencard",
    tags: ["I-485", "Consular Processing", "I-140"],
    likes: 56,
    comments: 23,
    isPinned: true,
    caseType: "I-485",
    serviceCenter: "National Benefits Center",
    processingDays: 15,
  },
]

const categories = ["All", "Success Stories", "Tips & Advice", "Processing Updates", "Questions", "RFE Help"]

export default function CommunityPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { isLoggedIn, user } = useAuth()

  const [selectedCommunity, setSelectedCommunity] = useState(searchParams.get("community") || "h1b")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [showNewPostModal, setShowNewPostModal] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authAction, setAuthAction] = useState<"search" | "post" | "reply">("post")
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "Questions",
    tags: [] as string[],
  })

  const currentCommunity = communityTypes.find((c) => c.id === selectedCommunity) || communityTypes[0]

  const filteredPosts = mockPosts.filter((post) => {
    const matchesCommunity = post.community === selectedCommunity
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      searchTerm === "" ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => post.tags.includes(tag))

    return matchesCommunity && matchesCategory && matchesSearch && matchesTags
  })

  const handleAuthRequired = (action: "search" | "post" | "reply") => {
    if (!isLoggedIn) {
      setAuthAction(action)
      setShowAuthModal(true)
      return false
    }
    return true
  }

  const handleSearch = (value: string) => {
    if (!handleAuthRequired("search")) return
    setSearchTerm(value)
  }

  const handleNewPost = () => {
    if (!handleAuthRequired("post")) return
    setShowNewPostModal(true)
  }

  const handleReply = () => {
    if (!handleAuthRequired("reply")) return
    // Handle reply logic
  }

  const handleSignUp = () => {
    router.push("/form-select?source=community")
  }

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "H1B Approved":
        return "bg-green-100 text-green-800"
      case "Pro Member":
        return "bg-blue-100 text-blue-800"
      case "Immigration Expert":
        return "bg-purple-100 text-purple-800"
      case "Active Member":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Success Stories":
        return "bg-green-100 text-green-800"
      case "Tips & Advice":
        return "bg-blue-100 text-blue-800"
      case "Processing Updates":
        return "bg-purple-100 text-purple-800"
      case "Questions":
        return "bg-orange-100 text-orange-800"
      case "RFE Help":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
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
              <Link href="/community" className="text-gray-900 font-medium border-b-2 border-blue-600 pb-1">
                Community
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-gray-900 transition-colors">
                Blog
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {isLoggedIn ? (
                <Link href="/dashboard">
                  <Button className="bg-black text-white hover:bg-gray-800">Dashboard</Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                      Login
                    </Button>
                  </Link>
                  <Link href="/form-select">
                    <Button className="bg-black text-white hover:bg-gray-800">Get Started</Button>
                  </Link>
                </>
              )}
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
            {/* Community Selector */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>Select Community</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full justify-between bg-transparent">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{currentCommunity.icon}</span>
                        <span>{currentCommunity.name}</span>
                      </div>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-full">
                    {communityTypes.map((community) => (
                      <DropdownMenuItem
                        key={community.id}
                        onClick={() => setSelectedCommunity(community.id)}
                        className="flex items-center space-x-3 p-3"
                      >
                        <span className="text-lg">{community.icon}</span>
                        <div>
                          <div className="font-medium">{community.name}</div>
                          <div className="text-xs text-gray-500">{community.description}</div>
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Community Stats */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-blue-600">{currentCommunity.members.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Members</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{currentCommunity.posts}</div>
                      <div className="text-xs text-gray-600">Posts</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Categories Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="h-5 w-5" />
                  <span>Categories</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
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

            {/* Tags Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Tag className="h-5 w-5" />
                  <span>Filter by Tags</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {availableTags.slice(0, 12).map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-2 py-1 rounded-full text-xs transition-colors ${
                        selectedTags.includes(tag)
                          ? "bg-blue-100 text-blue-700 border border-blue-300"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                {selectedTags.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => setSelectedTags([])} className="mt-2 text-xs">
                    Clear filters
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button onClick={handleNewPost} className="w-full bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  New Post
                </Button>
                <Button variant="outline" onClick={handleNewPost} className="w-full bg-transparent">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Ask Question
                </Button>
                <Button variant="outline" onClick={handleNewPost} className="w-full bg-transparent">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Share Success
                </Button>
              </CardContent>
            </Card>

            {/* Community Guidelines */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="text-blue-800 text-sm space-y-2">
                <p>• Be respectful and supportive</p>
                <p>• Share accurate information only</p>
                <p>• Protect personal information</p>
                <p>• Help others when you can</p>
                <p>• Search before posting duplicates</p>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">{currentCommunity.icon}</span>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {currentCommunity.name}
                </Badge>
                <Badge variant="secondary" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                  <span className="text-xs font-semibold">👑 PRO</span>
                </Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{currentCommunity.name}</h1>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-lg text-gray-600">{currentCommunity.description}</span>
                <span className="text-purple-600 font-medium">• Members only community</span>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder={isLoggedIn ? "Search posts, questions, or topics..." : "Sign in to search..."}
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                  disabled={!isLoggedIn}
                />
                {!isLoggedIn && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                )}
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Clock className="h-4 w-4 mr-2" />
                  Recent
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
                <Button variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Popular
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Authentication Required Notice */}
            {!isLoggedIn && (
              <Card className="mb-6 border-blue-200 bg-blue-50">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <Lock className="h-6 w-6 text-blue-600" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-blue-900">Join our exclusive member only community</h3>
                      <p className="text-blue-800 mt-1">
                        Sign up to search, post questions, share experiences, and connect with other visa applicants in
                        our private community.
                      </p>
                    </div>
                    <Button onClick={handleSignUp} className="bg-blue-600 hover:bg-blue-700">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Sign Up
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Posts Feed */}
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    {/* Post Header */}
                    <div className="flex items-start space-x-4 mb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                        <AvatarFallback>
                          {post.author.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                          <Badge variant="secondary" className={`text-xs ${getBadgeColor(post.author.badge)}`}>
                            {post.author.badge}
                          </Badge>
                          {post.isPinned && <Pin className="h-4 w-4 text-blue-600" />}
                        </div>
                        <p className="text-sm text-gray-500">{post.author.joinDate}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className={`text-xs ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">{post.timestamp}</p>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="mb-4">
                      <h2 className="text-xl font-semibold text-gray-900 mb-2">{post.title}</h2>
                      <p className="text-gray-700 leading-relaxed">{post.content}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer"
                          onClick={() => toggleTag(tag)}
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Case Info */}
                    <div className="flex flex-wrap gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <FileText className="h-4 w-4" />
                        <span>{post.caseType}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4" />
                        <span>{post.serviceCenter}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{post.processingDays} days</span>
                      </div>
                    </div>

                    {/* Post Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors">
                          <Heart className="h-4 w-4" />
                          <span className="text-sm">{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-sm">{post.comments}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                          <Share2 className="h-4 w-4" />
                          <span className="text-sm">Share</span>
                        </button>
                      </div>
                      <Button variant="outline" size="sm" onClick={handleReply} disabled={!isLoggedIn}>
                        {isLoggedIn ? (
                          "Reply"
                        ) : (
                          <>
                            <Lock className="h-3 w-3 mr-1" />
                            Reply
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <Button variant="outline" className="px-8 bg-transparent">
                Load More Posts
              </Button>
            </div>
          </main>
        </div>
      </div>

      {/* Authentication Required Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-blue-600" />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-2">Join H1BTracker Community</h2>
              <p className="text-gray-600 mb-6">
                {authAction === "search" && "Sign up to search through community posts and discussions."}
                {authAction === "post" && "Sign up to create posts and share your experiences."}
                {authAction === "reply" && "Sign up to reply to posts and engage with the community."}
              </p>

              <div className="space-y-3">
                <Button onClick={handleSignUp} className="w-full bg-blue-600 hover:bg-blue-700">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Sign Up & Choose Plan
                </Button>
                <Button variant="outline" onClick={() => router.push("/login")} className="w-full">
                  Already have an account? Sign In
                </Button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-blue-800">
                  <ArrowRight className="h-4 w-4" />
                  <span>Sign up → Choose plan → Access community from your dashboard</span>
                </div>
              </div>

              <button
                onClick={() => setShowAuthModal(false)}
                className="mt-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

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
