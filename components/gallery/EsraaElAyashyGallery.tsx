'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, X, User, Mail, ImageIcon, Film } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { inter, playfair } from '@/lib/fonts'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import { ElAyashyLoader } from '@/components/ui/ElAyashyLoader'
import { useInView } from 'react-intersection-observer'

// Define type for image object
type ImageType = {
  src: string
  alt: string
  date: string
  description: string
  category: "paintings" | "clips" // Restrict to our two categories
  isArabic?: boolean
  type: 'image' | 'video'
  thumbnail?: string // Add optional thumbnail for videos
}

// Extract common descriptions
const pyramidDescription = "One of the seven ancient wonders of the world, the great pyramids of Giza are marvelous feats of architecture 🤩 Here is Egypt 🇪🇬, the mother of the world and the country of civilization Proud to be Egyptian ♥️";
const pictureDescription = "A picture is a poem without words ... 🌌💙 \n -Horace";

// Move images array outside component to prevent recreation on each render
const gallery: ImageType[] = [
  {
    src: "./images/1@January_28_2015.JPG",
    alt: "Egyptian sunset view over the Nile River",
    date: "January 28, 2015",
    description: "Taken by Me 🙈❤",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/2@November_21_2016.jpg",
    alt: "Beach scene with seashells and decorative sandal",
    date: "November 21, 2016",
    description: "Beach 🌞🌊🐚",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/3@December_2_2017.jpg",
    alt: "Pink flower held in hand",
    date: "December 2, 2017",
    description: "💜 `` 🌸 ,, 💙",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/4@February_6_2018.jpg",
    alt: "Blue butterfly artwork",
    date: "February 6, 2018",
    description: "فراشتي 🙈💙",
    category: "paintings",
    isArabic: true,
    type: 'image'
  },
  {
    src: "./images/5@March_3_2018.jpg",
    alt: "Clouds through tree silhouettes",
    date: "March 3, 2018",
    description: "☁💙",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/6@November_19_2018.jpg",
    alt: "Sketch of heart and gramophone",
    date: "November 19, 2018",
    description: "Heart beats with the most beautiful tunes when u r surrounded by ur favourite people .. 💜🎶",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/7@April_5_2021.jpg",
    alt: "Hand with dandelion tattoo and pyramids",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/8@April_5_2021.jpg",
    alt: "Pyramids view from golf course",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/9@April_5_2021.jpg",
    alt: "Close-up of pyramid stones",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/10@April_5_2021.jpg",
    alt: "Pyramid architectural detail",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/11@April_5_2021.jpg",
    alt: "Pyramids at sunset",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/12@April_5_2021.jpg",
    alt: "Pyramids with stars",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/13@April_5_2021.jpg",
    alt: "Pyramids with camels",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/14@April_5_2021.jpg",
    alt: "Pyramids with tourists",
    date: "April 5, 2021",
    description: pyramidDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/15@April_7_2021.jpg",
    alt: "Pyramids with sunset",
    date: "April 7, 2021",
    description: "✨🏙 كلمة حلوة و كلمتين حلوة يا بلدي",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/16@April_7_2021.jpg",
    alt: "Pyramids with night sky",
    date: "April 7, 2021",
    description: "✨🏙 كلمة حلوة و كلمتين حلوة يا بلدي",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/17@May_5_2021.jpg",
    alt: "Artistic view of pyramids",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/18@May_5_2021.jpg",
    alt: "Pyramids with clouds",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/19@May_5_2021.jpg",
    alt: "Pyramids with sunset",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/20@May_5_2021.jpg",
    alt: "Pyramids with stars",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/21@May_5_2021.jpg",
    alt: "Pyramids with tourists",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/22@May_5_2021.jpg",
    alt: "Pyramids with camels",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/23@May_5_2021.jpg",
    alt: "Pyramids with sunset",
    date: "May 5, 2021",
    description: pictureDescription,
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/24@May_6_2021.jpg",
    alt: "Starry night",
    date: "May 6, 2021",
    description: "Starry night 🌌 What is done in love is done well ! 💙",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/25@May_10_2021.jpg",
    alt: "Sunset view",
    date: "May 10, 2021",
    description: "I like people who get excited about watching a sunset, the sound of the ocean, the smell of rain, and starry nights ✨ \n— Brooke Hampton",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/26@May_14_2021.png",
    alt: "Brain combined with heart artwork",
    date: "May 14, 2021",
    description: "One of my favorite sketches ✨",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/27@May_28_2021.jpg",
    alt: "Scenery with flowers",
    date: "May 28, 2021",
    description: "Sabır çiçektir, mutlaka açar. 🌺",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/28@June_25_2021.jpg",
    alt: "Feminine elegant outfit",
    date: "June 25, 2021",
    description: "Elegance means being beautiful both on the inside and out ✨💜 \n -Coco Chanel",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/29@July_9_2021.jpg",
    alt: "Tuilps with a view",
    date: "July 9, 2021",
    description: "Ben istiyorum ki yorulmadan, yormadan yasayalim. Icimizde suphe olmadan sevip sevilelim. Beraberken de ozgur olunabilsin. Insanlar birbirlerini taniyabilsin. Kalbinden emin olarak yasamanin guzelligini elimizin tersiyle itmeyelim. 🌷✨",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/30@July_31_2021.jpg",
    alt: "Quite beach scene",
    date: "July 31, 2021",
    description: "To escape and sit quietly on the beach - that's my idea of paradise ✨💙",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/31@September_11_2021.jpg",
    alt: "Cairo sunset",
    date: "September 11, 2021",
    description: "The sky takes on shades of orange during sunrise and sunset, the colour that gives u hope that the sun will set only to rise again 🌅",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/32@October_21_2021.jpg",
    alt: "Tulips",
    date: "October 21, 2021",
    description: "Umut et, ama beklentin olmasın. O zaman belki hayal kırıklığı yerine bir mucize yaşarsın.✨",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/33@January_1_2022.jpg",
    alt: "Elegent nail polish with tuilps",
    date: "January 1, 2022",
    description: "The artist's world is limitless ... ✨",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/34@January_19_2022.jpg",
    alt: "The Egyptian Museum",
    date: "January 19, 2022",
    description: "A visit to a museum is a search for beauty, truth, and meaning in our lives. Go to museums as often as u can ✨ \n— Maira Kalman",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/35@May_13_2022.jpg",
    alt: "Thalassophile",
    date: "May 13, 2022",
    description: "Thalassophile 🌊🤍",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/36@August_7_2022.jpg",
    alt: "Swing in quite woods",
    date: "August 7, 2022",
    description: "I love the silent hour of night, For blissful dreams may then arise, Revealing to my charmed sight What may not bless my waking eyes. 🌌✨ \n— Anne Brontë",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/36_2@August_7_2022.jpg",
    alt: "Swing artwork",
    date: "January 31, 2018",
    description: "ببطء.. لكن بثبات وبنفس الطريقة التي يحول بها الخريف شكل الغابة، حولتني آلاف التغييرات الصغيرة إلى شخص آخر  🍂",
    category: "paintings",
    isArabic: true,
    type: 'image'
  },
  {
    src: "./images/6_facebook@21_June_2019.jpg",
    alt: "Hand holding a heart",
    date: "June 21, 2019",
    description: "Bound by heart, held by hands, and nurtured like a rose. 🌺🫀",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/36_3@August_7_2022.jpg",
    alt: "Framed artwork of a swing in the woods",
    date: "August 7, 2022",
    description: "",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/37@March_26_2025.jpg",
    alt: "Framed artwork of icey house in mountains",
    date: "March 26, 2025",
    description: "",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/38@March_26_2025.jpg",
    alt: "Lake scene with ducks",
    date: "March 26, 2025",
    description: "",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/39@March_26_2025.jpg",
    alt: "Framed artwork of ballons",
    date: "March 26, 2025",
    description: "",
    category: "paintings",
    type: 'image'
  },
  {
    src: "./images/40@March_26_2025.jpg",
    alt: "Vase of growing flowers",
    date: "March 26, 2025",
    description: "",
    category: "paintings",
    type: 'image'
  },

  

  // Example clip entries with thumbnails
  {
    src: "./clips/starrynight.mp4",
    alt: "Starry Night reel",
    date: "May 6, 2021",
    description: "Starry Night 🌌\nWhat is done in love is done well ! 💙",
    category: "clips",
    type: 'video',
    thumbnail: "./thumbnails/starrynight.jpg" // Add thumbnail path
  },
  {
    src: "./clips/view.mp4",
    alt: "Scenery sunset reel",
    date: "May 10, 2021",
    description: "I like people who get excited about watching a sunset , the sound of the ocean , the smell of rain , and starry nights ✨\n— Brooke Hampton",
    category: "clips",
    type: 'video',
    thumbnail: "./thumbnails/view.jpg" // Add thumbnail path
  },
  {
    src: "./clips/cairo.mp4",
    alt: "Cairo sunset reel",
    date: "September 11, 2021",
    description: "The sky takes on shades of orange during sunrise and sunset , the colour that gives u hope that the sun will set only to rise again 🌅", 
    category: "clips",
    type: 'video',
    thumbnail: "./thumbnails/cairo.jpg" // Add thumbnail path
  },
  {
    src: "./clips/collection.mp4",
    alt: "Elegent nail polish with tuilps reel",
    date: "January 1, 2023",
    description: "The artist's world is limitless ... ✨", 
    category: "clips",
    type: 'video',
    thumbnail: "./thumbnails/collection.jpg" // Add thumbnail path
  },
  {
    src: "./clips/museum.mp4",
    alt: "The Egyptian Museum reel",
    date: "January 19, 2022",
    description: "A visit to a museum is a search for beauty , truth , and meaning in our lives Go to museums as often as u can ✨\n— Maira Kalman\n📍Egyptian museum 🇪🇬", 
    category: "clips",
    type: 'video',
    thumbnail: "./thumbnails/museum.jpg" // Fix: Match exact filename with typo
  },
]

