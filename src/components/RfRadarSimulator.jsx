import React, { useState, useEffect, useRef } from 'react';
import { Radio, Activity, Move } from 'lucide-react';

const WALL_MATERIALS = [
  { id: 'drywall', name: 'Drywall (10cm)', attenuation: 4, speed: 'Fast', penetration: '96%' },
  { id: 'brick', name: 'Hollow Brick (20cm)', attenuation: 11, speed: 'Medium', penetration: '84%' },
  { id: 'concrete', name: 'Reinforced Concrete (25cm)', attenuation: 24, speed: 'Challenging', penetration: '62%' }
];

export default function RfRadarSimulator() {
  const [wallType, setWallType] = useState('drywall');
  const [targetPos, setTargetPos] = useState({ x: 220, y: 160 });
  const [isDragging, setIsDragging] = useState(false);
  const [targetActivity, setTargetActivity] = useState('breathing'); // 'breathing', 'walking', 'still'

  const roomCanvasRef = useRef(null);
  const waveformCanvasRef = useRef(null);

  // Transmitter and Receiver coordinates in the simulated coordinate system (canvas 520 x 320)
  const tx = { x: 80, y: 80 };   // WiFi Access Point (TX)
  const rx = { x: 80, y: 240 };  // Android device running Sigmap (RX)
  const wallX = 170;             // Wall separating left corridor from right room

  // Current wall specs
  const selectedWall = WALL_MATERIALS.find(w => w.id === wallType) || WALL_MATERIALS[0];

  // Calculate live RF metrics based on target position and wall attenuation
  const distTxTarget = Math.hypot(targetPos.x - tx.x, targetPos.y - tx.y);
  const distTargetRx = Math.hypot(rx.x - targetPos.x, rx.y - targetPos.y);
  const totalPath = (distTxTarget + distTargetRx) * 0.05; // meters scale

  const baseAttenuation = selectedWall.attenuation;
  const signalStrength = Math.max(12, Math.round(92 - baseAttenuation - totalPath * 4));
  const confidence = Math.min(99.4, Math.max(72.0, (100 - baseAttenuation * 1.1 + (targetActivity === 'walking' ? 4 : 0)))).toFixed(1);
  const npuLatency = (13.4 + (baseAttenuation * 0.04)).toFixed(1);
  const breathingRate = (15.2 + Math.sin(Date.now() / 2000) * 1.8).toFixed(1);

  // Handle Dragging Target
  const handlePointerDown = (e) => {
    const rect = roomCanvasRef.current.getBoundingClientRect();
    const scaleX = roomCanvasRef.current.width / rect.width;
    const scaleY = roomCanvasRef.current.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    if (x > wallX) {
      setTargetPos({ x: Math.max(wallX + 25, Math.min(485, x)), y: Math.max(30, Math.min(290, y)) });
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const rect = roomCanvasRef.current.getBoundingClientRect();
    const scaleX = roomCanvasRef.current.width / rect.width;
    const scaleY = roomCanvasRef.current.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    setTargetPos({
      x: Math.max(wallX + 25, Math.min(485, x)),
      y: Math.max(30, Math.min(290, y))
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Render Room and RF Wave propagation
  useEffect(() => {
    const canvas = roomCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const draw = () => {
      t += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Grid (Editorial Dark hairline)
      ctx.strokeStyle = '#23241f';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 24) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 24) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Room Zone Labels
      ctx.font = '10px "Space Mono", monospace';
      ctx.fillStyle = '#7c7c6f';
      ctx.fillText('ZONE A: SENSOR CORRIDOR', 20, 24);
      ctx.fillText('ZONE B: ISOLATED ROOM (NO CAMERAS)', wallX + 20, 24);

      // The Wall
      ctx.fillStyle = wallType === 'concrete' ? '#2c2d29' : wallType === 'brick' ? '#2f241c' : '#1f2620';
      ctx.fillRect(wallX - 6, 36, 12, canvas.height - 50);
      ctx.strokeStyle = wallType === 'concrete' ? '#7c7c6f' : wallType === 'brick' ? '#ff8709' : '#0ae448';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(wallX - 6, 36, 12, canvas.height - 50);

      // Wall texture/dashes
      ctx.fillStyle = 'rgba(255, 252, 225, 0.07)';
      for (let y = 44; y < canvas.height - 50; y += 14) {
        ctx.fillRect(wallX - 4, y, 8, 4);
      }

      // Wall Label
      ctx.save();
      ctx.translate(wallX - 10, canvas.height / 2 + 35);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = '#7c7c6f';
      ctx.fillText(`OBSTACLE: ${selectedWall.name.toUpperCase()}`, 0, 0);
      ctx.restore();

      // RF Wave Rings from TX (WiFi AP)
      const maxRadius = 140;
      const wavePhase = (t * 20) % 30;
      for (let r = wavePhase; r < maxRadius; r += 30) {
        ctx.beginPath();
        ctx.arc(tx.x, tx.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 135, 9, ${Math.max(0, 0.42 - r / maxRadius)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Multipath Direct Line (LOS through wall)
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(255, 135, 9, 0.2)';
      ctx.beginPath();
      ctx.moveTo(tx.x, tx.y);
      ctx.lineTo(rx.x, rx.y);
      ctx.stroke();

      // Multipath Reflection Ray 1: TX -> Target (Through Wall)
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = 'rgba(255, 135, 9, 0.65)';
      ctx.beginPath();
      ctx.moveTo(tx.x, tx.y);
      ctx.lineTo(targetPos.x, targetPos.y);
      ctx.stroke();

      // Multipath Reflection Ray 2: Target -> RX (Through Wall)
      ctx.strokeStyle = 'rgba(10, 228, 72, 0.65)';
      ctx.beginPath();
      ctx.moveTo(targetPos.x, targetPos.y);
      ctx.lineTo(rx.x, rx.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Dynamic Chest Micro-Motion (Breathing oscillation)
      const breathAmp = targetActivity === 'walking' ? 6 : targetActivity === 'still' ? 0.8 : Math.sin(t * 3) * 2.5;

      // Draw Target (Human Subject in Room)
      const targetRadius = 13 + breathAmp;
      const targetGrad = ctx.createRadialGradient(targetPos.x, targetPos.y, 2, targetPos.x, targetPos.y, targetRadius + 14);
      targetGrad.addColorStop(0, '#0ae448');
      targetGrad.addColorStop(0.5, 'rgba(10, 228, 72, 0.22)');
      targetGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = targetGrad;
      ctx.beginPath();
      ctx.arc(targetPos.x, targetPos.y, targetRadius + 14, 0, Math.PI * 2);
      ctx.fill();

      // Target Core Body
      ctx.fillStyle = '#0ae448';
      ctx.beginPath();
      ctx.arc(targetPos.x, targetPos.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fffce1';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Target Coordinate Label
      ctx.fillStyle = '#fffce1';
      ctx.font = '10px "Space Mono", monospace';
      ctx.fillText(`HUMAN [${((targetPos.x - wallX) * 0.05).toFixed(1)}m, ${(targetPos.y * 0.05).toFixed(1)}m]`, targetPos.x - 40, targetPos.y - 20);

      // Draw TX (WiFi 6 AP)
      ctx.fillStyle = '#ff8709';
      ctx.beginPath();
      ctx.arc(tx.x, tx.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffce1';
      ctx.font = '9px "Space Mono", monospace';
      ctx.fillText('TX (5GHz AP)', tx.x - 28, tx.y - 14);

      // Draw RX (Sigmap Mobile Android Unit)
      ctx.fillStyle = '#191919';
      ctx.fillRect(rx.x - 7, rx.y - 10, 14, 20);
      ctx.strokeStyle = '#0ae448';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx.x - 7, rx.y - 10, 14, 20);
      ctx.fillStyle = '#fffce1';
      ctx.fillText('RX (SIGMAP)', rx.x - 26, rx.y + 24);

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animId);
  }, [wallType, targetPos, targetActivity, selectedWall]);

  // CSI Subcarrier Waveform Stream
  useEffect(() => {
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let tick = 0;
    const stream = Array.from({ length: 60 }, () => 0);

    const renderWave = () => {
      tick++;
      const baseFreq = targetActivity === 'walking' ? 0.35 : targetActivity === 'still' ? 0.03 : 0.08;
      const amp = targetActivity === 'still' ? 8 : 26;
      const noise = (Math.random() - 0.5) * (selectedWall.attenuation * 0.12);
      const val = Math.sin(tick * baseFreq) * amp + Math.cos(tick * 0.18) * (amp * 0.45) + noise;

      stream.push(val);
      if (stream.length > 70) stream.shift();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Waveform
      ctx.strokeStyle = '#0ae448';
      ctx.lineWidth = 1.8;
      ctx.beginPath();

      const stepX = canvas.width / (stream.length - 1);
      const centerY = canvas.height / 2;

      for (let i = 0; i < stream.length; i++) {
        const x = i * stepX;
        const y = centerY + stream[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Zero-crossing dashed center line
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(255, 252, 225, 0.18)';
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(canvas.width, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      animId = requestAnimationFrame(renderWave);
    };

    renderWave();
    return () => cancelAnimationFrame(animId);
  }, [targetActivity, selectedWall]);

  return (
    <div className="bg-[#191919] border border-[#42433d] rounded-lg p-6 lg:p-8 relative overflow-hidden">
      {/* Header with Eyebrow, Title and Live Status */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#42433d]">
        <div>
          <h3 className="font-bold text-subheading text-[#fffce1]">
            Passive RF Through-Wall Sensing
          </h3>
          <p className="text-sm sm:text-base text-[#7c7c6f] mt-1.5">
            Drag the subject in Zone B to observe real-time Channel State Information (CSI) phase variations.
          </p>
        </div>

        {/* Live Status Pill */}
        <div className="flex items-center gap-3 self-start md:self-auto bg-[#0e100f] border border-[#42433d] px-4 py-2 rounded-[100px]">
          <span className="w-2 h-2 rounded-full bg-[#0ae448] animate-pulse"></span>
          <div className="text-left font-mono">
            <div className="text-[10px] text-[#7c7c6f] uppercase leading-none">Target Status</div>
            <div className="text-xs font-bold text-[#0ae448] tracking-wide mt-1">HUMAN LOCALIZED ({confidence}%)</div>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Floorplan Canvas (Left 7 cols) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative rounded-lg border border-[#42433d] overflow-hidden bg-[#0e100f] cursor-crosshair">
            <canvas
              ref={roomCanvasRef}
              width={520}
              height={320}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-auto block select-none touch-none"
            />
            {/* Overlay hint */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-[100px] bg-[#0e100f]/90 text-[11px] font-mono text-[#7c7c6f] pointer-events-none border border-[#42433d]">
              <Move size={12} className="text-[#ff8709]" />
              <span>Drag target in Zone B</span>
            </div>
          </div>

          {/* Wall Material Selector Controls */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#7c7c6f] uppercase mr-1">Barrier Material:</span>
            {WALL_MATERIALS.map((wall) => (
              <button
                key={wall.id}
                onClick={() => setWallType(wall.id)}
                className={`px-4 py-1.5 rounded-[100px] text-xs font-mono transition-[border-color,background-color,color,transform] duration-150 border active:scale-[0.97] ${
                  wallType === wall.id
                    ? 'border-[#ff8709] text-[#ff8709] bg-[#ff8709]/10 font-bold'
                    : 'bg-[#0e100f] border-[#42433d] text-[#7c7c6f] hover:border-[#fffce1] hover:text-[#fffce1]'
                }`}
              >
                {wall.name}
              </button>
            ))}
          </div>
        </div>

        {/* Live Telemetry & Waveform Panel (Right 5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Real-time CSI Waveform Canvas */}
          <div className="bg-[#0e100f] p-4 rounded-lg border border-[#42433d]">
            <div className="flex items-center justify-between text-xs font-mono text-[#7c7c6f] mb-2">
              <span className="flex items-center gap-1.5 text-[#0ae448]">
                <Activity size={13} />
                <span>CSI Phase Disturbance (56 Subcarriers)</span>
              </span>
              <span className="text-[10px] text-[#7c7c6f]">100 Hz</span>
            </div>
            <canvas
              ref={waveformCanvasRef}
              width={340}
              height={90}
              className="w-full h-20 block rounded-lg bg-[#191919]"
            />
          </div>

          {/* Telemetry Metrics Grid */}
          <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
            <div className="p-3.5 rounded-lg bg-[#0e100f] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">RF Signal Path</div>
              <div className="font-bold text-[#fffce1] text-sm mt-0.5">{totalPath.toFixed(2)} meters</div>
              <div className="text-[10px] text-[#ff8709] mt-0.5">SNR: {signalStrength} dB</div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0e100f] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">NPU Latency</div>
              <div className="font-bold text-[#ff8709] text-sm mt-0.5">{npuLatency} ms</div>
              <div className="text-[10px] text-[#7c7c6f] mt-0.5">Snapdragon NNAPI</div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0e100f] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">Chest Micro-Doppler</div>
              <div className="font-bold text-[#0ae448] text-sm mt-0.5">{breathingRate} BPM</div>
              <div className="text-[10px] text-[#7c7c6f] mt-0.5">Periodic Vital Pulse</div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0e100f] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">Detection Confidence</div>
              <div className="font-bold text-[#fffce1] text-sm mt-0.5">{confidence}%</div>
              <div className="text-[10px] text-[#0ae448] mt-0.5">INT8 TFLite Model</div>
            </div>
          </div>

          {/* Activity Simulation Mode Selector */}
          <div className="bg-[#0e100f] p-4 rounded-lg border border-[#42433d]">
            <div className="text-[11px] font-mono text-[#7c7c6f] mb-3 flex items-center justify-between">
              <span>Subject Motion Signature:</span>
              <span className="text-[#ff8709] uppercase">{targetActivity}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
              <button
                onClick={() => setTargetActivity('breathing')}
                className={`py-1.5 px-2 rounded-[100px] border text-center transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] ${
                  targetActivity === 'breathing'
                    ? 'border-[#0ae448] text-[#0ae448] bg-[#0ae448]/10 font-bold'
                    : 'border-[#42433d] text-[#7c7c6f] hover:border-[#fffce1] hover:text-[#fffce1]'
                }`}
              >
                Breathing
              </button>
              <button
                onClick={() => setTargetActivity('walking')}
                className={`py-1.5 px-2 rounded-[100px] border text-center transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] ${
                  targetActivity === 'walking'
                    ? 'border-[#ff8709] text-[#ff8709] bg-[#ff8709]/10 font-bold'
                    : 'border-[#42433d] text-[#7c7c6f] hover:border-[#fffce1] hover:text-[#fffce1]'
                }`}
              >
                Walking
              </button>
              <button
                onClick={() => setTargetActivity('still')}
                className={`py-1.5 px-2 rounded-[100px] border text-center transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] ${
                  targetActivity === 'still'
                    ? 'border-[#fffce1] text-[#fffce1] bg-[#fffce1]/10 font-bold'
                    : 'border-[#42433d] text-[#7c7c6f] hover:border-[#fffce1] hover:text-[#fffce1]'
                }`}
              >
                Sedentary
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
