'use client';

import { useState, useEffect, useLayoutEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import ProjectComponent from '@/components/ProjectComponent';
import LinkBubble from '@/components/LinkBubble';
import TechStack from '@/components/TechStack';
import Sticker from '@/components/Sticker';
import { useMobile } from '@/context/mobileContext';
import { useScreen } from '@/context/screenContext';
import HeroPageLogo from '@/components/HeroPageLogo';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/context/themeContext';
import { usePreload } from '@/context/preloadContext';
import HoppingFish from '@/components/HoppingFish';
import StarFieldOverlay from '@/components/StarFieldOverlay';

function landingPage() {

  const {isMobile} = useMobile()
  const {theme} = useTheme()
  const {pageRevealed} = usePreload()
  const {isTinyMobile} = useMobile()
  const [Selected, setSelected] = useState(1)
  const maxExperience = 2;

  const techStack = [
    { src: '/assets/techstack/FigmaTS.png', desc: 'Figma',},
    { src: '/assets/techstack/ReactTS.png', desc: 'React',},
    { src: '/assets/techstack/AiTS.png', desc: 'Adobe Illustrator',},
    { src: '/assets/techstack/PsTS.png', desc: 'Adobe Photoshop',},
    { src: '/assets/techstack/AffinityTS.png', desc: 'Affinity',},
    { src: '/assets/techstack/TailwindTS.png', desc: 'Tailwind CSS',},
    { src: '/assets/techstack/NextTS.png', desc: 'Next JS',},
    { src: '/assets/techstack/VercelTS.png', desc: 'Vercel',}, 
  ]

  function nexusBG() {
    return(<div className='-z-1'>
              <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} transition={{duration: 0.6}}>
                <StarFieldOverlay count={200}/>
              </motion.div>
              <motion.img className='flex absolute bottom-0 right-0 pointer-events-none will-change-transform w-[clamp(100px,60%,700px)]' src={'assets/nexus/NexusHeaderCloud2.svg'} initial={{y:200, opacity: 0}} animate={{y:10, opacity:1}} exit={{y:300}} transition={{duration:2, type: 'spring', damping: 15, delay:0.35}}/>
              <motion.img className='flex absolute bottom-0 left-0 -scale-x-100 pointer-events-none will-change-transform w-[clamp(100px,60%,700px)]' src={'assets/nexus/NexusHeaderCloud2.svg'} initial={{y:200, opacity: 0}} animate={{y:10, opacity:1}} exit={{y:300}} transition={{duration:2, type: 'spring', damping: 15, delay:0.35}}/>
              <motion.img className='flex absolute bottom-0 right-0 pointer-events-none will-change-transform w-[clamp(100px,45%,500px)]' src={'assets/nexus/NexusHeaderCloud.svg'} initial={{y:200, opacity: 0}} animate={{y:0, opacity: 1}} exit={{y:200}} transition={{type:'spring',  damping: 15, duration: 2, delay: 0.2}}/>
              <motion.img className='flex absolute bottom-0 left-0 -scale-x-100 pointer-events-none will-change-transform w-[clamp(100px,45%,500px)]' src={'assets/nexus/NexusHeaderCloud.svg'} initial={{y:200, opacity: 0}} animate={{y:0, opacity: 1}} exit={{y:200}} transition={{type:'spring',  damping: 15, duration: 2, delay: 0.2}}/>
            </div>)
  }

  function orionBG() {
    return(
      <div>
      </div>
    )
  }

  useLayoutEffect(() => { // Reset scroll position on reload
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="header" className={`"flex overflow-hidden justify-center bg-cover bg-center bg-no-repeat min-h-screen relative ${theme=='dark' ? 'bg-linear-to-b from-[#030303] to-surface-primary' : 'bg-surface-primary'} overflow-hidden"`}>             
        
        <div className={`flex w-full h-full flex-col justify-center items-center bg-surface-primary z-10 `}>
            {/* ========================================== TITLE ========================================== */}            
            <div className={`flex flex-col w-full min-h-screen bg-cover bg-center justify-center items-center z-10 bg-linear-to-b `} >
            <motion.div style={{ position: "absolute", width: "100%", height: "100vh", overflow: "hidden" }} initial={{opacity: 0}} animate={{opacity: pageRevealed ? 1 : 0}} transition={{duration: 0.8}}>
              {isMobile ? 
              <img 
                src={theme == 'dark' ? "/assets/landingpage/Header-Dark.png" : "/assets/landingpage/Header-Light.png"}
                className='absolute w-full h-full object-cover -z-1'/>
              :
              <video
                src={theme == 'dark' ? "/assets/landingpage/HeaderBG-Dark.webm" : "/assets/landingpage/HeaderBGTest.webm"}
                autoPlay={true}
                loop={true}
                muted
                playsInline
                className='absolute w-full h-full object-cover -z-1'
              />}
            </motion.div>
              <div className={`flex flex-col justify-center items-center z-10`}>
                  {<HeroPageLogo/>}
                  <motion.div className='scale-90 flex flex-col items-center justify-center' initial={{y: 20, opacity: 0}} animate={pageRevealed ? {y: 0, opacity: 1} : {y: 20, opacity: 0}} transition={{duration: 0.5, type: 'tween', delay: 0.1}}>
                    <span className={`text-primary font-medium bodyText mt-4 mb-2`}>
                      Tommy <s>Win</s> {' '}Nguyen | UI/UX & Product Designer
                    </span>
                    <span className={`text-primary font-medium bodyText mb-4`}>
                      CS & Figma Campus Leader @ UTD
                    </span>
                  </motion.div>
              </div>
              
              <motion.div className="flex flex-col justify-center items-center z-10 mb-6" initial={{y: 20, opacity: 0}} animate={pageRevealed ? {y: 0, opacity: 1} : {y: 20, opacity: 0}} transition={{duration: 0.5, type: 'tween', delay: 0.25}}>
                  <div className={`flex flex-row flex-wrap h-full w-full items-center justify-center gap-4`}>
                    <LinkBubble name="LinkedIn" image="/assets/general/LinkedInLogo.png" link="https://www.linkedin.com/in/tommy-nguyen-ba899423a"/>
                    <LinkBubble name="GitHub" image="/assets/general/GitHubLogo.png" link="https://github.com/YesMyNameIsMe"/>
                    <LinkBubble name="nguyen424787@gmail.com" image="/assets/general/EmailLogo.png" copyable={true}/>                  
                  </div>
              </motion.div>

            </div>
            {/* =========================================== CONTENT ======================================== */}
            <motion.div className='flex flex-col w-[85%] mt-20 items-center justify-center' initial={{opacity: 0}} animate={{opacity: pageRevealed ? 1 : 0}} transition={{duration: 0.8, delay: 0.2}}>
              {/* ========================================== ABOUT ========================================== */}            
              <div id="about" className={`flex flex-col items-center justify-center bg-surface-primary rounded-2xl drop-shadow-lg ${theme == 'dark' ? 'drop-shadow-gray-900' : ''} p-4`}>            
                <span className={`text-surface-contrast opacity-70 text-2xl justify-between items-center mplus1 w-full flex `}>
                  who am i?
                </span>
                <span className={`text-surface-contrast titleText justify-between items-center mplus1 w-full flex `}>
                  <p>
                    about
                  </p>
                  <p className='text-4xl'>
                    01
                  </p>
                </span>
                <div className={`flex ${isMobile ? 'flex-col' : ''} mt-4 gap-8 relative w-full items-center justify-center p-4`}>
                  {/* Text Container */}
                  <div className={`flex flex-col relative w-full font-regular`}>
                    <h1 className="flex flex-col text-surface-contrast "> 
                      <span className={` ${isTinyMobile ? 'text-md' : isMobile ? 'text-lg' : 'text-xl'} `}>
                        Hello! My name is Tommy Nguyen and I’m a {' '}
                        <span className="font-bold">Computer Science Major at UTD, </span>
                        and I specialize in {' '}
                        <span className="font-bold">UI/UX Design. </span>
                        I love designing and creating concepts, which is particularly useful in {' '}
                        <span className="font-bold">Front-End Development</span>
                        , as well as creating {' '}
                        <span className="font-bold">Graphics </span>
                        for my works and projects. I've always been designing ever since I was a kid, so you could say this is my life's ambition!
                      </span>
                      <Link href="/about" className={`w-fit mt-4 bg-surface-contrast p-2 text-surface-primary hover:scale-105 transition duration-300
                                          ${isTinyMobile ? 'text-md' : isMobile ? 'text-lg' : 'text-xl'} underpText`}>
                        Wanna Know More About Me? →
                      </Link>
                    </h1> 
                    <h1 className="flex-col my-4 text-surface-contrast"> 
                      <span className={`text-surface-contrast opacity-70 text-2xl justify-between items-center mplus1 w-full flex mb-2`}> 
                        my design philosophy
                      </span> 
                      <span className={`font-regular ${isTinyMobile ? 'text-md' : isMobile ? 'text-lg' : 'text-xl'}`}>
                        My philosophy is rooted in creating {' '}
                        <span className="font-bold">connections </span>
                        I believe the best designs are the ones that feel {' '}
                        <span className="font-bold">intuitive, engaging, and human. </span>
                        In other words, I strive to create experiences that people will {' '}
                        <span className="font-bold">remember {' '}</span>
                        and {' '}
                        <span className="font-bold">resonate </span>
                        with.
                      </span>
                    </h1> 
                  </div>
                  {/* Image Container */}
                  <img className='w-[clamp(100px,50%,350px)]' src={theme == 'dark' ? "assets/general/walk_anim_dark.gif" : "assets/general/walk_anim.gif"}/>
                </div>
              </div>
              {/* ========================================== PROJECTS ========================================== */}            
              <div id="projects" className={`mt-20 flex flex-col items-center justify-center bg-surface-primary rounded-2xl drop-shadow-lg h-full w-full ${theme == 'dark' ? 'drop-shadow-gray-900' : ''} p-4`}>            
                <span className={`text-surface-contrast opacity-70 text-2xl justify-between items-center mplus1 w-full flex `}>
                  my work
                </span>
                <span className={`text-surface-contrast titleText justify-between items-center mplus1 w-full flex `}>
                  <p>
                    projects
                  </p>
                  <p className='text-4xl'>
                    02
                  </p>
                </span>
                <div className="mt-10 flex flex-col min-w-[300px] gap-10 flex-wrap items-start justify-center ">
                  <ProjectComponent backgroundElement={orionBG()} background='bg-[#325949]' link="/orion" title="utd orion redesign" img="/assets/general/OrionSticker.svg" description="Redesigning UTD's student portal" mockup='/assets/landingpage/OrionMockUp.png' newest={true}/>
                  <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-10 w-full`}>
                    <ProjectComponent backgroundElement={nexusBG()} background={`bg-linear-to-b from-darkestBlue to-darkBlue `} link="/nexus#header" title="nexus" img="/assets/general/NexusSticker.svg" description="A website for students to easily stay on top of classes" mockup='/assets/landingpage/NexusMockUp.png'/>
                    <ProjectComponent bgImage="url('/assets/landingpage/LoreBGImage.svg')" link="/lore#header" title="lore" img="/assets/general/LoreSticker.svg" description="Mobile party game app that uses AI to generate stories" mockup='/assets/landingpage/LoreMockUp.png' phone={true}/>
                  </div>
                </div>
              </div>
              {/* ========================================== EXPERIENCE ========================================== */}            
              <div id="experience" className={`mt-20 flex flex-col w-full items-center justify-center bg-surface-primary rounded-2xl drop-shadow-lg ${theme == 'dark' ? 'drop-shadow-gray-900' : ''} p-4`}>            
                <span className={`text-surface-contrast opacity-70 text-2xl justify-between items-center mplus1 w-full flex `}>
                  where i've been
                </span>
                <span className={`text-surface-contrast titleText justify-between items-center mplus1 w-full flex `}>
                  <p>
                    experience
                  </p>
                  <p className='text-4xl'>
                    03
                  </p>
                </span>
                <div className='flex flex-col w-full'>
                  <div className={`flex ${isMobile ? "flex-col" : "flex-row"} w-full min-w-[300px] items-center justify-center gap-20`}>
                    {/* Experience Box */}
                    <div className="flex flex-3 w-full h-full min-h-[375px] mt-5 relative"> {/* Experience Div */}
                      <div className="flex flex-col w-full h-full">

                          <AnimatePresence>
                            <motion.div className='flex flex-col font-medium text-white justify-center w-full h-full min-h-[375px] bg-black p-12' initial={{y: 20, opacity: 0}} animate={{y:0, opacity:1}} transition={{duration: .5}}>
                              <h1 className="flex flex-col w-full h-full">
                                <span className={`flex flex-row w-full justify-between h-full text-white font-bold headingText `}> 
                                  <span className='flex flex-col font-black'>
                                    ASSOCIATION FOR COMPUTING MACHINERY @ UTD
                                    <span className={`text-white font-medium bodyText`}>
                                      Development Officer
                                    </span>
                                    <span className={`text-white font-medium bodyText`}>
                                      June 19, 2025 -{' '}
                                      <span className="bg-white text-black rounded-full px-3">
                                        Present
                                      </span>
                                    </span>
                                  </span>
                                  <div className='flex flex-row'>
                                    <img src="/assets/landingpage/ACM Logo.svg"/>
                                  </div>
                                </span> 
                                <span className={`text-white font-medium bodyText ml-4`}>
                                  <li className="mt-4">
                                    Developed a website under ACM UTD, apart of the largest international computing society. I operate as a frontend-developer and designer.
                                  </li>
                                  <li>
                                    Collaborated with a team of other developers in implementing features and designs for the website using {' '}
                                    <span className="font-bold">
                                    React.
                                    </span>
                                  </li>
                                  <li>
                                    Undertook a complete re-design of preexisting pages as well as prototyping of new pages using {' '}
                                    <span className="font-bold">
                                    Figma.
                                    </span>
                                  </li>
                                </span>
                              </h1>
                            </motion.div>
                          </AnimatePresence>
                        
{/*                           <AnimatePresence>
                            <motion.div className='flex flex-col font-medium w-full h-full min-h-[375px] bg-surface-primary border-surface-contrast p-12' initial={{y: 20, opacity: 0}} animate={{y:0, opacity:1}} transition={{duration: .5}}>
                              <h1 className="flex flex-row text-surface-contrast justify-between w-full h-full ">
                                <span className={`flex mplus1 mb-4 ${isTinyMobile ? 'text-2xl' : 'text-3xl'}  items-end`}> 
                                  nothing here! 
                                  {!isTinyMobile && 
                                  <span className={`font-medium ${isTinyMobile ? 'text-md' : 'text-xl'}  ml-4`}>
                                    (for now...)
                                  </span>}
                                </span> 
                                <div className='flex flex-row justify-center items-center'>
                                  <span className={`${isTinyMobile ? 'text-3xl' : 'text-4xl'}`}>
                                    ?
                                  </span>
                                </div>
                              </h1>
                            </motion.div>
                          </AnimatePresence> */}
                        
                      </div> 
                    </div>
                  </div>
                </div>
              </div>
              {/* ========================================== TECH STACK ================================= */}            
              <div id="techstack" className={`my-20 flex flex-col w-full items-center justify-center bg-surface-primary rounded-2xl drop-shadow-lg ${theme == 'dark' ? 'drop-shadow-gray-900' : ''} p-4`}>            
                <span className={`text-surface-contrast opacity-70 text-2xl justify-between items-center mplus1 w-full flex `}>
                  what i use
                </span>
                <span className={`text-surface-contrast titleText justify-between items-center mplus1 w-full flex `}>
                  <p>
                    tech stack
                  </p>
                  <p className='text-4xl'>
                    04
                  </p>
                </span>
                <div className="mt-10 min-w-[300px] flex flex-wrap items-center justify-center relative w-full">
                    <TechStack block={techStack}/>
                </div>
              </div>
            </motion.div>
        </div>

    </div>
  )
}

export default landingPage