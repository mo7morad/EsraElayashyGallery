/**
 * Utility script to generate thumbnails from video files
 * 
 * Usage:
 * 1. Install ffmpeg on your system if not already installed
 * 2. Run this script with Node.js: node generateThumbnails.mjs
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

// Create equivalent of __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const videoDir = path.join(__dirname, '../public/clips');
const thumbnailDir = path.join(__dirname, '../public/thumbnails');
const timePosition = '00:00:05'; // Extract frame at 5 seconds into each video

// Create thumbnail directory if it doesn't exist
if (!fs.existsSync(thumbnailDir)) {
  fs.mkdirSync(thumbnailDir, { recursive: true });
}

// Get all video files from the clips directory
const videoFiles = fs.readdirSync(videoDir).filter(file => 
  file.endsWith('.mp4') || file.endsWith('.webm') || file.endsWith('.mov')
);

console.log(`Found ${videoFiles.length} video files. Generating thumbnails...`);

// Generate thumbnails for each video
videoFiles.forEach(videoFile => {
  const videoPath = path.join(videoDir, videoFile);
  const thumbnailName = `${path.parse(videoFile).name}.jpg`;
  const thumbnailPath = path.join(thumbnailDir, thumbnailName);
  
  try {
    // Use ffmpeg to extract a frame for the thumbnail
    execSync(`ffmpeg -i "${videoPath}" -ss ${timePosition} -frames:v 1 -q:v 2 "${thumbnailPath}" -y`);
    console.log(`✅ Generated thumbnail for ${videoFile} -> ${thumbnailName}`);
  } catch (error) {
    console.error(`❌ Error generating thumbnail for ${videoFile}:`, error.message);
  }
});

console.log('Thumbnail generation complete!');

// Update the gallery data with thumbnail paths
console.log('\nAdd these thumbnails to your gallery items:');
videoFiles.forEach(videoFile => {
  const name = path.parse(videoFile).name;
  console.log(`For video: ${videoFile}`);
  console.log(`thumbnail: "./thumbnails/${name}.jpg",`);
  console.log('');
});
