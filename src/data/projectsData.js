export const projects = [
  {
    id: 'prep-ai',
    number: '01',
    title: 'Prep AI',
    tag: 'Real-Time AI · EdTech',
    status: 'Active Product',
    headline: 'AI Mock Interview & Speech Evaluation Platform',
    summary: 'An end-to-end interview preparation platform for students and job seekers targeting tech and business roles. Streams live 16kHz microphone audio over WebSockets for real-time transcription, conversational AI follow-ups, sentence-boundary voice playback, and an interactive Monaco coding studio with live sandboxed preview.',
    accentColor: '#0ae448',
    icon: 'Mic',
    highlights: [
      { label: 'Voice Pipeline', value: '16kHz Full-Duplex WS' },
      { label: 'Track Routing', value: 'Tech & Non-Tech STAR' },
      { label: 'Voice & LLM', value: 'Sarvam 105B + Saaras' },
      { label: 'Coding Studio', value: 'Monaco + Live Preview' }
    ],
    techStack: [
      'React 19 / TypeScript',
      'Tailwind CSS v4 / Motion',
      'Node.js / Express / ws',
      'Sarvam AI (105B · Saaras · Bulbul)',
      'Monaco Editor',
      'Web Audio API (16kHz PCM)',
      'Supabase Auth / Local-First',
      'pdf-parse / Mammoth DOCX'
    ],
    deepDive: {
      problem: 'Students and job seekers preparing for technical and business interviews lack realistic, responsive mock practice. Static question banks cannot adapt to spoken answers, evaluate delivery metrics like confidence, filler words, or Hinglish usage, or combine live voice questioning with an executable coding whiteboard.',
      solution: 'Prep AI (InsightShield) unifies a full-duplex WebSocket voice pipeline with dual-track AI routing, quick voice-note scoring, progressive theory study guides, and an in-browser Monaco coding studio backed by server-side PDF/DOCX resume parsing.',
      pipelineSteps: [
        {
          step: '01. Dual-Track Routing',
          detail: 'Dynamically adapts navigation and AI interviewer behavior for Tech (CS fundamentals, algorithms, coding, resume deep-dives) vs. Non-Tech (STAR behavioral & operations) candidates.'
        },
        {
          step: '02. Real-Time Voice Pipeline',
          detail: 'Full-duplex WebSocket streaming: 16kHz PCM audio via Web Audio API → saaras:v3-realtime streaming STT → sarvam-105b-conversations LLM → chunked sentence-boundary bulbul:v3 TTS playback queue.'
        },
        {
          step: '03. Quick Answer Analysis',
          detail: 'Records a spoken snippet via MediaRecorder and generates a scored report card measuring technical accuracy, confidence, filler words, Hinglish %, executive rewrite, and playable audio feedback.'
        },
        {
          step: '04. Interactive Coding Studio',
          detail: 'Multi-language AI challenge generator paired with an in-browser Monaco Editor, AI logic/complexity scoring, and a sandboxed live preview & console for JS, React, and HTML/CSS.'
        },
        {
          step: '05. Resilient Full-Stack & Resume Parsing',
          detail: 'Server-side Multer + pdf-parse / Mammoth (DOCX) resume extraction, progressive theory study guides, light/dark theming, and local-first guest profile support with optional Supabase Google OAuth sync.'
        }
      ],
      mathFormula: 'L_{voice} = t_{PCM\\,16kHz} + t_{STT} + t_{LLM\\,stream} + t_{TTS\\,chunk}',
      formulaExplanation: 'End-to-end conversational turn latency minimized by streaming sentence-boundary TTS chunks before full LLM completion.'
    }
  },
  {
    id: 'sigmap',
    number: '02',
    title: 'Sigmap',
    tag: 'RF Sensing · On-Device AI',
    status: 'Active Prototype',
    headline: 'Passive RF Signal Fusion & Through-Wall Human Localization',
    summary: 'A CNN+LSTM deep learning pipeline for passive WiFi Channel State Information (CSI) fusion and through-wall presence detection. Runs 100% on-device on Android without cameras, wearables, or cloud connectivity.',
    accentColor: '#00f0ff',
    icon: 'Radio',
    highlights: [
      { label: 'Inference Latency', value: '14.2 ms' },
      { label: 'Quantization', value: 'INT8 TFLite' },
      { label: 'Hardware', value: 'Qualcomm NPU / Android' },
      { label: 'Privacy', value: 'Zero Optical Sensors' }
    ],
    techStack: ['CNN + Bi-LSTM', 'WiFi 6 CSI', 'TFLite (INT8)', 'Android NPU / NNAPI', 'Signal Processing (STFT)', 'Kotlin / C++'],
    deepDive: {
      problem: 'Physical security and situational awareness currently rely on optical cameras or expensive LiDAR. Cameras violate human privacy in sensitive rooms, fail in smoke or total darkness, and require high-bandwidth cloud streams that are vulnerable to interception.',
      solution: 'Sigmap intercepts raw Channel Frequency Response (CFR) across 56 subcarriers from ambient 5GHz WiFi OFDM transmissions. As humans breathe and move, multipath reflections alter phase and amplitude. Our quantized neural network reconstructs room occupancy and micro-motion through standard drywall and hollow brick.',
      pipelineSteps: [
        {
          step: '01. Raw CSI Extraction',
          detail: 'Captures raw 56-subcarrier I/Q samples from Qualcomm Atheros or Broadcom WiFi PHY layers at 100Hz packet rate.'
        },
        {
          step: '02. Phase Sanitization',
          detail: 'Removes Carrier Frequency Offset (CFO) and Sampling Frequency Offset (SFO) via linear phase regression and conjugate multiplication.'
        },
        {
          step: '03. STFT Doppler Spectrogram',
          detail: 'Converts sanitised subcarrier amplitude fluctuations into 2D time-frequency spectrograms isolating 0.1Hz - 10Hz motion.'
        },
        {
          step: '04. 2D CNN Feature Extractor',
          detail: '4-layer convolutional feature pyramid extracts spatial distortion signatures created by body mass and posture.'
        },
        {
          step: '05. Bidirectional LSTM',
          detail: 'Temporal sequence model evaluates recurrent periodicity to distinguish human vital rhythms (0.2-0.5 Hz breathing) from mechanical noise.'
        },
        {
          step: '06. On-Device TFLite Quantization',
          detail: 'Weights quantized to INT8 with per-tensor scale factors, executing through Android NNAPI on Hexagon DSP/NPU.'
        }
      ],
      mathFormula: 'H(f, t) = \\sum_{i=1}^{N} a_i(t) \\exp\\left(-j 2\\pi f \\tau_i(t)\\right)',
      formulaExplanation: 'Channel Frequency Response model where a_i(t) is attenuation and \\tau_i(t) is propagation delay across N multipath components.'
    }
  },
  {
    id: 'healtheye',
    number: '03',
    title: 'HealthEye',
    tag: 'Computer Vision · Health AI',
    status: 'In Development',
    headline: 'Ocular Biomarker Extraction & Computational Nutritional Intelligence',
    summary: 'An edge vision platform that bridges dietary intake with physiological feedback. Analyzes meal nutritional composition and correlates preventative ocular microvascular health indicators.',
    accentColor: '#00ff9d',
    icon: 'Activity',
    highlights: [
      { label: 'Volume Error', value: '< ±8%' },
      { label: 'Edge FPS', value: '28 FPS' },
      { label: 'Security', value: 'ChaCha20 E2EE' },
      { label: 'Execution', value: 'Edge-First' }
    ],
    techStack: ['PyTorch Mobile', 'Computer Vision', 'Instance Segmentation', 'Spectral Analysis', 'FastAPI', 'Swift / Kotlin'],
    deepDive: {
      problem: 'Nutritional tracking remains painfully manual and inaccurate. Users estimate portions poorly, and health apps operate in isolation from clinical physiological markers like microvascular ocular health, which reflect glycemic and vascular stress.',
      solution: 'HealthEye combines RGB-D geometric food volumetric reconstruction with a companion ocular health monitor that measures retinal vessel caliber variation (CRAE/CRVE ratio) and scleral yellowness indicators for early metabolic detection.',
      pipelineSteps: [
        {
          step: '01. Monocular Depth Estimation',
          detail: 'Extracts 3D point cloud from phone camera to reconstruct true volume of dietary portions against reference scale.'
        },
        {
          step: '02. Multi-class Semantic Segmentation',
          detail: 'Identifies individual dietary components (complex carbs, proteins, fats) and calculates density coefficients.'
        },
        {
          step: '03. Glycemic Impact Modeling',
          detail: 'Estimates projected glycemic load curves and matches against baseline metabolic parameters.'
        },
        {
          step: '04. Scleral & Microvascular Scanning',
          detail: 'Optional macro-lens capture assesses microvascular caliber changes under controlled lighting.'
        }
      ],
      mathFormula: 'V_{meal} = \\iint_{S} \\left( Z_{surface}(x,y) - Z_{plate}(x,y) \\right) dx\\,dy',
      formulaExplanation: 'Volumetric integral calculating food mass by integrating depth differences between plate plane and food surface boundary.'
    }
  },
  {
    id: 'wa-automate',
    number: '04',
    title: 'WA Automate',
    tag: 'Distributed Systems · Messaging',
    status: 'Production Tested',
    headline: 'High-Throughput Distributed State Machine for Messaging Workflows',
    summary: 'A resilient, event-driven WhatsApp orchestration platform. Enables developers and enterprises to execute complex conversational state machines, deterministic routing, and intelligent API workflows with zero message loss.',
    accentColor: '#38bdf8',
    icon: 'MessageSquare',
    highlights: [
      { label: 'Throughput', value: '1,200 msg/sec' },
      { label: 'State Engine', value: 'Actor Model' },
      { label: 'Message Drop', value: '0.000%' },
      { label: 'Architecture', value: 'Distributed' }
    ],
    techStack: ['Node.js / TypeScript', 'Redis Streams', 'BullMQ', 'WhatsApp Business API', 'Docker / K8s', 'Prometheus'],
    deepDive: {
      problem: 'Standard conversational chatbots frequently desynchronize, drop messages during network spikes, or lack strict state persistence when connecting into ERP and transactional banking databases.',
      solution: 'WA Automate decouples message ingestion, deduplication, state machine evaluation, and upstream webhooks using an event-driven Redis streaming architecture with deterministic finite state machine (FSM) guarantees.',
      pipelineSteps: [
        {
          step: '01. Ingestion & Signature Verification',
          detail: 'HMAC-SHA256 verification of incoming webhook payloads at edge ingress proxies.'
        },
        {
          step: '02. Idempotency & Deduplication',
          detail: 'Redis bloom filters discard duplicate message delivery IDs within a sliding 24-hour window.'
        },
        {
          step: '03. Actor-Model State Machine',
          detail: 'Per-user conversational actors maintain deterministic state, timeouts, and transaction isolation.'
        },
        {
          step: '04. Tool Execution & Upstream Dispatch',
          detail: 'Executes verified external API calls with automatic retry backoff and circuit breaking.'
        }
      ],
      mathFormula: 'Q_{drop} = 0 \\quad \\forall t \\in [0, \\infty) \\quad \\text{subject to durable write logs}',
      formulaExplanation: 'Deterministic delivery guarantee achieved through append-only log commits prior to acknowledgment handshakes.'
    }
  },
  {
    id: 'project-05',
    number: '05',
    title: 'Project 05 (Stealth)',
    tag: 'Swarm Robotics · Mesh Intelligence',
    status: 'Coming Soon',
    headline: 'Autonomous Edge Sensory Swarm Intelligence',
    summary: 'Low-power decentralized perimeter verification nodes operating in an ad-hoc RF mesh network. Designed for perimeter awareness in communications-denied environments.',
    accentColor: '#a855f7',
    icon: 'Shield',
    highlights: [
      { label: 'Power Draw', value: '< 18mW sleep' },
      { label: 'Network', value: 'Decentralized Mesh' },
      { label: 'Topology', value: 'Ad-hoc P2P' },
      { label: 'Launch', value: 'Late 2026' }
    ],
    techStack: ['Rust / Embedded', 'LoRa / Sub-GHz RF', 'TinyML', 'ESP32 / ARM Cortex', 'CRDT State Sync'],
    deepDive: {
      problem: 'Securing expansive remote facilities or sensitive perimeters requires wiring power and internet across kilometers, creating vulnerable single points of failure.',
      solution: 'Solar-harvesting micropower nodes communicate over low-frequency mesh relays. Each node runs local TinyML vibration and RF disturbance detectors, syncing perimeter status via conflict-free replicated data types (CRDTs).',
      pipelineSteps: [
        {
          step: '01. Energy Harvesting Wakeup',
          detail: 'Ultra-low-power comparator wakes microcontroller only when analog vibration or RF threshold is crossed.'
        },
        {
          step: '02. TinyML Classification',
          detail: 'Runs 8KB neural network directly on ARM Cortex-M4 to classify disturbance type.'
        },
        {
          step: '03. Peer-to-Peer Consensus',
          detail: 'Adjacent nodes cross-validate signals within 50ms before triggering facility alerts.'
        }
      ],
      mathFormula: 'P_{consensus} = \\prod_{k=1}^{M} P(E \\mid S_k) \\ge \\theta_{alert}',
      formulaExplanation: 'Multinode Bayesian fusion threshold ensuring false positive rejection in open field deployment.'
    }
  }
];

export const benchmarkMetrics = [
  {
    category: 'Inference Latency',
    cloud: '350 ms – 1,200 ms (Network dependent)',
    insightShield: '12 ms – 16 ms (Deterministic on NPU)',
    advantage: '25x Faster, Zero jitter'
  },
  {
    category: 'Data Privacy & Leakage',
    cloud: 'Full video/audio/RF streamed to third-party cloud',
    insightShield: '0 bytes leave device memory',
    advantage: '100% Privacy by Design'
  },
  {
    category: 'Optical Sensor Need',
    cloud: 'Mandatory 4K optical cameras or LiDAR',
    insightShield: 'Zero optical sensors (Uses ambient WiFi RF)',
    advantage: 'Works in smoke, darkness, through walls'
  },
  {
    category: 'Offline Resilience',
    cloud: 'Fails immediately when internet drops',
    insightShield: 'Runs air-gapped without connection',
    advantage: 'Mission-critical reliability'
  },
  {
    category: 'Operating Cost',
    cloud: 'Continuous cloud GPU billing ($/hr)',
    insightShield: 'Zero recurring cloud compute cost',
    advantage: 'Infinite scaling at edge'
  }
];

