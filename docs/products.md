---
title: Products
description: Open-source Corporate Software and General utilities crafted by UnFoundry.
aside: false
---

<div class="products-header">
<div class="glass-badge" style="margin-bottom: 0.75rem;">Portfolio &amp; Tools</div>
<h1 class="products-title">Forged Software Products</h1>
<p class="products-subtitle">
Explore open-source enterprise suites, client-side zero-trust tools, and Linux utilities built to bridge the critical voids between existing software.
</p>
</div>

<div class="products-section-header">
<div>
<h2 class="products-section-title">Corporate Software</h2>
<p class="products-section-desc">Zero-trust, self-hostable tools for process modeling, documentation, and data normalization.</p>
</div>
<span class="glass-badge">3 Suites</span>
</div>

<div class="products-grid-3">
<div class="glass-card product-card-compact">
<div>
<div class="compact-top">
<div class="compact-badge-icon">🎬</div>
<span class="glass-badge" style="font-size: 0.68rem; padding: 0.15rem 0.55rem;">Client-Side PWA</span>
</div>
<h3 class="compact-title">Chrono Steps</h3>
<div class="compact-subtitle">Screen Recording, Timed Video Redaction &amp; Procedure Guide Studio</div>
<div class="compact-tags">
<span class="glass-tag">JavaScript</span>
<span class="glass-tag">HTML5</span>
<span class="glass-tag">PWA</span>
<span class="glass-tag">Zero-Trust</span>
</div>
<p class="compact-desc">
A local browser application for turning screen recordings into structured, illustrated procedure guides. All recording, timed redactions, step authoring, and exports run strictly inside browser memory.
</p>
<div class="compact-highlights">
<div class="compact-highlight-item"><strong>100% Client-Side:</strong> <code>getDisplayMedia</code> capture, timed redactions (blur, pixelate, black, white), and WebM/HTML/PDF exports in RAM.</div>
<div class="compact-highlight-item"><strong>3-in-1 Suite:</strong> Full procedure studio (<code>/</code>), standalone recorder &amp; redactor (<code>/recorder/</code>), and read-only viewer (<code>/view/</code>).</div>
<div class="compact-highlight-item"><strong>Air-Gapped Ready:</strong> Offline PWA with IndexedDB auto-recovery and zero external CDNs.</div>
</div>
</div>
<div class="compact-actions">
<a href="https://unfoundry.github.io/chrono-steps-ui/" target="_blank" rel="noopener noreferrer" class="VPButton brand compact-btn">Live App ↗</a>
<a href="https://unfoundry.github.io/chrono-steps-docs/" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Docs ↗</a>
<a href="https://github.com/unfoundry/chrono-steps-ui" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">UI Repo ↗</a>
<a href="https://github.com/unfoundry/chrono-steps-docs" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Docs Repo ↗</a>
</div>
</div>

<div class="glass-card product-card-compact">
<div>
<div class="compact-top">
<div class="compact-badge-icon">
<img src="/bpmn-architect/bpmn-arch.svg" alt="BPMN Architect Logo" width="28" height="28" />
</div>
<span class="glass-badge" style="font-size: 0.68rem; padding: 0.15rem 0.55rem;">v2 · Static + Service</span>
</div>
<h3 class="compact-title">BPMN Architect</h3>
<div class="compact-subtitle">Collaborative BPMN 2.0 Process Modeling Platform</div>
<div class="compact-tags">
<span class="glass-tag">HTML5 / ES6</span>
<span class="glass-tag">Python</span>
<span class="glass-tag">FastAPI</span>
<span class="glass-tag">bpmn-js</span>
</div>
<p class="compact-desc">
Now in v2 with zero-backend static file serving and an optional headless Python FastAPI microservice for collaborative diagram editing, soft-locking, and Kroki-style SVG rendering.
</p>
<div class="compact-highlights">
<div class="compact-highlight-item"><strong>Dedicated Routes:</strong> Process Library (<code>/</code>), Viewer (<code>/view/</code>), Modeler (<code>/edit/</code>), and Embeddable Viewer (<code>/embed/</code>).</div>
<div class="compact-highlight-item"><strong>Offline Resilience:</strong> Caches diagram manifests in <code>localStorage</code> and serves static storage directly from disk.</div>
<div class="compact-highlight-item"><strong>Optional Microservice:</strong> FastAPI backend for dual-save persistence, cooperative soft-locks, and validation.</div>
</div>
</div>
<div class="compact-actions">
<a href="https://unfoundry.github.io/bpmn-architect-ui/" target="_blank" rel="noopener noreferrer" class="VPButton brand compact-btn">Live App ↗</a>
<a href="https://unfoundry.github.io/bpmn-architect-docs/" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Docs ↗</a>
<a href="https://github.com/unfoundry/bpmn-architect-ui" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">UI Repo ↗</a>
<a href="https://github.com/unfoundry/bpmn-architect-service" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Service Repo ↗</a>
</div>
</div>

