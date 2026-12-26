# InsightShield Labs — Official Site

> Deep-Tech AI & Edge Systems: On-Device RF Sensing, Multimodal Health Intelligence & Resilient Automation.
> Custom Domain: [insightshieldlabs.in](https://insightshieldlabs.in)

---

## Architecture & Features

This repository is built with **React 18**, **Vite**, and **Tailwind CSS**, replacing static template code with an interactive deep-tech laboratory portal:

* **Interactive RF Through-Wall Radar Simulator (`RfRadarSimulator.jsx`)**: Real-time WiFi 6 Channel State Information (CSI) phase perturbation simulator with drag-and-drop target, barrier material selection (drywall, brick, concrete), and live micro-Doppler chest wall breathing metrics.
* **Ambient Dark-Tech Video Hero (`VideoHero.jsx`)**: High-performance cybernetic video loop with canvas particle fallback and live controls.
* **On-Device Pipeline Inspector (`ArchitectureInspector.jsx`)**: Interactive 6-stage walkthrough of the inference pipeline (CSI Ingestion → Linear Phase Sanitization → 2D CNN → Bi-LSTM → INT8 TFLite → Air-gapped Dispatch).
* **Empirical Benchmarks Matrix (`BenchmarksTable.jsx`)**: Edge RF sensing vs. traditional cloud optical camera architectures.
* **Slide-out Technical Drawer (`ProjectDrawer.jsx`)**: Comprehensive whitepapers, mathematical formulations, and hardware profiles for Sigmap, HealthEye, WA Automate, and Project 04.

---

## Local Development

```bash
# Install dependencies
npm install

# Start local development server with Hot Module Replacement (HMR)
npm run dev

# Compile production bundle to /dist
npm run build

# Preview production build locally
npm run preview
```

---

## GitHub Pages Deployment

The repository includes an automated GitHub Actions deployment workflow at `.github/workflows/deploy.yml`.

### Deployment Settings on GitHub:
1. Go to your repository on GitHub: `https://github.com/nandanary4n/insightshieldlabs.in`
2. Navigate to **Settings** → **Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build the React app and deploy `dist/` with the custom domain `insightshieldlabs.in` preserved.
