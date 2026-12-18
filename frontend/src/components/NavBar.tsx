'use client';

import Link from 'next/link';
import { HiMenu } from 'react-icons/hi';
import { useMobile } from '@/context/mobileContext';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useTheme } from '@/context/themeContext';
import { usePathname } from 'next/navigation'

// Scroll distance (px) over which the navbar background fades from 0 to 1.
const FADE_DISTANCE = 100;

function NavBar() {
  const {theme} = useTheme();
  const {isMobile} = useMobile();
  const {isTinyMobile} = useMobile();
  const [isOpen, setOpen] = useState(false)
  const sideBarRef = useRef<HTMLDivElement | null>(null)
  const pathname = usePathname()

  // Background opacity follows the scroll position (no re-renders).
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Tracks the number of pixels scrolled vertically
      setScrollY(window.scrollY); 
    };

    // Attach the listener when the component mounts
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Clean up the listener when the component unmounts to prevent memory leaks
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (sideBarRef.current && !sideBarRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [])

  useEffect(() => {
      if(isOpen) {
          document.body.style.overflow = 'hidden'
      }

      return () => {
          document.body.style.overflow = 'auto';
      }
  }, [isOpen])

  return (
    // ------------------------------------------- MOBILE ---------------------------------------------
  <>
    <AnimatePresence>
    {
      <motion.div className={`w-full justify-start items-center flex flex-row fixed z-50 h-[75px] ${pathname == '/' ? scrollY > 0 ? 'bg-surface-primary' : 'bg-transparent' : 'bg-surface-primary'} transition duration-500`}
                  initial={{opacity: 0}} animate={{opacity:1}} transition={{duration: .5}} exit={{opacity: 0}}>
        <div className="flex w-full justify-between items-center fixed z-100">
          <HiMenu className={`flex cursor-pointer justify-start ml-4 ${scrollY == 0 && theme=='light' && pathname == '/' ? "text-white" : "text-primary"}`} onClick={() => setOpen(!isOpen)} size={35}/>
          
          {(pathname == '/' ? scrollY > 0 : true) && 
          <Link href="/#header" className="flex justify-end items-end mr-4">
            <motion.img className="scale-80" src={`${theme == 'dark' ? "/assets/general/NavBarLogo-Dark.svg" : "/assets/general/NavBarLogo-Light.svg"}`} alt="Logo" style={{cursor: 'pointer'}} />
          </Link>}

          <div>
          </div>
        </div>
          <AnimatePresence>
            {isOpen && 
            <motion.div className={`fixed w-full flex backdrop-brightness-20 inset-0 z-100`} initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} transition={{duration: 0.5}}>
              <motion.div className={`flex flex-col ${isMobile ? 'w-[60%]' : 'w-[25%]'} bg-surface-primary`} style={{minHeight: '100vh'}}
                          initial={{x: -300}} animate={{x: -15}} exit={{x:-370}} transition={{duration: 0.7, type: 'spring', bounce: 0.3}}>
                <HiMenu className="flex cursor-pointer mt-6 ml-8 absolute text-primary" onClick={() => setOpen(!isOpen)} size={35}/>
                {/* ------------------------------------ TEXT -------------------------------------*/}
                <div className={`flex flex-col gap-20 mt-30 ml-10 text-primary font-bold ${isTinyMobile ? 'text-xl' : 'text-3xl'} `}  ref={sideBarRef}>
                  <Link href="/about">
                    <span className="underlineText">
                      ABOUT
                    </span>
                  </Link>
                  <Link href="/#projects">
                    <span className="underlineText">
                      PROJECTS
                    </span>
                  </Link>
                  <Link href="/#experience">
                    <span className="underlineText">
                      EXPERIENCE
                    </span>
                  </Link>
                </div>
              </motion.div>
            </motion.div>}
          </AnimatePresence>
      </motion.div>}
    </AnimatePresence>
  </> 
  )
}

export default NavBar;