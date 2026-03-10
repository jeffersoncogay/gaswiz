const { createCanvas } = require('canvas');
const fs = require('fs');

function createScreenshot(width, height, isMobile = false) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#f9fafb';
  ctx.fillRect(0, 0, width, height);
  
  // Header
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(0, 0, width, height * 0.08);
  
  // Header text
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${isMobile ? width * 0.05 : width * 0.03}px Arial`;
  ctx.textAlign = 'center';
  ctx.fillText('Fuel Saver Bacolod', width / 2, height * 0.055);
  
  // Promo banner
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(width * 0.05, height * 0.12, width * 0.9, height * 0.08);
  
  ctx.fillStyle = '#92400e';
  ctx.font = `${isMobile ? width * 0.035 : width * 0.02}px Arial`;
  ctx.fillText('🔥 Fuel Promo: Save ₱50 on Seaoil vouchers!', width / 2, height * 0.17);
  
  // Search bar
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#d1d5db';
  ctx.lineWidth = 2;
  ctx.strokeRect(width * 0.05, height * 0.25, width * 0.9, height * 0.06);
  
  ctx.fillStyle = '#9ca3af';
  ctx.font = `${isMobile ? width * 0.03 : width * 0.018}px Arial`;
  ctx.textAlign = 'left';
  ctx.fillText('Search station...', width * 0.08, height * 0.29);
  
  // Station cards
  const cardHeight = height * 0.15;
  const cardSpacing = height * 0.02;
  
  for (let i = 0; i < 3; i++) {
    const cardY = height * 0.35 + i * (cardHeight + cardSpacing);
    
    // Card background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(width * 0.05, cardY, width * 0.9, cardHeight);
    
    // Card shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(width * 0.05 + 2, cardY + 2, width * 0.9, cardHeight);
    
    // Station logo placeholder
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(width * 0.08, cardY + cardHeight * 0.2, width * 0.08, cardHeight * 0.6);
    
    // Station name
    ctx.fillStyle = '#111827';
    ctx.font = `${isMobile ? width * 0.035 : width * 0.022}px Arial`;
    ctx.fillText(`Station ${i + 1}`, width * 0.2, cardY + cardHeight * 0.35);
    
    // Price info
    ctx.fillStyle = '#6b7280';
    ctx.font = `${isMobile ? width * 0.025 : width * 0.015}px Arial`;
    ctx.fillText('Gasoline: ₱67.50 · Diesel: ₱65.90', width * 0.2, cardY + cardHeight * 0.55);
    
    // Distance
    ctx.fillStyle = '#9ca3af';
    ctx.fillText(`${1.2 + i * 0.8} km away · Updated 15 mins ago`, width * 0.2, cardY + cardHeight * 0.75);
    
    // Promo badge
    if (i === 0) {
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(width * 0.2, cardY + cardHeight * 0.85, width * 0.3, cardHeight * 0.12);
      ctx.fillStyle = '#92400e';
      ctx.font = `${isMobile ? width * 0.02 : width * 0.012}px Arial`;
      ctx.fillText('1L Free on 20L', width * 0.35, cardY + cardHeight * 0.92);
    }
  }
  
  // Bottom buttons
  ctx.fillStyle = '#dbeafe';
  ctx.fillRect(width * 0.05, height * 0.85, width * 0.42, height * 0.06);
  ctx.fillRect(width * 0.53, height * 0.85, width * 0.42, height * 0.06);
  
  ctx.fillStyle = '#1e40af';
  ctx.font = `${isMobile ? width * 0.025 : width * 0.015}px Arial`;
  ctx.textAlign = 'center';
  ctx.fillText('View All Promos', width * 0.26, height * 0.885);
  ctx.fillText('Share App', width * 0.74, height * 0.885);
  
  return canvas;
}

// Create mobile screenshot (640x1136 - iPhone-like)
const mobileScreenshot = createScreenshot(640, 1136, true);
const outMobile = fs.createWriteStream('public/screenshots/mobile.png');
mobileScreenshot.createPNGStream().pipe(outMobile);

// Create desktop screenshot (1280x720)
const desktopScreenshot = createScreenshot(1280, 720, false);
const outDesktop = fs.createWriteStream('public/screenshots/desktop.png');
desktopScreenshot.createPNGStream().pipe(outDesktop);

outMobile.on('finish', () => console.log('✅ mobile.png screenshot created'));
outDesktop.on('finish', () => console.log('✅ desktop.png screenshot created'));
