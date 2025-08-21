import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import { SignupForm } from '@/components/auth/SignupForm';

const Signup = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto">
            {/* Back to Home */}
            <div className="mb-6">
              <Link 
                to="/" 
                className="inline-flex items-center text-sm text-muted-foreground hover:text-trueview-green transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </div>

            <SignupForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;