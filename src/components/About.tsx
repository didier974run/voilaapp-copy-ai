import { Building, Shield, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const About = () => {
  const missionValues = [{
    icon: Shield,
    title: "Accessibility",
    description: "Making professional property videos affordable for all real estate professionals, not just luxury listings."
  }, {
    icon: Building,
    title: "Innovation",
    description: "Continuously improving our AI technology to deliver the highest quality property videos possible."
  }, {
    icon: Zap,
    title: "Empowerment",
    description: "Giving real estate professionals the tools they need to compete effectively in today's digital marketplace."
  }];
  return <section id="about" className="py-20">
      {/* About Us Hero Section */}
      <div className="gradient-hero py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Us
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90">Voila  is revolutionizing property marketing with AI-powered video creation. Learn about our mission, our team, and our innovative approach.</p>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>Voila was founded with a simple mission: to make professional property videos accessible to every real estate agent and property owner.</p>
                <p>
                  We recognized that while property videos dramatically increase engagement and sales, traditional videography services were prohibitively expensive for most listings. By leveraging cutting-edge AI technology, we've created a solution that transforms ordinary property photos into stunning videos at a fraction of the cost.
                </p>
                <p>
                  Since our launch, we've helped thousands of real estate professionals enhance their listings with professional-quality videos, leading to faster sales and higher engagement rates.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 rounded-3xl overflow-hidden">
                <img src="/lovable-uploads/79307aa8-92b1-4d5a-b8d6-ee714e3a4af7.png" alt="Real estate agent collaborating with AI technology" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              To democratize property video marketing through innovative AI technology
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionValues.map((value, index) => <Card key={index} className="text-center border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-trueview-green/20 to-trueview-purple/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-trueview-green" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </div>
    </section>;
};
export default About;