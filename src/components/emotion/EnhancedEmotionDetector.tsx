
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, CameraOff, BarChart } from 'lucide-react';
import { toast } from 'sonner';
import useEmotionDetection from '@/hooks/useEmotionDetection';

interface EmotionDetectorProps {
  gameId: string;
  isGameActive?: boolean;
  onEmotionDetected?: (emotion: string, intensity?: number) => void;
  autoStart?: boolean;
  showControls?: boolean;
  className?: string;
}

const EnhancedEmotionDetector: React.FC<EmotionDetectorProps> = ({
  gameId,
  isGameActive = true,
  onEmotionDetected,
  autoStart = true,
  showControls = false,
  className = ''
}) => {
  const {
    videoRef,
    isDetecting,
    hasWebcamPermission,
    emotionLog,
    currentEmotion,
    emotionIntensity,
    startDetection,
    stopDetection,
    getEmotionEmoji,
    getEmotionColor
  } = useEmotionDetection({
    gameId,
    isGameActive,
    onEmotionDetected: (emotion, intensity) => {
      if (onEmotionDetected) {
        onEmotionDetected(emotion, intensity);
      }
    }
  });
  
  useEffect(() => {
    if (autoStart && isGameActive && !isDetecting) {
      startDetection();
      toast.success('Emotion detection started automatically', { id: 'emotion-start' });
    } else if (!isGameActive && isDetecting) {
      stopDetection();
      toast.info('Emotion detection stopped', { id: 'emotion-stop' });
    }
  }, [isGameActive, isDetecting, autoStart, startDetection, stopDetection]);
  
  const handleStartDetection = () => {
    startDetection();
    toast.success('Emotion detection started!');
  };
  
  const handleStopDetection = () => {
    stopDetection();
    toast('Emotion detection stopped.');
  };
  
  return (
    <div className={`flex flex-col items-center ${className} font-lexend`}>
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
      
      {showControls && (
        <div className="flex gap-2 w-full">
          {isDetecting ? (
            <Button 
              onClick={handleStopDetection}
              variant="destructive"
              className="w-full flex items-center gap-2 font-lexend"
            >
              <CameraOff className="h-4 w-4" /> Stop Detection
            </Button>
          ) : (
            <Button 
              onClick={handleStartDetection}
              className="w-full flex items-center gap-2 font-lexend"
            >
              <Camera className="h-4 w-4" /> Start Detection
            </Button>
          )}
        </div>
      )}
      
      {hasWebcamPermission === false && (
        <div className="mt-4 text-sm text-red-500 font-lexend">
          Camera access denied. Please enable camera permissions in your browser settings.
        </div>
      )}
      
      <div className="mt-4 w-full">
        <h3 className="font-medium mb-2 font-lexend">Recent Emotions:</h3>
        <div className="max-h-40 overflow-y-auto space-y-2">
          {emotionLog.slice().reverse().map((log, index) => (
            <div key={index} className="text-sm bg-therapy-gray rounded p-2 font-lexend">
              <span className={`inline-block px-2 py-1 rounded-full text-xs text-white mr-2 ${getEmotionColor(log.emotion)}`}>
                {getEmotionEmoji(log.emotion)}
              </span>
              <span className="capitalize font-medium">{log.emotion}</span>
              <span className="text-xs text-gray-500 ml-2">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-4 text-sm text-gray-500 font-lexend">
        <p className="flex items-center gap-1">
          <BarChart className="h-3 w-3" /> Emotion detection helps adjust game difficulty
        </p>
      </div>
    </div>
  );
};

export default EnhancedEmotionDetector;
