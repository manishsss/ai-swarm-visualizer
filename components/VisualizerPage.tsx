
import React, { useState, useEffect, useCallback, useRef } from 'react';
import NodeCanvas from './NodeCanvas';
import { Page } from '../types';

interface VisualizerPageProps {
  onNavigate: (page: Page) => void;
}

const ControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className = '' }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm bg-gray-800/80 text-gray-300 font-semibold rounded-md border border-gray-700 hover:bg-gray-700 hover:border-[#00FFC6] hover:text-[#00FFC6] transition-all duration-200 ${className}`}>
        {children}
    </button>
);

const VisualizerPage: React.FC<VisualizerPageProps> = ({ onNavigate }) => {
  const [isPaused, setIsPaused] = useState(false);
  const [nodeCount, setNodeCount] = useState(126);
  const [jobsCompleted, setJobsCompleted] = useState(42);
  const [resetKey, setResetKey] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [networkStatus, setNetworkStatus] = useState('Stable ✅');
  const [pingMessage, setPingMessage] = useState<string | null>(null);
  
  const simulationIntervalRef = useRef<number | null>(null);
  const statusIndexRef = useRef(0);
  const networkStatuses = ['Stable ✅', 'Syncing ⚙️', 'High Load ⚡'];

  useEffect(() => {
    const popupTimer = setTimeout(() => {
      setShowPopup(true);
    }, 30000);

    return () => clearTimeout(popupTimer);
  }, [resetKey]);
  
  useEffect(() => {
    if (!isPaused) {
        simulationIntervalRef.current = window.setInterval(() => {
            setJobsCompleted(prev => prev + Math.floor(Math.random() * 3) + 1);
            setNodeCount(prev => {
                const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
                return Math.max(50, prev + change); // Keep a minimum number of nodes
            });
            setNetworkStatus(() => {
                statusIndexRef.current = (statusIndexRef.current + 1) % networkStatuses.length;
                return networkStatuses[statusIndexRef.current];
            });
        }, 2000);
    } else {
        if (simulationIntervalRef.current) {
            clearInterval(simulationIntervalRef.current);
        }
    }
    return () => {
        if (simulationIntervalRef.current) {
            clearInterval(simulationIntervalRef.current);
        }
    };
  }, [isPaused, resetKey]);


  const addNodes = useCallback(() => {
    setNodeCount(count => count + 10);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused(p => !p);
  }, []);
  
  const handleNodePing = useCallback(() => {
    setPingMessage('Ping Successful');
    setTimeout(() => {
      setPingMessage(null);
    }, 2000);
  }, []);

  const reset = useCallback(() => {
    setNodeCount(126);
    setJobsCompleted(42);
    setNetworkStatus('Stable ✅');
    setIsPaused(false);
    setResetKey(key => key + 1);
    setShowPopup(false);
  }, []);
  
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <NodeCanvas key={resetKey} isPaused={isPaused} initialNodeCount={nodeCount} onNodePing={handleNodePing} />
      
      <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 bg-gray-900/70 backdrop-blur-sm p-4 rounded-lg border border-gray-700 shadow-lg flex flex-col gap-3">
        <h3 className="text-sm font-bold text-white text-center mb-1">🌍 AI Swarm Control</h3>
        <div className="flex gap-2">
            <ControlButton onClick={addNodes}>Add 10 Nodes</ControlButton>
            <ControlButton onClick={togglePause}>{isPaused ? 'Resume' : 'Pause'}</ControlButton>
            <ControlButton onClick={reset}>Reset</ControlButton>
        </div>
      </div>
      
      <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-gray-900/70 backdrop-blur-sm px-6 py-2 rounded-full border border-gray-700 shadow-lg text-xs md:text-sm text-gray-300 flex gap-4 md:gap-8 items-center">
        <span>Active Nodes: <span className="text-[#00FFC6] font-bold">{nodeCount}</span></span>
        <span>Jobs Completed: <span className="text-[#00FFC6] font-bold">{jobsCompleted}</span></span>
        <span>Network Sync: <span className="text-green-400 font-bold">{networkStatus}</span></span>
        {pingMessage && <span className="text-cyan-400 font-bold animate-pulse transition-opacity duration-300">{pingMessage}</span>}
      </div>

      {showPopup && (
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-20 transition-opacity duration-500" onClick={() => setShowPopup(false)}>
            <div className="bg-[#0c1411] border border-[#00FFC6]/30 rounded-xl p-8 max-w-lg text-center shadow-[0_0_30px_#00FFC640]" onClick={e => e.stopPropagation()}>
                <h2 className="text-3xl font-bold font-space-mono text-white mb-4">✨ That’s how Gensyn works.</h2>
                <p className="text-gray-300 mb-6">
                    Thousands of small nodes, owned by people like you, connect to train AI models — verified by cryptography.
                    <br/><br/>
                    It’s decentralized. It’s fair. It’s the future of AI compute.
                </p>
                <button onClick={() => onNavigate(Page.Learn)} className="btn-primary font-space-mono text-sm">
                    Learn How Gensyn Makes This Real →
                </button>
            </div>
        </div>
      )}

    </div>
  );
};

export default VisualizerPage;
