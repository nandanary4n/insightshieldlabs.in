import React, { useState } from 'react';
import { Cpu, GitCommit, Zap, CheckCircle2 } from 'lucide-react';

const PIPELINE_STAGES = [
  {
    id: 'ingest',
    number: '01',
    name: 'CSI PHY Ingestion',
    short: 'Raw RF Ingestion',
    inputShape: '[100, 56, 2] (I/Q channels)',
    outputShape: '[100, 56, 2] Raw CFR Matrix',
    latency: '1.2 ms',
    hardware: 'WiFi 6 PHY / Kernel Driver',
    details: 'Captures raw Channel Frequency Response (CFR) across 56 OFDM subcarriers at 5.2 GHz. Extracts raw In-phase (I) and Quadrature (Q) components from incoming packet preambles at 100 Hz.',
    codeSnippet: `// Linux / Android netlink CSI capture hook
struct csi_subcarrier_data {
    int8_t i[56]; // In-phase amplitude
    int8_t q[56]; // Quadrature phase
    uint64_t timestamp_ns;
};`
  },
  {
    id: 'sanitization',
    number: '02',
    name: 'Phase Sanitization & Hampel',
    short: 'Phase Sanitization',
    inputShape: '[100, 56, 2]',
    outputShape: '[100, 56] Sanitized Phase Profile',
    latency: '2.1 ms',
    hardware: 'CPU Neon SIMD (C++)',
    details: 'Eliminates Carrier Frequency Offset (CFO) and Sampling Frequency Offset (SFO) using linear regression unwrapping. Hampel outlier filter suppresses burst noise from household microwave or non-human interference.',
    codeSnippet: `// Linear Phase Regression Unwrapping
float slope = (phase[55] - phase[0]) / 55.0f;
for (int k = 0; k < 56; ++k) {
    unwrapped_phase[k] = raw_phase[k] - (slope * k + offset);
}`
  },
  {
    id: 'cnn',
    number: '03',
    name: '2D Spatial CNN Encoder',
    short: 'Spatial CNN',
    inputShape: '[1, 100, 56, 1] Spectrogram',
    outputShape: '[1, 25, 14, 64] Spatial Features',
    latency: '4.6 ms',
    hardware: 'Qualcomm Hexagon NPU',
    details: '4-layer convolutional feature pyramid (conv2d 3x3 kernels, stride 2, BatchNorm, LeakyReLU). Maps multipath reflections into spatial mass distribution profiles, isolating human chest/torso boundaries through obstacle walls.',
    codeSnippet: `// 4-Layer Feature Pyramid (TFLite)
Conv2D(filters=32, kernel=(3,3), strides=2, padding='same')
BatchNormalization()
LeakyReLU(alpha=0.1)
Conv2D(filters=64, kernel=(3,3), strides=2, padding='same')`
  },
  {
    id: 'bilstm',
    number: '04',
    name: 'Bidirectional Temporal LSTM',
    short: 'Temporal Bi-LSTM',
    inputShape: '[1, 25, 896] Sequence',
    outputShape: '[1, 128] State Vector',
    latency: '3.9 ms',
    hardware: 'Hexagon NPU / DSP',
    details: 'Bidirectional LSTM evaluates recurrent micro-motion sequences across a 2.5-second sliding window. Distinguishes cyclic human vital dynamics (0.2–0.5 Hz chest displacement) from aperiodic ambient vibrations or oscillating fans.',
    codeSnippet: `// Bi-LSTM Sequence Evaluation
Bidirectional(LSTM(units=64, return_sequences=False))
Dropout(rate=0.2)
Dense(units=32, activation='relu')`
  },
  {
    id: 'quantization',
    number: '05',
    name: 'INT8 Quantized TFLite Engine',
    short: 'INT8 Quantization',
    inputShape: 'FP32 Trained Weights (18.4 MB)',
    outputShape: 'INT8 Model Payload (3.2 MB)',
    latency: '2.4 ms',
    hardware: 'Android NNAPI Accelerator',
    details: 'Post-training quantization with asymmetric integer scale factors. Drops model memory footprint from 18.4 MB to 3.2 MB with less than 0.8% loss in through-wall localization accuracy, enabling real-time background execution without thermal throttling.',
    codeSnippet: `// Post-Training Quantization Config
converter.optimizations = [tf.lite.Optimize.DEFAULT]
converter.target_spec.supported_types = [tf.int8]
converter.inference_input_type = tf.int8
converter.inference_output_type = tf.int8`
  },
  {
    id: 'dispatch',
    number: '06',
    name: 'Deterministic Edge Dispatch',
    short: 'Edge Dispatch',
    inputShape: '[1, 3] (Presence, Coordinates, Vitals)',
    outputShape: 'Encrypted Local Event Signal',
    latency: '0.1 ms',
    hardware: 'Local Device IPC / Secure Enclave',
    details: 'Zero packets leave the device. When presence exceeds threshold (p > 0.85), an encrypted intent is dispatched locally to building automation relays or emergency personnel over air-gapped Bluetooth LE or local wire.',
    codeSnippet: `// Air-Gapped Local Alarm Broadcast
if (presence_prob >= 0.85f) {
    dispatch_local_broadcast(
        EVENT_PRESENCE_DETECTED,
        target_coords,
        vital_breathing_bpm
    );
}`
  }
];

