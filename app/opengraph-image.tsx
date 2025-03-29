import { ImageResponse } from 'next/og'
 
// Route segment config
export const runtime = 'edge'
 
// Image metadata
export const alt = 'Esra ElAyashy Gallery | Art & Photography'
export const size = {
  width: 1200,
  height: 630,
}
 
export const contentType = 'image/png'
 
// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(to bottom, #111111, #333333)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: '"Playfair Display", serif',
          backgroundImage: 'linear-gradient(to right, #ec4899, #8b5cf6, #60a5fa)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        }}
      >
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div>Esra ElAyashy</div>
          <div style={{ 
            fontSize: 48, 
            opacity: 0.8, 
            marginTop: 20, 
            fontWeight: 'normal' 
          }}>
            Artist & Photographer
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
