
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Therapist form state
  const [therapistEmail, setTherapistEmail] = useState('');
  const [therapistPassword, setTherapistPassword] = useState('');
  
  // Child form state
  const [childName, setChildName] = useState('');
  const [childPassword, setChildPassword] = useState('');
  
  const handleTherapistLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(therapistEmail, therapistPassword, 'therapist');
      toast.success('Login successful!');
      navigate('/therapist');
    } catch (error) {
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleChildLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(childName, childPassword, 'child');
      toast.success('Login successful!');
      navigate('/child');
    } catch (error) {
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="space-y-2">
          <div className="flex justify-center mb-4">
            <span className="text-3xl font-bubblegum text-therapy-vibrant-purple">
              EmotionPlay <span className="text-therapy-vibrant-blue">Login</span>
            </span>
          </div>
          <CardDescription>
            Select your role and enter your login details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="therapist">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="therapist">Therapist</TabsTrigger>
              <TabsTrigger value="child">Child</TabsTrigger>
            </TabsList>
            
            <TabsContent value="therapist">
              <form onSubmit={handleTherapistLogin} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="therapist-email">Email</Label>
                  <Input 
                    id="therapist-email" 
                    type="email"
                    placeholder="therapist@example.com" 
                    value={therapistEmail}
                    onChange={(e) => setTherapistEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="therapist-password">Password</Label>
                  <div className="relative">
                    <Input 
                      id="therapist-password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="********" 
                      value={therapistPassword}
                      onChange={(e) => setTherapistPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="child">
              <form onSubmit={handleChildLogin} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="child-name">Name</Label>
                  <Input 
                    id="child-name" 
                    placeholder="Your name" 
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="child-password">Password</Label>
                  <div className="relative">
                    <Input 
                      id="child-password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="********" 
                      value={childPassword}
                      onChange={(e) => setChildPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-therapy-vibrant-purple to-therapy-vibrant-blue" 
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <div className="text-xs text-center text-gray-500 mt-4">
            <p>Demo credentials:</p>
            <p>Therapist: therapist@example.com / password</p>
            <p>Child: Alex / alex (or) Jamie / jamie</p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginForm;
