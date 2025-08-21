
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Home, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SellSmarter = () => {
  const forSellersArticles = [
    {
      category: "Market Insights",
      readTime: "5 min read",
      title: "Why Listings with Video Sell 68% Faster",
      description: "Backed by stats, this builds urgency and trust. Discover the data-driven reasons why video listings outperform traditional photo-only...",
      categoryColor: "bg-green-100 text-green-800"
    },
    {
      category: "Property Marketing",
      readTime: "4 min read", 
      title: "How to Make Your Property Stand Out Online — Without a Renovation",
      description: "Position your video service as the smart alternative. Transform your listing's appeal without spending thousands on renovations.",
      categoryColor: "bg-blue-100 text-blue-800"
    },
    {
      category: "Buyer Psychology",
      readTime: "6 min read",
      title: "The Psychology of Buyers: Why Video Creates Emotional...",
      description: "Subtle selling + storytelling. Understand the psychological triggers that make video so effective in real estate marketing.",
      categoryColor: "bg-purple-100 text-purple-800"
    },
    {
      category: "Process Guide",
      readTime: "7 min read",
      title: "From Listing Link to Cinematic Tour: How Our Process Works",
      description: "SEO and explainer content in one. A detailed look at how we transform your property photos into professional video content.",
      categoryColor: "bg-orange-100 text-orange-800"
    },
    {
      category: "Creative Tips",
      readTime: "5 min read",
      title: "What Music Says About Your Home: Choosing the Right...",
      description: "Fun + showcases customization options. Discover how the right music can enhance your property's appeal and attract the right...",
      categoryColor: "bg-pink-100 text-pink-800"
    }
  ];

  const forProfessionalsArticles = [
    {
      category: "Industry Trends",
      readTime: "8 min read",
      title: "AI Is Changing Real Estate Video — Here's How to Stay Ahead",
      description: "Thought leadership piece. Explore how artificial intelligence is revolutionizing property marketing and what it means for re...",
      categoryColor: "bg-indigo-100 text-indigo-800"
    },
    {
      category: "Strategy",
      readTime: "6 min read",
      title: "Why Every Agent Needs a Video Strategy in 2025",
      description: "Strategic, agent-focused, and timely. The essential guide to building a competitive video marketing strategy for real estate...",
      categoryColor: "bg-teal-100 text-teal-800"
    },
    {
      category: "Case Studies",
      readTime: "9 min read",
      title: "The ROI of Property Video Marketing: Case Studies & Insights",
      description: "Great for trust-building and B2B pitching. Real data and case studies showing the financial impact of video marketing in real estate.",
      categoryColor: "bg-red-100 text-red-800"
    },
    {
      category: "Business Growth",
      readTime: "7 min read",
      title: "How to Win More Listings with Cinematic Video",
      description: "Shows how agents benefit directly. Practical strategies for using video capabilities to secure more listings and impress potential...",
      categoryColor: "bg-yellow-100 text-yellow-800"
    },
    {
      category: "Best Practices",
      readTime: "6 min read",
      title: "5 Mistakes to Avoid in DIY Property Videos",
      description: "Educates while showing the value of your service. Common pitfalls in amateur property videos and why professional solutions matter.",
      categoryColor: "bg-gray-100 text-gray-800"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="gradient-hero pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Sell Smarter
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90 mb-8">
              Expert insights, proven strategies, and data-driven advice to help you sell properties faster and for more money.
            </p>
          </div>
        </div>
      </section>

      {/* For Sellers Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Home className="w-8 h-8 text-trueview-green" />
              <h2 className="text-4xl md:text-5xl font-bold">
                For Sellers (Homeowners & Landlords)
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Essential insights to maximize your property's appeal and sale price
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {forSellersArticles.map((article, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className={article.categoryColor}>
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-trueview-green transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {article.description}
                  </p>
                  <Button variant="ghost" className="text-trueview-green hover:text-trueview-green hover:bg-trueview-green/10 p-0">
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* For Real Estate Professionals Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <TrendingUp className="w-8 h-8 text-trueview-purple" />
              <h2 className="text-4xl md:text-5xl font-bold">
                For Real Estate Professionals
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic insights and industry trends for agents and agencies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {forProfessionalsArticles.map((article, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className={article.categoryColor}>
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-trueview-purple transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {article.description}
                  </p>
                  <Button variant="ghost" className="text-trueview-purple hover:text-trueview-purple hover:bg-trueview-purple/10 p-0">
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Sell Smarter?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Transform your property marketing with professional AI-powered videos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-trueview-green to-trueview-purple text-white">
              View Pricing Plans
            </Button>
            <Button size="lg" variant="outline">
              See Examples
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SellSmarter;
