
import { useState, useEffect, useRef, useCallback } from 'react';
import { emotionApi } from '@/services/api';
import { toast } from 'sonner';

interface EmotionLog {
  emotion: string;
  timestamp: string;
  intensity?: number;
}

interface UseEmotionDetectionProps {
  gameId: string;
  isGameActive: boolean;
  captureInterval?: number;
  onEmotionDetected?: (emotion: string, intensity?: number) => void;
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
  const [isProcessing, setIsProcessing] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Available emotions for detection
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
  }, [isGameActive]);
  
  // Poll for emotion results from backend
  const fetchEmotionResults = useCallback(async () => {
    if (!isDetecting || isProcessing) return;
    
    try {
      setIsProcessing(true);
      const { emotion, intensity } = await emotionApi.getResults(gameId);
      
      if (emotion && intensity) {
        setCurrentEmotion(emotion);
        setEmotionIntensity(intensity);
        
        const log: EmotionLog = {
          emotion,
          timestamp: new Date().toISOString(),
          intensity
        };
        
        setEmotionLog(prev => [...prev, log]);
        
        if (onEmotionDetected) {
          onEmotionDetected(emotion, intensity);
        }
        
        // Save significant emotions to backend
        if (intensity > 60) {
          const { user } = await import('@/context/AuthContext').then(m => m.useAuth());
          if (user && user.role === 'child') {
            await emotionApi.saveEmotion({
              emotion,
              intensity,
              timestamp: new Date().toISOString(),
              gameId,
              childId: user.id
            });
          }
        }
      }
    } catch (error) {
      console.error('Error fetching emotion results:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [gameId, isDetecting, isProcessing, onEmotionDetected]);
  
  // Start emotion detection
  const startDetection = useCallback(async () => {
    try {
      // Request access to webcam
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setHasWebcamPermission(true);
        setIsDetecting(true);
        
        // Call backend to start detection
        const { user } = await import('@/context/AuthContext').then(m => m.useAuth());
        if (user && user.role === 'child') {
          await emotionApi.startDetection(gameId, user.id);
          toast.success('Emotion detection started!');
          
          // Start polling for results
          intervalRef.current = setInterval(() => {
            fetchEmotionResults();
          }, captureInterval);
        }
      }
    } catch (error) {
      console.error('Error accessing webcam:', error);
      setHasWebcamPermission(false);
      toast.error('Could not access webcam. Please check permissions.');
    }
  }, [captureInterval, fetchEmotionResults, gameId]);
  
  // Stop emotion detection
  const stopDetection = useCallback(async () => {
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
    
    try {
      await emotionApi.stopDetection();
      toast.info('Emotion detection stopped.');
    } catch (error) {
      console.error('Error stopping detection:', error);
    }
  }, []);
  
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
