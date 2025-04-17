
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Smile, Camera, CameraOff, BarChart } from 'lucide-react';
import { toast } from 'sonner';

interface EmotionDetectorProps {
  onEmotionDetected: (emotion: string) => void;
  gameId: string;
}

const EmotionDetector: React.FC<EmotionDetectorProps> = ({
  onEmotionDetected,
  gameId
}) => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<string | null>(null);
  const [emotionIntensity, setEmotionIntensity] = useState(0);
  const [hasWebcamPermission, setHasWebcamPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Emotions we can detect
  const emotions = ['joy', 'sadness', 'anger', 'surprise', 'fear', 'neutral'];
  
  // Mock detection - in a real app this would connect to a backend service
  useEffect(() => {
    let detectionInterval: NodeJS.Timeout;
    
    if (isDetecting) {
      detectionInterval = setInterval(() => {
        // Generate random emotion for demo purposes
        const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
        const randomIntensity = Math.floor(Math.random() * 100);
        
        setCurrentEmotion(randomEmotion);
        setEmotionIntensity(randomIntensity);
        
        // Only send significant emotions to the game
        if (randomIntensity > 70) {
          onEmotionDetected(randomEmotion);
        }
      }, 3000);
    }
    
    return () => {
      if (detectionInterval) clearInterval(detectionInterval);
    };
  }, [isDetecting, onEmotionDetected, emotions]);
  
  const startDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setHasWebcamPermission(true);
        setIsDetecting(true);
        toast.success('Emotion detection started!');
        
        // In a real app, this would call the backend API
        console.log('Starting emotion detection for game:', gameId);
      }
    } catch (error) {
      console.error('Error accessing webcam:', error);
      setHasWebcamPermission(false);
      toast.error('Could not access webcam. Please check permissions.');
    }
  };
  
  const stopDetection = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsDetecting(false);
    setCurrentEmotion(null);
    setEmotionIntensity(0);
    toast('Emotion detection stopped.');
    
    // In a real app, this would call the backend API
    console.log('Stopping emotion detection for game:', gameId);
  };
  
  const getEmotionEmoji = (emotion: string) => {
    switch (emotion) {
      case 'joy': return '😀';
      case 'sadness': return '😢';
      case 'anger': return '😠';
      case 'surprise': return '😮';
      case 'fear': return '😨';
      case 'neutral': return '😐';
      default: return '❓';
    }
  };
  
  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'joy': return 'bg-yellow-400';
      case 'sadness': return 'bg-blue-400';
      case 'anger': return 'bg-red-400';
      case 'surprise': return 'bg-purple-400';
      case 'fear': return 'bg-indigo-400';
      case 'neutral': return 'bg-gray-400';
      default: return 'bg-gray-300';
    }
  };
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full overflow-hidden rounded-lg bg-black mb-4 aspect-video">
        {isDetecting ? (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover"
            />
            {currentEmotion && (
              <div className="absolute top-2 right-2 bg-white bg-opacity-70 p-2 rounded-lg">
                <div className="text-2xl">{getEmotionEmoji(currentEmotion)}</div>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-900">
            <Camera className="h-12 w-12 text-gray-400" />
          </div>
        )}
      </div>
      
      {currentEmotion && (
        <div className="w-full mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium capitalize">{currentEmotion}</span>
            <span className="text-sm">{emotionIntensity}%</span>
          </div>
          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${getEmotionColor(currentEmotion)}`} 
              style={{ width: `${emotionIntensity}%` }}
            />
          </div>
        </div>
      )}
      
      <div className="flex gap-2 w-full">
        {isDetecting ? (
          <Button 
            onClick={stopDetection} 
            variant="destructive"
            className="w-full flex items-center gap-2"
          >
            <CameraOff className="h-4 w-4" /> Stop Detection
          </Button>
        ) : (
          <Button 
            onClick={startDetection}
            className="w-full flex items-center gap-2"
          >
            <Smile className="h-4 w-4" /> Start Detection
          </Button>
        )}
      </div>
      
      {hasWebcamPermission === false && (
        <div className="mt-4 text-sm text-red-500">
          Camera access denied. Please enable camera permissions in your browser settings.
        </div>
      )}
      
      <div className="mt-4 text-sm text-gray-500">
        <p className="flex items-center gap-1">
          <BarChart className="h-3 w-3" /> Detection is simulated in this demo
        </p>
      </div>
    </div>
  );
};

export default EmotionDetector;
