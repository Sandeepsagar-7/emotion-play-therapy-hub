
import { useState, useEffect, useRef, useCallback } from 'react';

interface EmotionLog {
  emotion: string;
  timestamp: string;
  intensity?: number;
}

interface UseEmotionDetectionProps {
  gameId: string;
  isGameActive: boolean;
  captureInterval?: number;
  onEmotionDetected?: (emotion: string) => void;
}

/**
 * A hook that manages webcam access and emotion detection
 */
export function useEmotionDetection({
  gameId,
  isGameActive,
  captureInterval = 3000,
  onEmotionDetected
}: UseEmotionDetectionProps) {
  const [isDetecting, setIsDetecting] = useState(false);
  const [hasWebcamPermission, setHasWebcamPermission] = useState<boolean | null>(null);
  const [emotionLog, setEmotionLog] = useState<EmotionLog[]>([]);
  const [currentEmotion, setCurrentEmotion] = useState<string | null>(null);
  const [emotionIntensity, setEmotionIntensity] = useState<number>(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Available emotions for demo
  const emotions = ['joy', 'sadness', 'anger', 'surprise', 'fear', 'neutral', 'focus', 'confusion', 'excitement'];
  
  // Start detection when game becomes active
  useEffect(() => {
    if (isGameActive && !isDetecting) {
      startDetection();
    } else if (!isGameActive && isDetecting) {
      stopDetection();
    }
    
    return () => {
      // Clean up on unmount
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isGameActive, isDetecting]);
  
  // Function to capture and analyze emotion
  const captureEmotionFrame = useCallback(() => {
    if (!videoRef.current || !isDetecting) return;
    
    // In a real implementation, this would take a snapshot of the video
    // and send it to a backend API for emotion analysis
    
    // For demo purposes, we'll generate random emotions
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    const randomIntensity = Math.floor(Math.random() * 100);
    
    setCurrentEmotion(randomEmotion);
    setEmotionIntensity(randomIntensity);
    
    // Only log significant emotions (high intensity)
    if (randomIntensity > 70) {
      const log: EmotionLog = {
        emotion: randomEmotion,
        timestamp: new Date().toISOString(),
        intensity: randomIntensity
      };
      
      setEmotionLog(prev => [...prev, log]);
      
      if (onEmotionDetected) {
        onEmotionDetected(randomEmotion);
      }
      
      // In a real app, we would send this to the backend
      console.log(`Emotion detected: ${randomEmotion} (${randomIntensity}%) - Game: ${gameId}`);
      
      // This API endpoint would save the emotion to the database
      // fetch('/api/emotion/save', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({
      //     gameId,
      //     emotion: randomEmotion,
      //     intensity: randomIntensity,
      //     timestamp: new Date().toISOString()
      //   })
      // });
    }
  }, [emotions, isDetecting, gameId, onEmotionDetected]);
  
  // Start emotion detection
  const startDetection = async () => {
    try {
      // Request access to webcam
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setHasWebcamPermission(true);
        setIsDetecting(true);
        
        // Start capturing emotions at regular intervals
        intervalRef.current = setInterval(() => {
          captureEmotionFrame();
        }, captureInterval);
        
        // In a real app, this would call the backend API
        // fetch('/api/start_detection', {
        //   method: 'GET'
        // });
        
        console.log(`Started emotion detection for game: ${gameId}`);
      }
    } catch (error) {
      console.error('Error accessing webcam:', error);
      setHasWebcamPermission(false);
    }
  };
  
  // Stop emotion detection
  const stopDetection = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsDetecting(false);
    setCurrentEmotion(null);
    setEmotionIntensity(0);
    
    // In a real app, this would call the backend API
    // fetch('/api/stop_detection', {
    //   method: 'GET'
    // });
    
    console.log(`Stopped emotion detection for game: ${gameId}`);
  };
  
  // Get emoji for emotion
  const getEmotionEmoji = (emotion: string) => {
    switch (emotion) {
      case 'joy': return '😀';
      case 'sadness': return '😢';
      case 'anger': return '😠';
      case 'surprise': return '😮';
      case 'fear': return '😨';
      case 'focus': return '🧐';
      case 'confusion': return '😕';
      case 'excitement': return '😃';
      case 'neutral': return '😐';
      default: return '❓';
    }
  };
  
  // Get color for emotion visualization
  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'joy': return 'bg-yellow-400';
      case 'sadness': return 'bg-blue-400';
      case 'anger': return 'bg-red-400';
      case 'surprise': return 'bg-purple-400';
      case 'fear': return 'bg-indigo-400';
      case 'focus': return 'bg-green-700';
      case 'confusion': return 'bg-orange-400';
      case 'excitement': return 'bg-pink-400';
      case 'neutral': return 'bg-gray-400';
      default: return 'bg-gray-300';
    }
  };
  
  return {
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
  };
}

export default useEmotionDetection;
