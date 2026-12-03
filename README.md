<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Saïd Zoujaji | IT &amp; Cybersecurity</title>
  <style>
    :root {
      --bg-base: #070b14;
      --glass-bg: rgba(15, 23, 42, 0.65);
      --glass-border: rgba(56, 189, 248, 0.22);
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --cyan: #38bdf8;
      --violet: #a855f7;
      --emerald: #10b981;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background-color: var(--bg-base);
      color: var(--text-main);
      line-height: 1.6;
      min-height: 100vh;
      overflow-x: hidden;
      position: relative;
      padding: 2rem 1rem;
    }

    /* Artsy Layered Aurora + Cyber Grid Background */
    .artsy-bg {
      position: fixed;
      inset: 0;
      z-index: -2;
      background:
        radial-gradient(circle at 15% 20%, rgba(168, 85, 247, 0.22), transparent 45%),
        radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.22), transparent 45%),
        radial-gradient(circle at 50% 85%, rgba(16, 185, 129, 0.14), transparent 50%),
        linear-gradient(135deg, #050811 0%, #0b1224 50%, #090d1a 100%);
    }

    .cyber-grid {
      position: fixed;
      inset: 0;
      z-index: -1;
      background-image:
        linear-gradient(to right, rgba(56, 189, 248, 0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(168, 85, 247, 0.06) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
    }

    #network-canvas {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
    }

    .container {
      max-width: 840px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    header {
      text-align: center;
      padding: 3.5rem 1rem 2.5rem;
    }

    .badge {
      display: inline-block;
      padding: 0.3rem 0.85rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--cyan);
      background: rgba(56, 189, 248, 0.1);
      border: 1px solid rgba(56, 189, 248, 0.3);
      margin-bottom: 1rem;
    }

    header h1 {
      font-size: 2.75rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      background: linear-gradient(90deg, #f8fafc, #38bdf8, #c084fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.5
