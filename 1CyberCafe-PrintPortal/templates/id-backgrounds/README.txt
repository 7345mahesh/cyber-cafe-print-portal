HOW TO ADD YOUR OWN 50 - 100 PREDEFINED ID CARD TEMPLATES LATER
================================================================
1. Apne saare ID Card background images (front & back PNG/JPG) is folder mein copy karein:
   CyberCafe-PrintPortal/templates/id-backgrounds/

2. Is folder ke andar 'manifest.js' file ko VS Code mein kholein aur har background ke liye ek entry add karein:
   {
       id: 'custom-01',
       orientation: 'horizontal', // ya 'vertical'
       name: 'DAV School Blue',
       category: 'School',
       front: './templates/id-backgrounds/dav-front.png',
       back: './templates/id-backgrounds/dav-back.png',
       accent: '#1d4ed8'
   },
