import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Crown, 
  Calendar, 
  Video, 
  CreditCard,
  User,
  Mail,
  Phone,
  Building,
  Download,
  Settings,
  Search,
  Filter,
  Grid,
  List,
  Eye,
  ZoomIn,
  FileImage,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  ArrowUpDown,
  MoreVertical,
  Share,
  Trash2,
  Plus,
  Bed,
  Bath,
  Square,
  MapPin,
  ExternalLink,
  Play
} from "lucide-react";
import Header from "@/components/Header";
import AddPropertyModal from "@/components/AddPropertyModal";
import { toast } from "@/components/ui/sonner";

interface PropertyData {
  id: string;
  title: string;
  address: string;
  propertyType: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  status: 'active' | 'pending' | 'sold';
  featuredImage: string;
  addedDate: string;
  listingUrl: string;
  videoStatus?: 'none' | 'processing' | 'completed';
  videoUrl?: string;
  videoDuration?: string;
  videoThumbnail?: string;
}

interface VideoData {
  id: string;
  propertyId: string;
  title: string;
  thumbnail: string;
  duration: string;
  createdDate: string;
  status: 'processing' | 'completed' | 'failed';
  videoUrl?: string;
}

interface ImageData {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadDate: string;
  propertyId: string;
  propertyName: string;
  tags: string[];
  status: 'processing' | 'completed' | 'failed';
}

interface PaymentData {
  id: string;
  amount: string;
  date: string;
  status: 'paid' | 'pending' | 'overdue' | 'failed';
  method: string;
  invoiceNumber: string;
  description: string;
}

interface SubscriptionData {
  plan: string;
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  nextBillingDate: string;
  amount: string;
  videosUsed: number;
  videosAvailable: number;
}