// Sort items once outside component to prevent recreation on each render
const sortedItems = [...gallery].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

// Define our two categories with beautiful display names and icons
const categories = [
  { id: "paintings", label: "Paintings", icon: <ImageIcon size={18} /> },
  { id: "clips", label: "Clips", icon: <Film size={18} /> }
]

// Add these variants near the top of your file
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0
  })
};

// Update the GalleryItem component
function GalleryItem({ item, index }: { item: ImageType; index: number }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '200px' // Increased from 50px to load slightly earlier before scrolling
  })

  const [thumbnailError, setThumbnailError] = useState(false);

  return (
    <motion.div 
      ref={ref}
      className="gallery-card-wrapper aspect-square"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.1, 1) }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="gallery-card-inner h-full group">
        {inView && (
          <>
            {item.type === 'video' ? (
              <div className="relative w-full h-full">
                <video 
                  src={item.src} 
                  className="w-full h-full object-cover"
                  preload="none" // Don't preload video until necessary
                  poster={thumbnailError ? "./images/video-placeholder.jpg" : item.thumbnail || ''} // Add poster attribute for thumbnail
                  muted
                  loop
                  playsInline
                  // Removed unsupported loading attribute for videos
                  onMouseOver={(e) => e.currentTarget.play()}
                  onMouseOut={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                  onError={() => setThumbnailError(true)}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-100 group-hover:opacity-0 transition-opacity">
                  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                width={400}  // Reduced from 500 to 400 for better mobile performance
                height={400}  // Reduced from 500 to 400 for better mobile performance
                className={cn(
                  "w-full h-full object-cover",
                  inView ? "opacity-100" : "opacity-0"
                )}
                loading={index < 8 ? "eager" : "lazy"} // Load only first 8 images eagerly
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAM"
                sizes="(max-width: 640px) 95vw, (max-width: 768px) 45vw, (max-width: 1024px) 30vw, 25vw"
                quality={80} // Reduced quality for better performance
              />
            )}
          </>
        )}
        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <p className={cn(
            "text-white text-center text-sm",
            item.isArabic && "text-right font-arabic"
          )}>
            {item.description.split('\n').map((line, index) => (
              <span key={index}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// Reusable NavigationButton component - optimized version
const NavigationButton = ({ onClick, icon }: { onClick: () => void; icon: JSX.Element }) => (
  <Button
    variant="ghost"
    size="icon"
    onClick={onClick}
    className="pointer-events-auto bg-gray-900/50 hover:bg-gray-900/80 backdrop-blur-sm text-white rounded-full p-3"
  >
    {icon}
  </Button>
);

export function ModernDarkArtGalleryComponent() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [filter, setFilter] = useState<"paintings" | "clips">("paintings") // Default to paintings
  const [isLoading, setIsLoading] = useState(true)
  const [direction, setDirection] = useState(0);
  const [loadedItems, setLoadedItems] = useState<Set<string>>(new Set())
  const [itemsToShow, setItemsToShow] = useState(12); // Show fewer items initially
  const [hasMore, setHasMore] = useState(true);
  
  // Memoize filtered items to prevent unnecessary recalculation
  const filteredItems = useMemo(() => {
    return sortedItems.filter(item => item.category === filter)
  }, [filter])

  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, itemsToShow);
  }, [filteredItems, itemsToShow]);

  const loadMoreItems = () => {
    if (itemsToShow + 12 >= filteredItems.length) {
      setItemsToShow(filteredItems.length);
      setHasMore(false);
    } else {
      setItemsToShow(itemsToShow + 12);
    }
  };
  
  const handlePrevious = useCallback(() => {
    setDirection(-1);
    setSelectedItem(prev => 
      prev === null || prev === 0 ? filteredItems.length - 1 : prev - 1
    );
  }, [filteredItems.length]);
  
  const handleNext = useCallback(() => {
    setDirection(1);
    setSelectedItem(prev => 
      prev === null || prev === filteredItems.length - 1 ? 0 : prev + 1
    );
  }, [filteredItems.length]);
  
  // Add keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItem === null) return;
      switch (e.key) {
        case 'ArrowLeft':
          handlePrevious();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case 'Escape':
          setSelectedItem(null);
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, handlePrevious, handleNext]);
  
  // Add loading state reset when changing items
  useEffect(() => {
    if (selectedItem !== null) {
      setIsLoading(true)
    }
  }, [selectedItem])
  
  const handleItemLoad = (src: string) => {
    setLoadedItems(prev => new Set(prev).add(src))
  }
  
  // Add this new function to preload next and previous images
  const preloadAdjacentImages = useCallback((currentIndex: number) => {
    if (currentIndex === null) return;
    const preloadImage = (index: number) => {
      if (index >= 0 && index < filteredItems.length && filteredItems[index].type === 'image') {
        const img = document.createElement('img');
        img.src = filteredItems[index].src; // Set the source to trigger preload
      }
    };
    // Preload next and previous images for better UX during navigation
    preloadImage(currentIndex + 1);
    preloadImage(currentIndex - 1);
  }, [filteredItems]);
  
  // Modify the existing effect to use the preload function
  useEffect(() => {
    if (selectedItem !== null) {
      setIsLoading(true);
      preloadAdjacentImages(selectedItem);
    }
  }, [selectedItem, preloadAdjacentImages]);
  
  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Fixed navigation bar */}
      <motion.nav
        className="fixed top-4 right-4 z-50 flex gap-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link href="/info">
          <Button
            variant="outline"
            className="bg-gray-900/80 text-white hover:bg-gray-800 backdrop-blur-sm flex items-center gap-2"
          >
            <User className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className={`${inter.className} hidden sm:inline`}>About</span>
          </Button>
        </Link>
        <Link href="/contact">
          <Button
            variant="outline"
            className="bg-gray-900/80 text-white hover:bg-gray-800 backdrop-blur-sm flex items-center gap-2"
          >
            <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className={`${inter.className} hidden sm:inline`}>Contact</span>
          </Button>
        </Link>
      </motion.nav>
      
      {/* Main header content */}
      <header className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <motion.div
          className="relative max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-3xl" />
          <motion.div
            className="relative backdrop-blur-lg rounded-2xl p-8 text-center border-2 border-[#7915ce] bg-gray-900/50"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              backgroundImage: 'linear-gradient(rgba(17, 17, 17, 0.8), rgba(17, 17, 17, 0.8))',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box',
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-10"
            >
              <motion.h1 
                className={`${playfair.className} text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient-x h-[52px] md:h-[62px] lg:h-[72px] flex items-center justify-center`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6,
                  delay: 0.2,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
              >
                {["E", "s", "r", "a", " ", "E", "l", "A", "y", "a", "s", "h", "y"].map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.6,
                      delay: 0.3 + index * 0.05,
                      ease: [0.25, 0.1, 0.25, 1]
                    }}
                    className="inline-block"
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </motion.h1>
              <motion.p 
                className={`${playfair.className} mt-4 text-xl sm:text-2xl bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 animate-gradient-x`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6,
                  delay: 1.2,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
              >
                Artist & Photographer
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center space-x-2 rtl space-x-reverse px-4">
              <p className={`text-lg sm:text-xl text-gray-300 text-center`}>
                <span className="inline-block">🤍 </span>
                <span className="inline-block">🌷</span>
                وَكانت غامضة، شفّافَة، نقيَّة كَـ زهرة التُّوليب التي تحبها
              </p>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <motion.span
                animate={{ 
                  y: [0, -4, 0],
                  rotate: [0, 3, 0]
                }}
                transition={{ 
                  duration: 2.2, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  times: [0, 0.5, 1]
                }}
                className="inline-block"
              >
                🌷
              </motion.span>
              <p className={`${playfair.className} text-lg sm:text-xl italic text-gray-300`}>
                Like Tulips or more tender
              </p>
              <motion.span
                animate={{ 
                  y: [0, -5, 0],
                  rotate: [0, -2, 0]
                }}
                transition={{ 
                  duration: 1.8, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.7,
                  times: [0, 0.5, 1]
                }}
                className="inline-block"
              >
                🌷
              </motion.span>
            </div>
          </div>
        </motion.div>
      </header>
      
      <div className="container mx-auto px-4 mb-8">
        {/* Beautiful category toggle with switch-like behavior */}
        <div className="mb-12 flex justify-center">
          <motion.div
            className="p-1.5 bg-gray-800/60 rounded-2xl backdrop-blur shadow-xl flex relative overflow-hidden"
            whileHover={{ boxShadow: "0 0 20px rgba(139, 92, 246, 0.2)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_120%,#ec4899,#8b5cf6,#60a5fa)]"></div>
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => {
                  // Add haptic feedback if supported
                  if (window.navigator && window.navigator.vibrate) {
                    window.navigator.vibrate(30);
                  }
                  setFilter(category.id as "paintings" | "clips");
                }}
                className={cn(
                  "relative py-3 px-6 rounded-xl font-medium text-base min-w-[160px] flex items-center justify-center gap-2 transition-all duration-300",
                  filter === category.id 
                    ? "text-white z-10"  
                    : "text-gray-400 hover:text-gray-200"
                )}
                whileTap={{ 
                  scale: 0.95,
                  transition: { type: "spring", stiffness: 500 }
                }}
              >
                {filter === category.id && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl"
                    initial={false}
                    transition={{ 
                      type: "spring", 
                      bounce: 0.15, 
                      duration: 0.6, 
                      damping: 20, 
                      stiffness: 300
                    }}
                  />
                )}
                {/* Enhanced hover effect with sparkles */}
                {filter !== category.id && (
                  <motion.div
                    className="absolute inset-0 opacity-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 rounded-xl"
                    initial={{ opacity: 0 }}
                    whileHover={{ 
                      opacity: 1, 
                      boxShadow: "0 0 15px rgba(236, 72, 153, 0.3)"
                    }}
                    transition={{ duration: 0.3 }}
                  />
                )}
                {/* Sparkle effect on hover */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute h-1 w-1 rounded-full bg-white"
                      initial={{ 
                        x: "50%", 
                        y: "50%", 
                        scale: 0, 
                        opacity: 0
                      }}
                      whileHover={{
                        x: ["50%", `${Math.random() * 100}%`],
                        y: ["50%", `${Math.random() * 100}%`],
                        scale: [0, Math.random() * 2 + 1],
                        opacity: [0, 0.8, 0],
                        transition: {
                          duration: Math.random() * 1 + 1,
                          repeat: Infinity,
                          repeatType: "loop",
                          ease: "easeInOut",
                          times: [0, 0.5, 1]
                        }
                      }}
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                    />
                  ))}
                </motion.div>
                {/* Icon and label with subtle animation */}
                <motion.span
                  className="relative z-10 flex items-center gap-2"
                  animate={{ 
                    y: filter === category.id ? [0, -2, 0] : 0,
                    scale: filter === category.id ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ 
                    duration: 0.4, 
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                    delay: filter === category.id ? 0.15 : 0
                  }}
                >
                  <motion.span
                    animate={{ 
                      rotate: filter === category.id ? [0, -5, 0, 5, 0] : 0,
                      scale: filter === category.id ? [1, 1.2, 1] : 1,
                    }}
                    transition={{ 
                      duration: 0.5, 
                      times: [0, 0.2, 0.5, 0.8, 1],
                      ease: "easeInOut",
                      delay: filter === category.id ? 0.15 : 0
                    }}
                  >
                    {category.icon}
                  </motion.span>
                  {category.label}
                </motion.span>
              </motion.button>
            ))}
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayedItems.map((item, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedItem(index)}
              className="cursor-pointer aspect-square"
            >
              <GalleryItem item={item} index={index} />
            </div>
          ))}
        </div>
        {hasMore && (
          <motion.div
            className="flex justify-center mt-8 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.button
              onClick={loadMoreItems}
              className="relative overflow-hidden group px-8 py-4 rounded-xl text-white font-medium bg-gray-800 border border-purple-500/30"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-2">
                <span>Load More</span>
                <motion.svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  animate={{ 
                    y: [0, -3, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <path d="M12 5v14M5 12h14" />
                </motion.svg>
              </span>
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </motion.button>
          </motion.div>
        )}
        <Dialog open={selectedItem !== null} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="max-w-[95vw] h-[90vh] bg-gray-900/95 border-none p-0 overflow-hidden backdrop-blur-lg">
            <AnimatePresence mode="wait">
              {selectedItem !== null && (
                <motion.div
                  key={selectedItem}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full flex flex-col md:flex-row"
                >
                  <div className="relative flex-grow bg-black/50">
                    <AnimatePresence custom={direction} initial={false}>
                      <motion.div
                        key={selectedItem}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: "spring", stiffness: 300, damping: 30 },
                          opacity: { duration: 0.2 }
                        }}
                        className="absolute inset-0 w-full h-full"
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={1}
                        onDragEnd={(e, { offset, velocity }) => {
                          const swipe = swipePower(offset.x, velocity.x);
                          if (swipe < -swipeConfidenceThreshold) {
                            handleNext();
                          } else if (swipe > swipeConfidenceThreshold) {
                            handlePrevious();
                          }
                        }}
                      >
                        {isLoading && (
                          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm">
                            <div className="scale-[0.5] sm:scale-75">
                              <ElAyashyLoader />
                            </div>
                          </div>
                        )}
                        {filteredItems[selectedItem].type === 'video' ? (
                          <video
                            src={filteredItems[selectedItem].src}
                            controls
                            autoPlay
                            preload="auto" // Auto preload for selected video
                            poster={filteredItems[selectedItem].thumbnail || ''} // Add poster attribute
                            className="w-full h-full object-contain"
                            onLoadedData={() => setIsLoading(false)}
                            onError={() => {
                              console.error(`Error loading video: ${filteredItems[selectedItem].src}`);
                              setIsLoading(false); // Stop loading state even if there's an error
                            }}
                          />
                        ) : (
                          <Image
                            src={filteredItems[selectedItem].src}
                            alt={filteredItems[selectedItem].alt}
                            fill
                            style={{ objectFit: "contain" }}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                            quality={98} // Increased from 90 to 98 for maximum quality in the focused view
                            priority={selectedItem < 3} // Prioritize first 3 images
                            onLoadingComplete={() => setIsLoading(false)}
                            className={cn(
                              "select-none w-full h-full transition-opacity duration-300",
                              loadedItems.has(filteredItems[selectedItem].src) ? "opacity-100" : "opacity-0"
                            )}
                            onLoad={() => handleItemLoad(filteredItems[selectedItem].src)}
                          />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  
                  {/* Info panel */}
                  <motion.div
                    className="bg-gray-800/95 p-6 md:w-1/3 flex flex-col justify-between backdrop-blur-sm"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h2 className={`${playfair.className} text-2xl font-bold mb-2 text-white`}>
                        {filteredItems[selectedItem].date}
                      </h2>
                      <p className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                        {filteredItems[selectedItem].type === 'video' ? (
                          <>
                            <Film size={16} />
                            Clip
                          </>
                        ) : (
                          <>
                            <ImageIcon size={16} />
                            Painting
                          </>
                        )}
                      </p>
                      <p className={cn(
                        inter.className,
                        "text-sm text-white leading-relaxed",
                        filteredItems[selectedItem].isArabic && "text-right direction-rtl"
                      )}>
                        {filteredItems[selectedItem].description}
                      </p>
                    </motion.div>
                    <div className="flex justify-between mt-4 gap-4">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handlePrevious} 
                        className="flex-1 bg-gray-700 text-white hover:bg-gray-600"
                      >
                        <ChevronLeft className="h-4 w-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleNext} 
                        className="flex-1 bg-gray-700 text-white hover:bg-gray-600"
                      >
                        Next
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </motion.div>
                  
                  {/* Navigation buttons */}
                  <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between pointer-events-none px-4">
                    <NavigationButton 
                      onClick={handlePrevious} 
                      icon={<ChevronLeft className="h-8 w-8" />} 
                    />
                    <NavigationButton 
                      onClick={handleNext} 
                      icon={<ChevronRight className="h-8 w-8" />} 
                    />
                  </div>
                  
                  {/* Close button */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 z-50 group"
                  >
                    <div className="relative w-10 h-10">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-75 group-hover:opacity-100 blur-[2px] group-hover:blur-[3px] transition-all duration-300" />
                      <div className="absolute inset-[2px] rounded-full bg-gray-900/90 flex items-center justify-center">
                        <motion.div
                          whileHover={{ rotate: 90 }}
                          transition={{ duration: 0.2 }}
                        >
                          <X className="h-5 w-5 text-white/90 group-hover:text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      </div>
      <ScrollToTop />
    </div>
  )
}

// Add these helper functions
const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};