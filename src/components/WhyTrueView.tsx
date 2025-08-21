import { TrendingUp, Film, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const WhyTrueView = () => {
  const reasons = [{
    icon: TrendingUp,
    title: "Sell Faster, Attract More Buyers",
    description: "Listings with video get up to 58% more views and 403% more inquiries, helping your property stand out and sell sooner.",
    stats: ["58% more views", "403% more inquiries"]
  }, {
    icon: Film,
    title: "Professional Quality Without the Crew",
    description: "Get cinematic property videos without expensive filming days — AI does the heavy lifting.",
    highlight: "AI does the heavy lifting"
  }, {
    icon: DollarSign,
    title: "Look Like a Pro, Without the Pro Price",
    description: "TrueView makes your listings look premium — building trust and excitement — starting from just £200 per video.",
    price: "starting from just £200 per video"
  }];
  return <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-trueview-green rounded-full mb-6">
            <span className="text-2xl">✓</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why <span className="bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent">Voila?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three powerful reasons to upgrade your listings with AI video:
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => <Card key={index} className="relative border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group text-center">
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-trueview-green/20 to-trueview-purple/20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <reason.icon className="w-8 h-8 text-trueview-green" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-4">{reason.title}</h3>
                <p className="text-muted-foreground mb-4">{reason.description}</p>
                
                {reason.stats && <div className="flex flex-col gap-2">
                    {reason.stats.map((stat, statIndex) => <div key={statIndex} className="inline-flex items-center justify-center">
                        <span className="text-sm font-medium text-trueview-green bg-trueview-green/10 px-3 py-1 rounded-full">
                          {stat}
                        </span>
                      </div>)}
                  </div>}
                
                {reason.highlight && <div className="mt-4">
                    <span className="text-sm font-medium text-trueview-purple bg-trueview-purple/10 px-3 py-1 rounded-full">
                      {reason.highlight}
                    </span>
                  </div>}
                
                {reason.price && <div className="mt-4">
                    <span className="text-sm font-medium text-trueview-green bg-trueview-green/10 px-3 py-1 rounded-full">
                      {reason.price}
                    </span>
                  </div>}
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
export default WhyTrueView;