const ComprehensiveDashboard = () => {
  const [userData, setUserData] = useState<any>(null);
  const [properties, setProperties] = useState<PropertyData[]>([]);
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [images, setImages] = useState<ImageData[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<PropertyData[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<VideoData[]>([]);
  const [filteredImages, setFilteredImages] = useState<ImageData[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [bedroomFilter, setBedroomFilter] = useState("all");
  const [bathroomFilter, setBathroomFilter] = useState("all");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProperty, setSelectedProperty] = useState<PropertyData | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isImagePreviewOpen, setIsImagePreviewOpen] = useState(false);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const navigate = useNavigate();

  // Mock subscription data
  const subscriptionData: SubscriptionData = {
    plan: "Growth Plan",
    status: "active",
    nextBillingDate: "2025-07-10",
    amount: "£699",
    videosUsed: 2,
    videosAvailable: 4
  };

  // Mock payment history
  const paymentHistory: PaymentData[] = [
    {
      id: "1",
      amount: "£699.00",
      date: "2025-06-10",
      status: "paid",
      method: "Apple Pay",
      invoiceNumber: "INV-2025-06-001",
      description: "Growth Plan - Monthly Subscription"
    },
    {
      id: "2",
      amount: "£699.00",
      date: "2025-05-10",
      status: "paid",
      method: "Credit Card",
      invoiceNumber: "INV-2025-05-001",
      description: "Growth Plan - Monthly Subscription"
    },
    {
      id: "3",
      amount: "£699.00",
      date: "2025-04-10",
      status: "paid",
      method: "Google Pay",
      invoiceNumber: "INV-2025-04-001",
      description: "Growth Plan - Monthly Subscription"
    }
  ];

  // Mock property data
  const mockProperties: PropertyData[] = [
    {
      id: "1",
      title: "Modern 3-Bedroom Apartment",
      address: "123 Oak Street, London",
      propertyType: "Apartment",
      price: 450000,
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 1200,
      status: "active",
      featuredImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      addedDate: "2025-06-01T10:30:00Z",
      listingUrl: "https://example.com/property/123-oak-street",
      videoStatus: "completed",
      videoUrl: "https://example.com/video/property-1",
      videoDuration: "2:30",
      videoThumbnail: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400"
    },
    {
      id: "2",
      title: "Luxury Family House",
      address: "456 Pine Avenue, Manchester",
      propertyType: "House",
      price: 320000,
      bedrooms: 4,
      bathrooms: 3,
      squareFootage: 1800,
      status: "active",
      featuredImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
      addedDate: "2025-05-15T14:20:00Z",
      listingUrl: "https://example.com/property/456-pine-avenue",
      videoStatus: "processing",
      videoDuration: "3:15",
      videoThumbnail: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400"
    },
    {
      id: "3",
      title: "Cozy Studio Flat",
      address: "789 Elm Road, Birmingham",
      propertyType: "Studio",
      price: 180000,
      bedrooms: 1,
      bathrooms: 1,
      squareFootage: 500,
      status: "sold",
      featuredImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
      addedDate: "2025-04-20T09:15:00Z",
      listingUrl: "https://example.com/property/789-elm-road",
      videoStatus: "completed",
      videoUrl: "https://example.com/video/property-3",
      videoDuration: "1:45",
      videoThumbnail: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400"
    },
    {
      id: "4",
      title: "Victorian Townhouse",
      address: "321 Maple Drive, Leeds",
      propertyType: "Townhouse",
      price: 275000,
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 1400,
      status: "pending",
      featuredImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",
      addedDate: "2025-05-28T16:45:00Z",
      listingUrl: "https://example.com/property/321-maple-drive",
      videoStatus: "none"
    },
    {
      id: "5",
      title: "Contemporary Penthouse",
      address: "654 Cedar Court, Liverpool",
      propertyType: "Penthouse",
      price: 650000,
      bedrooms: 2,
      bathrooms: 2,
      squareFootage: 1100,
      status: "active",
      featuredImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      addedDate: "2025-06-05T11:20:00Z",
      listingUrl: "https://example.com/property/654-cedar-court",
      videoStatus: "completed",
      videoUrl: "https://example.com/video/property-5",
      videoDuration: "4:20",
      videoThumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400"
    },
    {
      id: "6",
      title: "Garden Cottage",
      address: "987 Willow Lane, Bristol",
      propertyType: "Cottage",
      price: 195000,
      bedrooms: 2,
      bathrooms: 1,
      squareFootage: 800,
      status: "active",
      featuredImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
      addedDate: "2025-05-10T13:30:00Z",
      listingUrl: "https://example.com/property/987-willow-lane",
      videoStatus: "none"
    }
  ];

  const mockVideos: VideoData[] = [
    {
      id: "v1",
      propertyId: "1",
      title: "Modern 3-Bedroom Apartment Tour",
      thumbnail: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400",
      duration: "2:30",
      createdDate: "2025-06-02T10:30:00Z",
      status: "completed",
      videoUrl: "https://example.com/video/property-1"
    },
    {
      id: "v2",
      propertyId: "2",
      title: "Luxury Family House Walkthrough",
      thumbnail: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400",
      duration: "3:15",
      createdDate: "2025-05-16T14:20:00Z",
      status: "processing"
    },
    {
      id: "v3",
      propertyId: "3",
      title: "Cozy Studio Flat Showcase",
      thumbnail: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400",
      duration: "1:45",
      createdDate: "2025-04-21T09:15:00Z",
      status: "completed",
      videoUrl: "https://example.com/video/property-3"
    },
    {
      id: "v4",
      propertyId: "5",
      title: "Contemporary Penthouse Experience",
      thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400",
      duration: "4:20",
      createdDate: "2025-06-06T11:20:00Z",
      status: "completed",
      videoUrl: "https://example.com/video/property-5"
    }
  ];

  // Mock image data
  const mockImages: ImageData[] = [
    {
      id: "1",
      name: "living-room-main.jpg",
      url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
      size: 2.4,
      type: "image/jpeg",
      uploadDate: "2025-06-01T10:30:00Z",
      propertyId: "1",
      propertyName: "123 Oak Street, London",
      tags: ["living room", "interior", "main"],
      status: "completed"
    },
    {
      id: "2",
      name: "kitchen-modern.jpg",
      url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",
      size: 1.8,
      type: "image/jpeg",
      uploadDate: "2025-06-01T10:35:00Z",
      propertyId: "1",
      propertyName: "123 Oak Street, London",
      tags: ["kitchen", "modern", "appliances"],
      status: "completed"
    },
    {
      id: "3",
      name: "bedroom-master.jpg",
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      size: 3.1,
      type: "image/jpeg",
      uploadDate: "2025-06-01T10:40:00Z",
      propertyId: "1",
      propertyName: "123 Oak Street, London",
      tags: ["bedroom", "master", "spacious"],
      status: "completed"
    },
    {
      id: "4",
      name: "bathroom-luxury.jpg",
      url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800",
      size: 2.7,
      type: "image/jpeg",
      uploadDate: "2025-05-15T14:20:00Z",
      propertyId: "2",
      propertyName: "456 Pine Avenue, Manchester",
      tags: ["bathroom", "luxury", "modern"],
      status: "completed"
    },
    {
      id: "5",
      name: "exterior-front.jpg",
      url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
      size: 4.2,
      type: "image/jpeg",
      uploadDate: "2025-05-15T14:25:00Z",
      propertyId: "2",
      propertyName: "456 Pine Avenue, Manchester",
      tags: ["exterior", "front", "garden"],
      status: "processing"
    },
    {
      id: "6",
      name: "garden-back.jpg",
      url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",
      size: 3.8,
      type: "image/jpeg",
      uploadDate: "2025-05-15T14:30:00Z",
      propertyId: "2",
      propertyName: "456 Pine Avenue, Manchester",
      tags: ["garden", "outdoor", "landscaping"],
      status: "failed"
    }
  ];

  useEffect(() => {
    const authToken = localStorage.getItem('voila_auth_token');
    const userDataStr = localStorage.getItem('voila_user');

    if (!authToken || !userDataStr) {
      navigate('/');
      return;
    }

    const user = JSON.parse(userDataStr);
    setUserData(user);
    setProperties(mockProperties);
    setVideos(mockVideos);
    setImages(mockImages);
    setFilteredProperties(mockProperties);
    setFilteredVideos(mockVideos);
    setFilteredImages(mockImages);
  }, [navigate]);

  // Filter and search functionality for properties
  useEffect(() => {
    let filtered = properties;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.propertyType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(property => property.status === statusFilter);
    }

    // Apply price range filter
    if (priceRange.min) {
      filtered = filtered.filter(property => property.price >= parseInt(priceRange.min));
    }
    if (priceRange.max) {
      filtered = filtered.filter(property => property.price <= parseInt(priceRange.max));
    }

    // Apply bedroom filter
    if (bedroomFilter !== "all") {
      filtered = filtered.filter(property => property.bedrooms >= parseInt(bedroomFilter));
    }

    // Apply bathroom filter
    if (bathroomFilter !== "all") {
      filtered = filtered.filter(property => property.bathrooms >= parseInt(bathroomFilter));
    }

    // Apply property type filter
    if (propertyTypeFilter !== "all") {
      filtered = filtered.filter(property => property.propertyType === propertyTypeFilter);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
        case "oldest":
          return new Date(a.addedDate).getTime() - new Date(b.addedDate).getTime();
        case "price-high":
          return b.price - a.price;
        case "price-low":
          return a.price - b.price;
        case "status":
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

    setFilteredProperties(filtered);
  }, [properties, searchTerm, statusFilter, priceRange, bedroomFilter, bathroomFilter, propertyTypeFilter, sortBy]);

  // Filter videos
  useEffect(() => {
    let filtered = videos;

    if (searchTerm) {
      filtered = filtered.filter(video => 
        video.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
        case "oldest":
          return new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
        default:
          return 0;
      }
    });

    setFilteredVideos(filtered);
  }, [videos, searchTerm, sortBy]);

  // Filter images
  useEffect(() => {
    let filtered = images;

    if (searchTerm) {
      filtered = filtered.filter(image => 
        image.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.propertyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(image => image.status === statusFilter);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
        case "oldest":
          return new Date(a.uploadDate).getTime() - new Date(b.uploadDate).getTime();
        case "name":
          return a.name.localeCompare(b.name);
        case "size":
          return b.size - a.size;
        case "property":
          return a.propertyName.localeCompare(b.propertyName);
        default:
          return 0;
      }
    });

    setFilteredImages(filtered);
  }, [images, searchTerm, statusFilter, sortBy]);

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      sold: 'bg-blue-100 text-blue-800',
      processing: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
      none: 'bg-gray-100 text-gray-800',
      paid: 'bg-green-100 text-green-800',
      overdue: 'bg-red-100 text-red-800',
      cancelled: 'bg-gray-100 text-gray-800',
      past_due: 'bg-red-100 text-red-800',
      trialing: 'bg-blue-100 text-blue-800'
    };

    return (
      <Badge className={variants[status as keyof typeof variants] || 'bg-gray-100 text-gray-800'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'overdue':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatSquareFootage = (sqft: number) => {
    return `${sqft.toLocaleString()} sq ft`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes * 1024 * 1024) / Math.log(k));
    return parseFloat(((bytes * 1024 * 1024) / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handlePropertyView = (property: PropertyData) => {
    setSelectedProperty(property);
    setIsPropertyModalOpen(true);
  };

  const handleVideoPreview = (video: VideoData) => {
    setSelectedVideo(video);
    setIsVideoModalOpen(true);
  };

  const handleImagePreview = (image: ImageData) => {
    setSelectedImage(image);
    setIsImagePreviewOpen(true);
  };

  const handlePropertyAction = (action: string, property: PropertyData) => {
    switch (action) {
      case 'view':
        window.open(property.listingUrl, '_blank');
        break;
      case 'edit':
        toast.info(`Edit property: ${property.title}`);
        break;
      case 'delete':
        toast.info(`Delete property: ${property.title}`);
        break;
      case 'share':
        navigator.clipboard.writeText(property.listingUrl);
        toast.success("Property link copied to clipboard!");
        break;
      default:
        break;
    }
  };

  const handleDownloadImage = (image: ImageData) => {
    toast.success(`Downloading ${image.name}...`);
  };

  const handleShareImage = (image: ImageData) => {
    navigator.clipboard.writeText(image.url);
    toast.success("Image link copied to clipboard!");
  };

  const handleAddProperty = (propertyData: { title: string; url: string }) => {
    const newProperty: PropertyData = {
      id: Date.now().toString(),
      title: propertyData.title,
      address: "New Property Address",
      propertyType: "House",
      price: 250000,
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 1200,
      status: "pending",
      featuredImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      addedDate: new Date().toISOString(),
      listingUrl: propertyData.url,
      videoStatus: "processing"
    };

    setProperties(prev => [newProperty, ...prev]);
    toast.success("Property added successfully! Video processing will begin shortly.");
    setIsAddPropertyOpen(false);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPriceRange({ min: "", max: "" });
    setBedroomFilter("all");
    setBathroomFilter("all");
    setPropertyTypeFilter("all");
    setSortBy("newest");
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  const usagePercentage = (subscriptionData.videosUsed / subscriptionData.videosAvailable) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                  <Crown className="w-8 h-8 text-trueview-green" />
                  Welcome back, {userData.fullName}!
                </h1>
                <p className="text-muted-foreground mt-1">
                  {userData.company ? `${userData.company} • ` : ''}
                  {subscriptionData.plan}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {getStatusBadge(subscriptionData.status)}
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Manage Account
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Subscription Status</CardTitle>
                <Crown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-trueview-green">{subscriptionData.status}</div>
                <p className="text-xs text-muted-foreground">
                  Next billing: {new Date(subscriptionData.nextBillingDate).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Videos This Month</CardTitle>
                <Video className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{subscriptionData.videosAvailable - subscriptionData.videosUsed}</div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-trueview-green h-2 rounded-full" 
                      style={{ width: `${100 - usagePercentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {subscriptionData.videosUsed} of {subscriptionData.videosAvailable} used
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                <Building className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{properties.length}</div>
                <p className="text-xs text-muted-foreground">
                  {properties.filter(p => p.status === 'active').length} active
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Cost</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-trueview-green">{subscriptionData.amount}</div>
                <p className="text-xs text-muted-foreground">per month</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Menu */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button 
                  className="bg-trueview-green text-white hover:bg-trueview-green/90"
                  onClick={() => setIsAddPropertyOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Property
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Videos
                </Button>
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="properties">Properties ({filteredProperties.length})</TabsTrigger>
              <TabsTrigger value="videos">Videos ({filteredVideos.length})</TabsTrigger>
              <TabsTrigger value="images">Images ({filteredImages.length})</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Subscription Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Plan</span>
                      <span className="font-semibold">{subscriptionData.plan}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Status</span>
                      {getStatusBadge(subscriptionData.status)}
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Next Billing</span>
                      <span>{new Date(subscriptionData.nextBillingDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Monthly Cost</span>
                      <span className="font-semibold text-trueview-green">{subscriptionData.amount}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <div className="text-sm">
                        <p className="font-medium">Payment Received</p>
                        <p className="text-muted-foreground">£699.00 - June 10, 2025</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Video className="w-4 h-4 text-blue-500" />
                      <div className="text-sm">
                        <p className="font-medium">Video Completed</p>
                        <p className="text-muted-foreground">456 Pine Avenue - June 8, 2025</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FileImage className="w-4 h-4 text-purple-500" />
                      <div className="text-sm">
                        <p className="font-medium">Images Uploaded</p>
                        <p className="text-muted-foreground">6 new images - June 1, 2025</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Usage Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Videos Used This Month</span>
                        <span className="text-sm font-medium">{subscriptionData.videosUsed}/{subscriptionData.videosAvailable}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-trueview-green h-3 rounded-full" 
                          style={{ width: `${usagePercentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-trueview-green">{videos.filter(v => v.status === 'completed').length}</div>
                        <div className="text-sm text-muted-foreground">Completed Videos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-500">{videos.filter(v => v.status === 'processing').length}</div>
                        <div className="text-sm text-muted-foreground">In Progress</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="properties" className="space-y-6">
              {/* Search and Filter Controls */}
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Search Bar */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search properties by title, address, or type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    {/* Filter Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                        aria-label="Filter by status"
                      >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="sold">Sold</option>
                      </select>

                      <Input
                        placeholder="Min Price"
                        type="number"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                        aria-label="Minimum price filter"
                      />

                      <Input
                        placeholder="Max Price"
                        type="number"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                        aria-label="Maximum price filter"
                      />

                      <select
                        value={bedroomFilter}
                        onChange={(e) => setBedroomFilter(e.target.value)}
                        className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                        aria-label="Filter by number of bedrooms"
                      >
                        <option value="all">Any Beds</option>
                        <option value="1">1+ Beds</option>
                        <option value="2">2+ Beds</option>
                        <option value="3">3+ Beds</option>
                        <option value="4">4+ Beds</option>
                      </select>

                      <select
                        value={bathroomFilter}
                        onChange={(e) => setBathroomFilter(e.target.value)}
                        className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                        aria-label="Filter by number of bathrooms"
                      >
                        <option value="all">Any Baths</option>
                        <option value="1">1+ Baths</option>
                        <option value="2">2+ Baths</option>
                        <option value="3">3+ Baths</option>
                      </select>

                      <select
                        value={propertyTypeFilter}
                        onChange={(e) => setPropertyTypeFilter(e.target.value)}
                        className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                        aria-label="Filter by property type"
                      >
                        <option value="all">All Types</option>
                        <option value="Apartment">Apartment</option>
                        <option value="House">House</option>
                        <option value="Studio">Studio</option>
                        <option value="Townhouse">Townhouse</option>
                        <option value="Penthouse">Penthouse</option>
                        <option value="Cottage">Cottage</option>
                      </select>
                    </div>

                    {/* Sort and View Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                          aria-label="Sort properties"
                        >
                          <option value="newest">Newest First</option>
                          <option value="oldest">Oldest First</option>
                          <option value="price-high">Price: High to Low</option>
                          <option value="price-low">Price: Low to High</option>
                          <option value="status">Status</option>
                        </select>

                        <Button variant="outline" size="sm" onClick={clearFilters}>
                          Clear Filters
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant={viewMode === 'grid' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setViewMode('grid')}
                          aria-label="Grid view"
                        >
                          <Grid className="w-4 h-4" />
                        </Button>
                        <Button
                          variant={viewMode === 'list' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setViewMode('list')}
                          aria-label="List view"
                        >
                          <List className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Properties Grid/List */}
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProperties.map((property) => (
                    <Card key={property.id} className="group hover:shadow-lg transition-all duration-200" style={{ width: '320px', height: '400px' }}>
                      <div className="relative overflow-hidden">
                        <img
                          src={property.featuredImage}
                          alt={property.title}
                          className="w-full h-[180px] object-cover group-hover:scale-105 transition-transform duration-200"
                          style={{ aspectRatio: '16/9' }}
                        />
                        <div className="absolute top-2 left-2">
                          {getStatusBadge(property.status)}
                        </div>
                        <div className="absolute top-2 right-2">
                          {property.videoStatus && property.videoStatus !== 'none' && (
                            <Badge className="bg-purple-100 text-purple-800">
                              <Video className="w-3 h-3 mr-1" />
                              {property.videoStatus}
                            </Badge>
                          )}
                        </div>
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handlePropertyView(property)}
                            aria-label={`View ${property.title}`}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <CardContent className="p-4 flex flex-col justify-between" style={{ height: '220px' }}>
                        <div>
                          <h3 className="font-bold text-lg mb-2 line-clamp-2" style={{ 
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>
                            {property.title}
                          </h3>
                          
                          <div className="flex items-center text-muted-foreground text-sm mb-3">
                            <MapPin className="w-4 h-4 mr-1" />
                            <span className="truncate">{property.address}</span>
                          </div>

                          <div className="text-2xl font-bold text-trueview-green mb-3">
                            {formatPrice(property.price)}
                          </div>

                          <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                            <div className="flex items-center">
                              <Bed className="w-4 h-4 mr-1" />
                              <span>{property.bedrooms}</span>
                            </div>
                            <div className="flex items-center">
                              <Bath className="w-4 h-4 mr-1" />
                              <span>{property.bathrooms}</span>
                            </div>
                            <div className="flex items-center">
                              <Square className="w-4 h-4 mr-1" />
                              <span>{formatSquareFootage(property.squareFootage)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Button 
                            className="w-full bg-trueview-green text-white hover:bg-trueview-green/90"
                            onClick={() => handlePropertyAction('view', property)}
                          >
                            View Property
                          </Button>
                          
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Added {new Date(property.addedDate).toLocaleDateString()}</span>
                            <a 
                              href={property.listingUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center hover:text-trueview-green"
                              aria-label={`Open listing for ${property.title}`}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              Listing
                            </a>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProperties.map((property) => (
                    <Card key={property.id} className="hover:shadow-md transition-shadow duration-200">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={property.featuredImage}
                            alt={property.title}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-bold text-lg truncate">{property.title}</h3>
                              {getStatusBadge(property.status)}
                              {property.videoStatus && property.videoStatus !== 'none' && (
                                <Badge className="bg-purple-100 text-purple-800">
                                  <Video className="w-3 h-3 mr-1" />
                                  {property.videoStatus}
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center text-muted-foreground text-sm mb-2">
                              <MapPin className="w-4 h-4 mr-1" />
                              <span>{property.address}</span>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <Bed className="w-4 h-4 mr-1" />
                                <span>{property.bedrooms} beds</span>
                              </div>
                              <div className="flex items-center">
                                <Bath className="w-4 h-4 mr-1" />
                                <span>{property.bathrooms} baths</span>
                              </div>
                              <div className="flex items-center">
                                <Square className="w-4 h-4 mr-1" />
                                <span>{formatSquareFootage(property.squareFootage)}</span>
                              </div>
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                <span>Added {new Date(property.addedDate).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-trueview-green mb-2">
                              {formatPrice(property.price)}
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handlePropertyView(property)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handlePropertyAction('view', property)}
                              >
                                <ExternalLink className="w-4 h-4 mr-1" />
                                Listing
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {filteredProperties.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No properties found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or filters
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="videos" className="space-y-6">
              {/* Video Gallery Search */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search videos by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                      aria-label="Sort videos"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                    </select>
                  </div>
                </CardContent>
              </Card>

              {/* Video Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredVideos.map((video) => (
                  <Card 
                    key={video.id} 
                    className="group hover:shadow-lg transition-all duration-200 cursor-pointer"
                    onClick={() => handleVideoPreview(video)}
                    onMouseEnter={() => setHoveredVideo(video.id)}
                    onMouseLeave={() => setHoveredVideo(null)}
                  >
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                      
                      {/* Play Button Overlay */}
                      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                        hoveredVideo === video.id ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                          <Play className="w-8 h-8 text-trueview-green ml-1" />
                        </div>
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute bottom-2 right-2">
                        <Badge className="bg-black/70 text-white">
                          {video.duration}
                        </Badge>
                      </div>

                      {/* Status Badge */}
                      <div className="absolute top-2 left-2">
                        {getStatusBadge(video.status)}
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Created {new Date(video.createdDate).toLocaleDateString()}</span>
                        <span>{video.duration}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredVideos.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No videos found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? "Try adjusting your search criteria" : "No property videos available yet"}
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="images" className="space-y-6">
              {/* Image Gallery Controls */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FileImage className="w-5 h-5" />
                      Image Gallery ({filteredImages.length} images)
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                      >
                        <Grid className="w-4 h-4" />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                      >
                        <List className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Search and Filter Controls */}
                  <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          placeholder="Search images by name, property, or tags..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                      >
                        <option value="all">All Status</option>
                        <option value="completed">Completed</option>
                        <option value="processing">Processing</option>
                        <option value="failed">Failed</option>
                      </select>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-3 py-2 border border-input bg-background rounded-md text-sm"
                      >
                        <option value="newest">Upload Date</option>
                        <option value="name">Name</option>
                        <option value="size">File Size</option>
                        <option value="property">Property</option>
                      </select>
                    </div>
                  </div>

                  {/* Image Grid/List View */}
                  {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filteredImages.map((image) => (
                        <Card key={image.id} className="group hover:shadow-lg transition-all duration-200">
                          <div className="relative overflow-hidden rounded-t-lg">
                            <img
                              src={image.url}
                              alt={image.name}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  onClick={() => handleImagePreview(image)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  onClick={() => handleDownloadImage(image)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Download className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                            <div className="absolute top-2 left-2">
                              {getStatusBadge(image.status)}
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-sm truncate">{image.name}</h4>
                            <p className="text-xs text-muted-foreground truncate">{image.propertyName}</p>
                            <div className="flex justify-between items-center mt-2">
                              <span className="text-xs text-muted-foreground">{formatFileSize(image.size)}</span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(image.uploadDate).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {image.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                              {image.tags.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{image.tags.length - 2}
                                </Badge>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {filteredImages.map((image) => (
                        <Card key={image.id} className="hover:shadow-md transition-shadow duration-200">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <img
                                src={image.url}
                                alt={image.name}
                                className="w-16 h-16 object-cover rounded-lg"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold truncate">{image.name}</h4>
                                  {getStatusBadge(image.status)}
                                </div>
                                <p className="text-sm text-muted-foreground truncate">{image.propertyName}</p>
                                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                  <span>{formatFileSize(image.size)}</span>
                                  <span>{image.type}</span>
                                  <span>{new Date(image.uploadDate).toLocaleDateString()}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleImagePreview(image)}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  Preview
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDownloadImage(image)}
                                >
                                  <Download className="w-4 h-4 mr-1" />
                                  Download
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleShareImage(image)}
                                >
                                  <Share className="w-4 h-4 mr-1" />
                                  Share
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {filteredImages.length === 0 && (
                    <div className="text-center py-12">
                      <FileImage className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No images found</h3>
                      <p className="text-muted-foreground">
                        {searchTerm || statusFilter !== "all" 
                          ? "Try adjusting your search or filter criteria"
                          : "Upload some images to get started"
                        }
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payments" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {paymentHistory.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          {getStatusIcon(payment.status)}
                          <div>
                            <p className="font-medium">{payment.description}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{payment.invoiceNumber}</span>
                              <span>{payment.method}</span>
                              <span>{new Date(payment.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg">{payment.amount}</p>
                          {getStatusBadge(payment.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Profile Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <div className="flex items-center gap-3 mt-1">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span>{userData.fullName}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <div className="flex items-center gap-3 mt-1">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{userData.email}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Phone</label>
                      <div className="flex items-center gap-3 mt-1">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{userData.phone}</span>
                      </div>
                    </div>
                    {userData.company && (
                      <div>
                        <label className="text-sm font-medium">Company</label>
                        <div className="flex items-center gap-3 mt-1">
                          <Building className="w-4 h-4 text-muted-foreground" />
                          <span>{userData.company}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="pt-4">
                    <Button variant="outline" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Property Details Modal */}
      <Dialog open={isPropertyModalOpen} onOpenChange={setIsPropertyModalOpen}>
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedProperty?.title}</span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => selectedProperty && handlePropertyAction('share', selectedProperty)}
                >
                  <Share className="w-4 h-4 mr-1" />
                  Share
                </Button>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          {selectedProperty && (
            <div className="space-y-6">
              <div className="relative">
                <img
                  src={selectedProperty.featuredImage}
                  alt={selectedProperty.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="absolute top-4 left-4">
                  {getStatusBadge(selectedProperty.status)}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">{selectedProperty.title}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-muted-foreground" />
                      <span>{selectedProperty.address}</span>
                    </div>
                    <div className="text-3xl font-bold text-trueview-green">
                      {formatPrice(selectedProperty.price)}
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center">
                        <Bed className="w-5 h-5 mr-2 text-muted-foreground" />
                        <span>{selectedProperty.bedrooms} Bedrooms</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-5 h-5 mr-2 text-muted-foreground" />
                        <span>{selectedProperty.bathrooms} Bathrooms</span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Square className="w-5 h-5 mr-2 text-muted-foreground" />
                      <span>{formatSquareFootage(selectedProperty.squareFootage)}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Property Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Property Type:</span>
                      <span>{selectedProperty.propertyType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      {getStatusBadge(selectedProperty.status)}
                    </div>
                    <div className="flex justify-between">
                      <span>Added:</span>
                      <span>{new Date(selectedProperty.addedDate).toLocaleDateString()}</span>
                    </div>
                    {selectedProperty.videoStatus && selectedProperty.videoStatus !== 'none' && (
                      <div className="flex justify-between">
                        <span>Video Status:</span>
                        {getStatusBadge(selectedProperty.videoStatus)}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-6 space-y-2">
                    <Button 
                      className="w-full bg-trueview-green text-white hover:bg-trueview-green/90"
                      onClick={() => handlePropertyAction('view', selectedProperty)}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Full Listing
                    </Button>
                    {selectedProperty.videoStatus === 'completed' && (
                      <Button variant="outline" className="w-full">
                        <Play className="w-4 h-4 mr-2" />
                        Watch Property Video
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Video Preview Modal */}
      <Dialog open={isVideoModalOpen} onOpenChange={setIsVideoModalOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedVideo?.title}</span>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button size="sm" variant="outline">
                  <Share className="w-4 h-4 mr-1" />
                  Share
                </Button>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          {selectedVideo && (
            <div className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden">
                <img
                  src={selectedVideo.thumbnail}
                  alt={selectedVideo.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
                    <Play className="w-10 h-10 text-trueview-green ml-1" />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <label className="font-medium">Duration</label>
                  <p className="text-muted-foreground">{selectedVideo.duration}</p>
                </div>
                <div>
                  <label className="font-medium">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedVideo.status)}</div>
                </div>
                <div>
                  <label className="font-medium">Created</label>
                  <p className="text-muted-foreground">
                    {new Date(selectedVideo.createdDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="font-medium">Property</label>
                  <p className="text-muted-foreground">
                    {properties.find(p => p.id === selectedVideo.propertyId)?.title || 'Unknown'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Image Preview Modal */}
      <Dialog open={isImagePreviewOpen} onOpenChange={setIsImagePreviewOpen}>
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedImage?.name}</span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => selectedImage && handleDownloadImage(selectedImage)}
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => selectedImage && handleShareImage(selectedImage)}
                >
                  <Share className="w-4 h-4 mr-1" />
                  Share
                </Button>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          {selectedImage && (
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.name}
                  className="w-full max-h-96 object-contain rounded-lg"
                />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <label className="font-medium">Property</label>
                  <p className="text-muted-foreground">{selectedImage.propertyName}</p>
                </div>
                <div>
                  <label className="font-medium">File Size</label>
                  <p className="text-muted-foreground">{formatFileSize(selectedImage.size)}</p>
                </div>
                <div>
                  <label className="font-medium">Upload Date</label>
                  <p className="text-muted-foreground">
                    {new Date(selectedImage.uploadDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="font-medium">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedImage.status)}</div>
                </div>
              </div>
              
              <div>
                <label className="font-medium">Tags</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedImage.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Property Modal */}
      <AddPropertyModal
        isOpen={isAddPropertyOpen}
        onClose={() => setIsAddPropertyOpen(false)}
        onSubmit={handleAddProperty}
      />
    </div>
  );
};

export default ComprehensiveDashboard;