import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Video, Music, Mic, Upload, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import Header from '@/components/Header';
import { createVideoOrder, VideoOrderData } from '@/lib/videoOrders';

interface CreateVideoFormData {
  property_url: string;
  music_type: string;
  voiceover: boolean;
  branding_asset?: FileList;
}

const CreateVideo = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<CreateVideoFormData>({
    defaultValues: {
      music_type: 'Let AI Choose',
      voiceover: false
    }
  });

  const musicType = watch('music_type');
  const voiceover = watch('voiceover');

  const musicOptions = [
    { value: 'Let AI Choose', label: '🤖 Let AI Choose (Recommended)' },
    { value: 'Cinematic', label: '🎬 Cinematic' },
    { value: 'Chill', label: '😌 Chill' },
    { value: 'Upbeat', label: '⚡ Upbeat' }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type (images only)
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file (PNG, JPG, etc.)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      
      setUploadedFile(file);
      toast.success('Logo uploaded successfully!');
    }
  };

  const onSubmit = async (data: CreateVideoFormData) => {
    setIsSubmitting(true);
    
    try {
      // Prepare order data
      const orderData: VideoOrderData = {
        property_url: data.property_url,
        music_type: data.music_type,
        voiceover: data.voiceover,
        branding_asset: uploadedFile ? uploadedFile.name : undefined
      };

      // Create the video order
      await createVideoOrder(orderData);
      
      toast.success('Video order submitted successfully! 🎉');
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Error creating video order:', error);
      toast.error(error.message || 'Failed to submit video order');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Back Button */}
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-trueview-green to-trueview-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Create Your Video</h1>
              <p className="text-muted-foreground">
                Tell us about your property and we'll create a stunning video for you
              </p>
            </div>

            {/* Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-trueview-green" />
                  Video Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Property URL */}
                  <div>
                    <Label htmlFor="property_url" className="text-base font-medium">
                      Property Listing URL *
                    </Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Paste the link to your property listing (Rightmove, Zoopla, etc.)
                    </p>
                    <Input
                      id="property_url"
                      type="url"
                      placeholder="https://www.rightmove.co.uk/properties/..."
                      {...register('property_url', { 
                        required: 'Property URL is required',
                        pattern: {
                          value: /^https?:\/\/.+/,
                          message: 'Please enter a valid URL'
                        }
                      })}
                      className="h-12"
                    />
                    {errors.property_url && (
                      <p className="text-sm text-red-500 mt-1">{errors.property_url.message}</p>
                    )}
                  </div>

                  {/* Music Type */}
                  <div>
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Music className="w-4 h-4" />
                      Music Style (Optional)
                    </Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Choose the mood for your video's background music
                    </p>
                    <Select value={musicType} onValueChange={(value) => setValue('music_type', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {musicOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Voiceover */}
                  <div>
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Mic className="w-4 h-4" />
                      AI Voiceover (Optional)
                    </Label>
                    <div className="flex items-center space-x-3 mt-2">
                      <Checkbox
                        id="voiceover"
                        checked={voiceover}
                        onCheckedChange={(checked) => setValue('voiceover', !!checked)}
                      />
                      <Label htmlFor="voiceover" className="text-sm">
                        Add professional AI voiceover to describe the property
                      </Label>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Our AI will create a natural-sounding narration based on your property details
                    </p>
                  </div>

                  {/* Branding Upload */}
                  <div>
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Agent Branding/Logo (Optional)
                    </Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload your logo or branding to include in the video
                    </p>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-trueview-green/50 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="branding-upload"
                      />
                      <Label htmlFor="branding-upload" className="cursor-pointer">
                        {uploadedFile ? (
                          <div className="space-y-2">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                              <Upload className="w-6 h-6 text-green-600" />
                            </div>
                            <p className="font-medium text-green-600">{uploadedFile.name}</p>
                            <p className="text-xs text-muted-foreground">Click to change</p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
                              <Upload className="w-6 h-6 text-muted-foreground" />
                            </div>
                            <p className="font-medium">Click to upload logo</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
                          </div>
                        )}
                      </Label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-gradient-to-r from-trueview-green to-trueview-purple text-white text-lg font-semibold"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Submitting Order...
                        </>
                      ) : (
                        <>
                          <Video className="w-5 h-5 mr-2" />
                          Order Video
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Info Box */}
                  <div className="bg-trueview-green/10 border border-trueview-green/20 rounded-lg p-4">
                    <h4 className="font-semibold text-trueview-green mb-2">What happens next?</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Your order will be processed within 24-48 hours</li>
                      <li>• You'll receive email updates on the progress</li>
                      <li>• The finished video will be available in your dashboard</li>
                      <li>• You can download and share your video anywhere</li>
                    </ul>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateVideo;