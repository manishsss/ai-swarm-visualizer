
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Node } from '../types';

interface NodeCanvasProps {
  isPaused: boolean;
  initialNodeCount: number;
  onNodePing?: () => void;
}

const REGIONS = ['North America', 'Europe', 'Asia', 'South America', 'Africa', 'Oceania'];
const COLORS = {
    active: '#00FFC6',
    idle: '#00A37A',
    connecting: '#FFFFFF'
};

const createNode = (id: number, width: number, height: number): Node => {
    return {
        id,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1.5,
        color: COLORS.idle,
        status: 'idle',
        region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
        lastJob: `Sync #${Math.floor(Math.random() * 100)}`,
    };
};

const NodeCanvas: React.FC<NodeCanvasProps> = ({ isPaused, initialNodeCount, onNodePing }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);
  const animationFrameId = useRef<number | null>(null);

  const draw = useCallback((ctx: CanvasRenderingContext2D, nodesToDraw: Node[], currentHoveredNode: Node | null) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const connectDistance = Math.min(ctx.canvas.width, ctx.canvas.height) / 8;
    const now = Date.now();

    nodesToDraw.forEach((node, i) => {
        // Draw connections
        for (let j = i + 1; j < nodesToDraw.length; j++) {
            const otherNode = nodesToDraw[j];
            const dist = Math.hypot(node.x - otherNode.x, node.y - otherNode.y);
            if (dist < connectDistance) {
                ctx.beginPath();
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(otherNode.x, otherNode.y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 - (dist / connectDistance) * 0.5})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    });

    nodesToDraw.forEach(node => {
        ctx.save();
        let currentRadius = node.radius;

        // Ping effect
        if (node.pingTime) {
            const pingProgress = (now - node.pingTime) / 500;
            if (pingProgress < 1) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius + pingProgress * 20, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(0, 255, 198, ${1 - pingProgress})`;
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        }

        // Pulse effect
        if (node.pulseTime) {
            const pulseProgress = (now - node.pulseTime) / 1000;
            if (pulseProgress < 1) {
                const pulseAmount = Math.sin(pulseProgress * Math.PI);
                currentRadius += pulseAmount * 2;
            }
        }
        
        // Hover effect
        if (currentHoveredNode?.id === node.id) {
            currentRadius *= 1.8;
            ctx.shadowColor = node.color;
            ctx.shadowBlur = 15;
        } else if (node.status === 'active') {
            ctx.shadowColor = node.color;
            ctx.shadowBlur = 10;
        }
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
        ctx.restore();
    });

    if (currentHoveredNode) {
        const text = `Node #${currentHoveredNode.id} — ${currentHoveredNode.status} — Ping OK`;
        ctx.font = '12px "JetBrains Mono"';
        const textMetrics = ctx.measureText(text);
        const padding = 8;
        const boxWidth = textMetrics.width + padding * 2;
        const boxHeight = 12 + padding * 2;
        let boxX = currentHoveredNode.x + 15;
        let boxY = currentHoveredNode.y - boxHeight / 2;

        if (boxX + boxWidth > ctx.canvas.width) boxX = currentHoveredNode.x - boxWidth - 15;
        if (boxY < 0) boxY = 0;
        if (boxY + boxHeight > ctx.canvas.height) boxY = ctx.canvas.height - boxHeight;

        ctx.fillStyle = 'rgba(10, 15, 13, 0.9)';
        ctx.strokeStyle = '#00FFC6';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 4);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = '#E0E0E0';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, boxX + padding, boxY + boxHeight / 2);
    }
  }, []);

  const update = useCallback((nodesToUpdate: Node[], canvas: HTMLCanvasElement) => {
    const now = Date.now();
    return nodesToUpdate.map(node => {
        let { x, y, vx, vy, status, color, pulseTime, pingTime } = node;
        x += vx;
        y += vy;

        if (x < 0 || x > canvas.width) vx = -vx;
        if (y < 0 || y > canvas.height) vy = -vy;
        
        if (Math.random() < 0.001) {
            status = 'active';
            color = COLORS.active;
        } else if (status === 'active' && Math.random() < 0.05) {
            status = 'idle';
            color = COLORS.idle;
        }

        if (!pulseTime && Math.random() < 0.001) {
            pulseTime = now;
        } else if (pulseTime && now - pulseTime > 1000) {
            pulseTime = undefined;
        }

        if (pingTime && now - pingTime > 500) {
            pingTime = undefined;
        }

        return { ...node, x, y, vx, vy, status, color, pulseTime, pingTime };
    });
  }, []);

  // Effect for handling node count changes from props
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0) return;

    const currentCount = nodesRef.current.length;
    const targetCount = Math.min(initialNodeCount, 300);

    if (targetCount > currentCount) {
        const newNodes = [...nodesRef.current];
        for (let i = currentCount; i < targetCount; i++) {
            newNodes.push(createNode(i, canvas.width, canvas.height));
        }
        nodesRef.current = newNodes;
    } else if (targetCount < currentCount) {
        nodesRef.current = nodesRef.current.slice(0, targetCount);
    }
  }, [initialNodeCount]);

  // Effect for mouse and click event listeners
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const handleMouseMove = (event: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        
        let foundNode = null;
        // Iterate backwards to find the topmost node
        for (let i = nodesRef.current.length - 1; i >= 0; i--) {
            const node = nodesRef.current[i];
            const dist = Math.hypot(node.x - mouseX, node.y - mouseY);
            if (dist < node.radius + 5) {
                foundNode = node;
                break;
            }
        }
        
        setHoveredNode(foundNode);
        canvas.style.cursor = foundNode ? 'pointer' : 'default';
    };

    const handleClick = (event: MouseEvent) => {
        if (hoveredNode) {
            onNodePing?.();
            const newNodes = nodesRef.current.map(n =>
                n.id === hoveredNode.id ? { ...n, pingTime: Date.now() } : n
            );
            nodesRef.current = newNodes;
        }
    };
    
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('click', handleClick);

    return () => {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('click', handleClick);
    };
  }, [hoveredNode, onNodePing]);

  // Main effect for canvas setup and animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (!canvas || !ctx) return;
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    
    // Initial setup
    resizeCanvas();
    if (nodesRef.current.length === 0) {
        const initialNodes = [];
        const count = Math.min(initialNodeCount, 300);
        for (let i = 0; i < count; i++) {
            initialNodes.push(createNode(i, canvas.width, canvas.height));
        }
        nodesRef.current = initialNodes;
    }

    window.addEventListener('resize', resizeCanvas);

    const render = () => {
        if (!isPaused) {
            nodesRef.current = update(nodesRef.current, canvas);
        }
        draw(ctx, nodesRef.current, hoveredNode);
        animationFrameId.current = requestAnimationFrame(render);
    };
    
    render();

    return () => {
        window.removeEventListener('resize', resizeCanvas);
        if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
        }
    };
  }, [draw, update, isPaused, initialNodeCount, hoveredNode]);


  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full" />;
};

export default NodeCanvas;
