import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from '@/components/ui/sonner';
import Header from '@/components/Header';
import { supabase } from '@/lib/supabase';

const AdminVideoUpload = () => {
  const [formData, setFormData] = useState({
    order_id: '',
    video_url: '',
    thumbnail_url: '',
    duration_seconds: '',
    file_size_mb: ''
  });
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      // Get the current user's access token
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      if (!accessToken) {
        toast.error('You must be logged in as admin to upload.');
        setUploading(false);
        return;
      }

      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/upload-completed-video`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          order_id: formData.order_id,
          video_url: formData.video_url,
          thumbnail_url: formData.thumbnail_url || null,
          duration_seconds: formData.duration_seconds ? parseInt(formData.duration_seconds) : null,
          file_size_mb: formData.file_size_mb ? parseFloat(formData.file_size_mb) : null,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Video uploaded successfully!');
        setFormData({
          order_id: '',
          video_url: '',
          thumbnail_url: '',
          duration_seconds: '',
          file_size_mb: ''
        });
      } else {
        toast.error(result.error || 'Failed to upload video');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload video');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Completed Video
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="order_id">Order ID *</Label>
                    <Input
                      id="order_id"
                      value={formData.order_id}
                      onChange={(e) => setFormData({ ...formData, order_id: e.target.value })}
                      placeholder="Enter the video order ID"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="video_url">Video URL *</Label>
                    <Input
                      id="video_url"
                      value={formData.video_url}
                      onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                      placeholder="https://example.com/video.mp4"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="thumbnail_url">Thumbnail URL (Optional)</Label>
                    <Input
                      id="thumbnail_url"
                      value={formData.thumbnail_url}
                      onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                      placeholder="https://example.com/thumbnail.jpg"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="duration_seconds">Duration (seconds)</Label>
                      <Input
                        id="duration_seconds"
                        type="number"
                        value={formData.duration_seconds}
                        onChange={(e) => setFormData({ ...formData, duration_seconds: e.target.value })}
                        placeholder="90"
                      />
                    </div>

                    <div>
                      <Label htmlFor="file_size_mb">File Size (MB)</Label>
                      <Input
                        id="file_size_mb"
                        type="number"
                        step="0.1"
                        value={formData.file_size_mb}
                        onChange={(e) => setFormData({ ...formData, file_size_mb: e.target.value })}
                        placeholder="15.5"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={uploading}
                    className="w-full bg-trueview-green text-white hover:bg-trueview-green/90"
                  >
                    {uploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Video
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Instructions:</h3>
                  <ol className="text-sm text-blue-700 space-y-1">
                    <li>1. Upload your video to a cloud storage service (Google Drive, Dropbox, etc.)</li>
                    <li>2. Get the direct download link</li>
                    <li>3. Find the order ID from your video orders list</li>
                    <li>4. Fill in the details and upload</li>
                    <li>5. The client will receive an email notification</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVideoUpload; 