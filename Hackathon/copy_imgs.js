const fs = require('fs');

try {
  fs.copyFileSync(
    'C:/Users/shanm/.gemini/antigravity/brain/c7303105-697c-400f-ab46-1d2651d932c0/uploaded_media_1773416033492.png',
    'c:/Users/shanm/OneDrive/Desktop/Hackathon/img/guide_whatsapp.png'
  );
  fs.copyFileSync(
    'C:/Users/shanm/.gemini/antigravity/brain/c7303105-697c-400f-ab46-1d2651d932c0/media__1773415773121.png',
    'c:/Users/shanm/OneDrive/Desktop/Hackathon/img/guide_secure.png'
  );
  console.log("Images copied successfully!");
} catch (e) {
  console.error("Error copying images:", e);
}
