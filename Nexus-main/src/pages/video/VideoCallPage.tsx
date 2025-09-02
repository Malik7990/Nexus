import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VideoCall from '../../components/video/VideoCall';

interface CallDetails {
  id: string;
  title: string;
  participantName: string;
  participantRole: string;
}

// Mock data for calls
const mockCalls: Record<string, CallDetails> = {
  '1': {
    id: '1',
    title: 'Investment Discussion',
    participantName: 'John Smith',
    participantRole: 'Investor',
  },
  '2': {
    id: '2',
    title: 'Pitch Review',
    participantName: 'Sarah Johnson',
    participantRole: 'Entrepreneur',
  },
  '3': {
    id: '3',
    title: 'Follow-up Meeting',
    participantName: 'Michael Brown',
    participantRole: 'Investor',
  },
};

const VideoCallPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [callDetails, setCallDetails] = useState<CallDetails | null>(null);
  const [isConnecting, setIsConnecting] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call to get call details
    const fetchCallDetails = () => {
      setTimeout(() => {
        if (id && mockCalls[id]) {
          setCallDetails(mockCalls[id]);
          setIsConnecting(false);
        } else {
          setError('Call not found or has ended');
          setIsConnecting(false);
        }
      }, 1500); // Simulate network delay
    };

    fetchCallDetails();
  }, [id]);

  const handleEndCall = () => {
    // In a real app, this would disconnect from the call
    navigate('/video');
  };

  if (isConnecting) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold mb-4">Connecting to call...</h2>
          <div className="animate-pulse flex space-x-4">
            <div className="rounded-full bg-gray-300 h-12 w-12"></div>
            <div className="flex-1 space-y-4 py-1">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold mb-4 text-red-600">Error</h2>
          <p className="mb-4">{error}</p>
          <button
            onClick={() => navigate('/video')}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
          >
            Back to Video Calls
          </button>
        </div>
      </div>
    );
  }

  if (!callDetails) {
    return null;
  }

  return (
    <div className="p-6 h-full">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">{callDetails.title}</h1>
        <p className="text-gray-600">
          Call with {callDetails.participantName} ({callDetails.participantRole})
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4 h-[calc(100vh-200px)]">
        <VideoCall
          callId={callDetails.id}
          participantName={callDetails.participantName}
          onEndCall={handleEndCall}
        />
      </div>
    </div>
  );
};

export default VideoCallPage;