export default function ArchitectureInspector() {
  const [activeStage, setActiveStage] = useState(PIPELINE_STAGES[2]); // Default to CNN

  return (
    <div className="bg-[#191919] border border-[#42433d] rounded-lg p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#42433d]">
        <div>
          <h3 className="font-bold text-subheading text-[#fffce1]">
            On-Device Signal Processing Pipeline
          </h3>
          <p className="text-sm sm:text-base text-[#7c7c6f] mt-1.5 max-w-2xl">
            Inspect the 6-stage real-time execution flow running air-gapped on mobile neural processing hardware.
          </p>
        </div>

        {/* Total Latency Pill */}
        <div className="flex items-center gap-3 self-start md:self-auto bg-[#0e100f] border border-[#42433d] px-4 py-2 rounded-[100px] font-mono">
          <Zap size={16} className="text-[#0ae448]" />
          <div>
            <div className="text-[10px] text-[#7c7c6f] uppercase leading-none">End-to-End Latency</div>
            <div className="text-sm font-bold text-[#fffce1] tracking-wide mt-1">14.3 ms Total</div>
          </div>
        </div>
      </div>

      {/* Stepper Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8">
        {PIPELINE_STAGES.map((stage) => {
          const isSelected = activeStage.id === stage.id;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStage(stage)}
              className={`flex flex-col items-start p-3 rounded-lg border text-left transition-[border-color,background-color,color,transform] duration-150 active:scale-[0.97] ${
                isSelected
                  ? 'bg-[#0e100f] border-[#00bae2] text-[#fffce1]'
                  : 'bg-[#0e100f]/60 border-[#42433d] text-[#7c7c6f] hover:border-[#fffce1]/60 hover:text-[#fffce1]'
              }`}
            >
              <div className="flex items-center justify-between w-full font-mono text-[10px] mb-1">
                <span className={isSelected ? 'text-[#00bae2] font-bold' : 'text-[#7c7c6f]'}>
                  STAGE {stage.number}
                </span>
                <span className="text-[10px] text-[#0ae448] font-mono">{stage.latency}</span>
              </div>
              <div className="font-semibold text-xs tracking-tight line-clamp-1">
                {stage.short}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Deep Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0e100f] p-6 rounded-lg border border-[#42433d]">
        {/* Left Specification Column */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div>
            <div className="font-mono text-xs text-[#00bae2] mb-1.5 uppercase tracking-wider">
              Stage {activeStage.number} Execution Profile
            </div>
            <h4 className="font-semibold text-xl sm:text-2xl text-[#fffce1] mb-3">
              {activeStage.name}
            </h4>
            <p className="text-sm sm:text-base text-[#fffce1]/80 leading-relaxed">
              {activeStage.details}
            </p>
          </div>

          {/* Technical Specs Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="p-3.5 rounded-lg bg-[#191919] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">Input Tensor</div>
              <div className="font-bold text-[#fffce1] text-xs mt-1 truncate">{activeStage.inputShape}</div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#191919] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">Output Tensor</div>
              <div className="font-bold text-[#00bae2] text-xs mt-1 truncate">{activeStage.outputShape}</div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#191919] border border-[#42433d]">
              <div className="text-[10px] text-[#7c7c6f] uppercase">Target Compute</div>
              <div className="font-bold text-[#0ae448] text-xs mt-1 truncate">{activeStage.hardware}</div>
            </div>
          </div>
        </div>

        {/* Right Code & Math Execution Column */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="bg-[#191919] border border-[#42433d] rounded-lg p-4 font-mono text-xs flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#42433d] text-[#7c7c6f] text-[11px]">
                <span className="flex items-center gap-1.5 text-[#00bae2]">
                  <GitCommit size={13} />
                  <span>Kernel Implementation</span>
                </span>
                <span>Latency: {activeStage.latency}</span>
              </div>
              <pre className="text-[#fffce1]/90 overflow-x-auto text-[11px] leading-relaxed font-mono whitespace-pre-wrap">
                {activeStage.codeSnippet}
              </pre>
            </div>

            <div className="mt-4 pt-3 border-t border-[#42433d] flex items-center justify-between text-[11px] text-[#7c7c6f]">
              <span className="flex items-center gap-1.5 text-[#0ae448]">
                <CheckCircle2 size={13} />
                <span>Zero Cloud Dependency</span>
              </span>
              <span>100% Deterministic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
