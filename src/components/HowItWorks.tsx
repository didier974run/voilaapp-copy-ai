import { Upload, Youtube, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const HowItWorks = () => {
  const steps = [{
    icon: Upload,
    title: "Provide Website Link",
    description: "Simply provide a link to your real estate website where the property photos are located. No need to upload anything!",
    step: "01"
  }, {
    icon: Youtube,
    title: "AI Processing",
    description: "Our advanced AI technology transforms your static images into smooth, cinematic video tours with professional transitions and effects.",
    step: "02"
  }, {
    icon: Star,
    title: "Receive Video",
    description: "Share your stunning video tours across all platforms. Watch as engagement soars and leads convert at unprecedented rates.",
    step: "03"
  }];
  return <section className="py-20 bg-muted/30" id="features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How <span className="bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent">Voila</span> Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your property listings in three simple steps. No technical expertise required.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => <Card key={index} className="relative border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-12 h-12 bg-gradient-to-r from-trueview-green to-trueview-purple rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {step.step}
                  </div>
                </div>
                
                <div className="mt-8 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-trueview-green/20 to-trueview-purple/20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-trueview-green" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>)}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-trueview-green/10 to-trueview-purple/10 px-6 py-3 rounded-full">
            <span className="text-sm font-medium text-trueview-green">⚡</span>
            <span className="text-sm font-medium">Average processing time: 24-48 hours</span>
          </div>
        </div>
      </div>
    </section>;
};
export default HowItWorks;