<div class="glass-card product-card-compact">
<div>
<div class="compact-top">
<div class="compact-badge-icon">🧩</div>
<span class="glass-badge" style="font-size: 0.68rem; padding: 0.15rem 0.55rem;">Zero-Trust Engine</span>
</div>
<h3 class="compact-title">Unravel</h3>
<div class="compact-subtitle">Automated &amp; Human-in-the-Loop Tabular Data Normalization</div>
<div class="compact-tags">
<span class="glass-tag">JavaScript</span>
<span class="glass-tag">WebAssembly</span>
<span class="glass-tag">Python</span>
<span class="glass-tag">FastAPI</span>
</div>
<p class="compact-desc">
Client-side tabular data ingestion, rule validation, and normalization platform for Excel (XLSX), CSV, and TSV files—keeping sensitive records strictly in browser memory.
</p>
<div class="compact-highlights">
<div class="compact-highlight-item"><strong>In-Browser RAM Execution:</strong> Parsing, column mapping, regex/type validation, and Web Crypto AES-GCM vaulting locally.</div>
<div class="compact-highlight-item"><strong>XLSX Decryption Gateway:</strong> Optional FastAPI service using <code>msoffcrypto-tool</code> for password-protected Excel files.</div>
<div class="compact-highlight-item"><strong>Headless &amp; Interactive:</strong> Schema-driven Dev Studio, clean/excluded exports, and automated REST ingestion.</div>
</div>
</div>
<div class="compact-actions">
<a href="https://unfoundry.github.io/unravel-ui/" target="_blank" rel="noopener noreferrer" class="VPButton brand compact-btn">Live App ↗</a>
<a href="https://unfoundry.github.io/unravel-docs/" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Docs ↗</a>
<a href="https://github.com/unfoundry/unravel-ui" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">UI Repo ↗</a>
<a href="https://github.com/unfoundry/unravel-service" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Service Repo ↗</a>
</div>
</div>
</div>

<div class="products-section-header">
<div>
<h2 class="products-section-title">General</h2>
<p class="products-section-desc">Desktop utilities, system applets, and open-source Linux hardware tooling.</p>
</div>
<span class="glass-badge">2 Projects</span>
</div>

<div class="products-grid-row">
<div class="glass-card product-card-compact">
<div>
<div class="compact-top">
<div class="compact-badge-icon" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.25); color: #34d399;">🎮</div>
<span class="glass-badge" style="font-size: 0.68rem; padding: 0.15rem 0.55rem; color: #34d399; border-color: rgba(16, 185, 129, 0.25);">COSMIC Applet</span>
</div>
<h3 class="compact-title">Cosmic GPU Switcher (Nvidia)</h3>
<div class="compact-subtitle">Unofficial COSMIC Epoch Panel Applet for Hybrid Graphics</div>
<div class="compact-tags">
<span class="glass-tag">Rust</span>
<span class="glass-tag">COSMIC Desktop</span>
<span class="glass-tag">Nvidia Optimus</span>
<span class="glass-tag">Linux</span>
</div>
<p class="compact-desc">
A lightweight Rust panel applet for the COSMIC desktop environment providing a clean GUI toggle to switch graphics modes on Linux laptops with Nvidia graphics cards.
</p>
<div class="compact-highlights">
<div class="compact-highlight-item"><strong>Supported Modes:</strong> One-click switching between <code>integrated</code>, <code>compute</code>, <code>hybrid</code>, and <code>nvidia</code> via <code>system76-power graphics</code>.</div>
<div class="compact-highlight-item"><strong>Native Integration:</strong> Built in Rust specifically for the System76 COSMIC Epoch panel ecosystem.</div>
</div>
</div>
<div class="compact-actions">
<a href="https://github.com/unfoundry/cosmic-gpu-switcher-nvidia#readme" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Docs / README ↗</a>
<a href="https://github.com/unfoundry/cosmic-gpu-switcher-nvidia" target="_blank" rel="noopener noreferrer" class="VPButton brand compact-btn">GitHub Repo ↗</a>
</div>
</div>

<div class="glass-card product-card-compact">
<div>
<div class="compact-top">
<div class="compact-badge-icon">🕹️</div>
<span class="glass-badge" style="font-size: 0.68rem; padding: 0.15rem 0.55rem;">Upcoming</span>
</div>
<h3 class="compact-title">PS3 Controller (Linux Driver)</h3>
<div class="compact-subtitle">Native Linux Driver &amp; Input Utility for DualShock 3 / Sixaxis</div>
<div class="compact-tags">
<span class="glass-tag">Linux</span>
<span class="glass-tag">Driver</span>
<span class="glass-tag">Hardware</span>
<span class="glass-tag">Upcoming</span>
</div>
<p class="compact-desc">
An upcoming open-source Linux driver and companion utility focused on reliable PlayStation 3 controller pairing, motion/input handling, and seamless plug-and-play support on modern Linux kernels.
</p>
<div class="compact-highlights">
<div class="compact-highlight-item"><strong>Status:</strong> In early development — documentation and source repositories will be published on GitHub upon initial release.</div>
<div class="compact-highlight-item"><strong>Goal:</strong> Clean, zero-friction DualShock 3 &amp; Sixaxis support over USB and Bluetooth.</div>
</div>
</div>
<div class="compact-actions">
<a href="https://github.com/unfoundry" target="_blank" rel="noopener noreferrer" class="VPButton alt compact-btn">Follow UnFoundry on GitHub ↗</a>
</div>
</div>
</div>
