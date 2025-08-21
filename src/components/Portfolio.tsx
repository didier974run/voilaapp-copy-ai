import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const videoExamples = [
    {
      id: "T4zqr3ucZFk",
      title: "Luxury Property Tour",
      description: "Professional cinematic walkthrough"
    },
    {
      id: "S_YO7nQh7Do", 
      title: "Modern Home Showcase",
      description: "AI-powered video production"
    },
    {
      id: "6Ts20SEFmSI",
      title: "Estate Video Tour",
      description: "Premium property presentation"
    }
  ];

  return (
    <section className="py-20" id="portfolio">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Portfolio <span className="bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent">Showcase</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how Voila AI transforms ordinary property photos into extraordinary cinematic experiences.
          </p>
        </div>

        {/* Video Examples Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">
              Watch Our <span className="text-trueview-green">AI-Generated</span> Property Videos
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real examples of properties transformed into stunning cinematic tours using our AI technology
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {videoExamples.map((video, index) => (
              <Card key={index} className="group overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
                <div className="relative overflow-hidden">
                  <div className="aspect-video">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={`https://www.youtube.com/embed/${video.id}`}
                      frameBorder="0" 
                      allowFullScreen
                      className="rounded-t-lg"
                      title={video.title}
                    />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold mb-2">{video.title}</h4>
                  <p className="text-muted-foreground text-sm mb-4">{video.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm bg-trueview-green/10 text-trueview-green px-3 py-1 rounded-full">
                      AI Generated
                    </span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank')}
                    >
                      Watch Full Video
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-trueview-green text-trueview-green hover:bg-trueview-green hover:text-white"
          >
            View Full Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;