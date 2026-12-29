# Sachin Kondawar — 3D Developer Portfolio

A dark-futuristic, interactive 3D developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, and **Lenis**.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Configuration Placeholders

### 1. Contact Form (EmailJS)
Copy `.env.example` to `.env` and fill in your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If EmailJS credentials are not configured, the contact form explicitly notifies the visitor and provides a direct `mailto:` fallback without faking delivery.

### 2. Project Repository & Live URLs
Update `githubUrl` and `liveUrl` in `src/data/projects.ts` once your repositories and deployments are ready. Live Demo buttons render only when `liveUrl` is set.

### 3. Profile Photo & Resume PDF
- **Profile Photo**: Place your image in `public/images/profile.jpg` and set `profileImageUrl: '/images/profile.jpg'` in `src/data/personal.ts`.
- **Resume PDF**: Replace `public/resume/Sachin_Kondawar_Resume.pdf` with your original PDF if you prefer your exact formatted copy.
