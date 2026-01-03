import React, { useRef, useEffect, useState } from 'react';
import { CameraIcon, CloseIcon } from '../icons';

interface CameraCaptureModalProps {
    onClose: () => void;
    onCapture: (dataUrl: string) => void;
}

const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({ onClose, onCapture }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let mediaStream: MediaStream;

        const startCamera = async () => {
            try {
                mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
                setStream(mediaStream);
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                setError("Could not access the camera. Please ensure permissions are granted.");
            }
        };

        startCamera();

        return () => {
            // Cleanup: stop the camera stream when component unmounts
            if (mediaStream) {
                mediaStream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleCapture = () => {
        if (!videoRef.current || !canvasRef.current) return;

        const video = videoRef.current;
        const canvas = canvasRef.current;

        // Set canvas dimensions to match the video feed
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Draw the current video frame onto the canvas
        const context = canvas.getContext('2d');
        context?.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Convert canvas content to a base64 data URL
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
            <div className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">Capture Photo</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <CloseIcon />
                    </button>
                </div>
                <div className="p-4 relative">
                    {error ? (
                        <div className="aspect-video bg-black flex items-center justify-center text-red-400 p-4 rounded-lg">
                            <p>{error}</p>
                        </div>
                    ) : (
                        <video ref={videoRef} autoPlay playsInline className="w-full h-auto rounded-lg" />
                    )}
                    <canvas ref={canvasRef} className="hidden" />
                </div>
                <div className="p-4 bg-gray-900 flex justify-center">
                    <button 
                        onClick={handleCapture} 
                        disabled={!stream || !!error}
                        className="p-4 bg-mess-orange rounded-full text-white hover:bg-opacity-90 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                        aria-label="Capture photo"
                    >
                        <CameraIcon className="w-8 h-8" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CameraCaptureModal;