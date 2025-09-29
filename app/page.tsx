"use client";

import { useState } from "react";
import { Menu, Search, ShoppingCart, User } from "lucide-react";


export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#333] overflow-hidden">
      <div className="bg-[#8A63D2] text-[#333] py-2 text-1xl flex items-center justify-between font-bold px-6">
        <h3 className="flex-1 text-center font-bold block md:hidden">Free Shipping Over 500</h3>
        <h3 className="flex-1 text-center font-bold hidden md:block">Free Shipping Over 500</h3>
        <div className="flex-1 text-center font-bold hidden md:block">
          Free smoothie bottle <span className="font-bold opacity-80 ml-1">with a 20-pack order</span>
        </div>
        <h3 className="flex-1 text-center font-bold hidden md:block">Free Shipping Over 500</h3>
      </div>
      {/* Decorative purple triangles bar */}
      <div className="flex w-full relative z-20" style={{ marginBottom: '-5px' }}>
        {Array.from({ length: 180 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: "7px solid #8A63D2",
              marginTop: 0,
              marginBottom: -1,
            }}
          />
        ))}
      </div>
      <nav className="bg-white py-4 px-8 flex items-center justify-between shadow-sm relative z-10" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
        {/* Hamburger menu for mobile */}
        <div className="md:hidden flex items-center">
          <button suppressHydrationWarning={true} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#333] focus:outline-none">
            <Menu size={28} />
          </button>
        </div>

        {/* Foora Logo - Centered on both mobile and desktop */}
        <div className="absolute left-1/2 transform -translate-x-1/2 font-outfit text-2xl md:text-3xl font-bold text-[#333] tracking-wide">
          Foora
        </div>

        {/* Desktop Navigation Links (hidden on mobile) */}
        <div className="hidden md:flex items-center space-x-8 text-lg font-medium">
          <a href="#" className="text-[#333] hover:text-[#8A63D2] transition-colors">Shop</a>
          <a href="#" className="text-[#333] hover:text-[#8A63D2] transition-colors">About Us</a>
          <div className="relative group">
            <a href="#" className="text-[#333] hover:text-[#8A63D2] transition-colors flex items-center">
              Flavours
              <svg className="ml-1 w-4 h-4 text-[#8A63D2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </a>
            <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg hidden group-hover:block transition-all duration-300 ease-in-out">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Berry Beets</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mango Passion</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Happy Apple</a>
            </div>
          </div>
          <a href="#" className="text-[#333] hover:text-[#8A63D2] transition-colors">Learn</a>
          <a href="#" className="text-[#333] hover:text-[#8A63D2] transition-colors">Our Story</a>
          <a href="#" className="text-[#333] hover:text-[#8A63D2] transition-colors">Contact</a>
        </div>

        {/* Search, Cart, User Icons (right end) */}
        <div className="flex items-center space-x-4 md:space-x-6 text-lg">
          <button suppressHydrationWarning={true} className="flex items-center space-x-1 text-[#333] hover:text-[#8A63D2] transition-colors cursor-pointer bg-transparent border-none p-0 font-medium">
            <Search size={18} />
          </button>
          <button suppressHydrationWarning={true} className="flex items-center space-x-1 text-[#333] hover:text-[#8A63D2] transition-colors cursor-pointer bg-transparent border-none p-0 font-medium">
            <ShoppingCart size={18} />
          </button>
          <button suppressHydrationWarning={true} className="flex items-center space-x-1 text-[#333] hover:text-[#8A63D2] transition-colors cursor-pointer bg-transparent border-none p-0 font-medium">
            <User size={18} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <div className={`fixed inset-0 bg-black bg-opacity-50 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden transition-transform duration-300 ease-in-out mobile-menu-backdrop`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Mobile Side Menu */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-white shadow-lg ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden transition-transform duration-300 ease-in-out mobile-menu`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-outfit text-2xl font-bold text-[#333]">Menu</h2>
          <button suppressHydrationWarning={true} onClick={() => setIsMobileMenuOpen(false)} className="text-[#333] focus:outline-none">
            <Menu size={28} />
          </button>
        </div>
        <nav className="flex flex-col p-4 space-y-2">
          <a href="#" className="block px-4 py-2 text-lg text-[#333] hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Shop</a>
          <a href="#" className="block px-4 py-2 text-lg text-[#333] hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
          <div className="relative group">
            <button suppressHydrationWarning={true} className="w-full text-left px-4 py-2 text-lg text-[#333] hover:bg-gray-100 rounded-md flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
              Flavours
              <svg className="ml-1 w-4 h-4 text-[#8A63D2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div className="pl-6 mt-1 space-y-1">
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Berry Beets</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Mango Passion</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Happy Apple</a>
            </div>
          </div>
          <a href="#" className="block px-4 py-2 text-lg text-[#333] hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Learn</a>
          <a href="#" className="block px-4 py-2 text-lg text-[#333] hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a>
          <a href="#" className="block px-4 py-2 text-lg text-[#333] hover:bg-gray-100 rounded-md" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
        </nav>
      </div>

      <main className="relative flex flex-col items-center pt-8 pb-32 px-4 md:px-8 bg-[#F8F5EE] min-h-[50vh] md:min-h-[100vh]">
  <div
    className="pointer-events-none select-none"
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: "-60px",
      width: "100%",
      display: "flex",
      justifyContent: "center",
      zIndex: 30,
      pointerEvents: "none",
    }}
  >
    <div className="relative w-full flex justify-center items-end" style={{ height: 0 }}>
      {/* Left Smoothie */}
      <img
        src="/img1.png"
        alt="Berry Beets Smoothie"
        width={500}
        height={380}
        className="hidden md:block absolute left-[1%] bottom-0 rotate-[-20deg] z-30"
        draggable={false}
      />
      <img
        src="/img1.png"
        alt="Berry Beets Smoothie"
        className="hidden md:hidden absolute left-[-80px] bottom-10 w-[270px] h-auto z-30"
        draggable={false}
      />

      {/* Vitring (show on all screens, adjust position for mobile/desktop) */}
      <img
        src="/vitring.png"
        alt="Vitring"
        width={220}
        height={220}
        className="
          absolute
          z-30
          left-[50px]
          -translate-x-1/2
          bottom-[120px]
          w-[120px] h-[120px]
          md:left-[30%]
          md:bottom-[250px]
          md:w-[220px] md:h-[220px]
        "
        draggable={false}
      />

      {/* Center Smoothie */}
      <img
        src="/img2.png"
        alt="Mango Passion Smoothie"
        width={480}
        height={200}
        className="absolute bottom-0 left-[45%] -translate-x-1/2 rotate-[15deg] z-40 w-[180px] h-auto md:w-[480px]"
        draggable={false}
      />

      {/* Party Banner (hide mobile) */}
      <img
        src="/partybanner.png"
        alt="Party Banner"
        width={550}
        height={50}
        className="absolute left-[45%] bottom-[-100px] rotate-[9deg] z-10 hidden md:block"
        draggable={false}
      />
      <img
        src="/partybanner.png"
        alt="Party Banner"
        className="block md:hidden absolute left-1/2 -translate-x-1/2 bottom-[-60px] w-[220px] h-auto rotate-[6deg] z-10"
        draggable={false}
      />

      {/* Right Smoothie */}
      <img
        src="/img4.png"
        alt="Happy Apple Smoothie"
        width={480}
        height={380}
        className="hidden md:block absolute right-[2%] bottom-0 rotate-[11deg] z-30"
        draggable={false}
      />
      <img
        src="/img4.png"
        alt="Happy Apple Smoothie"
        className="block md:hidden absolute right-0 bottom-0 w-[120px] h-auto z-30"
        draggable={false}
      />
    </div>
  </div>

  {/* Heading Section */}
  <div className="relative flex items-center justify-center mt-8 md:mt-12 z-10 px-4">
    <h1 className="font-outfit text-4xl sm:text-5xl md:text-8xl font-bold text-[#333] text-center leading-tight">
      <span
        className="relative inline-block left-0 md:left-[-10rem] transition-all duration-300"
        style={{ left: undefined }}
      >
        Organic Fruit
      </span>
      <br />
      Nutrition
    </h1>
    <img
      src="/starpng.png"
      alt="Star"
      className="absolute w-[100px] h-[72px] top-[-50px] right-[-4rem] md:w-[250px] md:h-[150px] md:top-[-15%] md:right-[-10rem]"
      draggable={false}
    />
  </div>

  {/* Mobile CTA Section */}
  <div className="block md:hidden mt-8 px-4 z-20 relative">
    <div className="text-center mb-8">
      <p className="text-base sm:text-lg font-semibold text-[#333] max-w-sm mx-auto">
        Make your kids happy just with a veggie-fruit smoothie.
      </p>
    </div>
    <div className="relative flex flex-col items-center">
      <div className="flex w-full justify-center absolute -top-2 left-0 right-0 z-10 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`top-tri-mobile-${i}`}
            style={{
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderBottom: "7px solid #3E2412",
              marginLeft: -1,
              marginRight: -1,
            }}
          />
        ))}
      </div>
      <div className="flex">
              <div className="relative">
                <button suppressHydrationWarning={true} className="bg-[#3E2412] text-white font-bold py-5 px-16 rounded-lg flex items-center shadow-lg transition-colors duration-300 relative z-20">
                  Start Shaking
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
                
              </div>
            </div>
      <div className="flex w-full justify-center absolute -bottom-2 left-0 right-0 z-10 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`bottom-tri-mobile-${i}`}
            style={{
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: "7px solid #3E2412",
              marginLeft: -1,
              marginRight: -1,
            }}
          />
        ))}
      </div>
    </div>
  </div>
  <div className="hidden md:block absolute top-1/3 right-[25%] transform -translate-y-1/2 flex flex-col items-center z-20" style={{ top: 'calc(33.333% + 170px)' }}>
          <p
            className="text-lg font-semibold text-[#333] mt-0"
            style={{ width: '16rem', wordBreak: 'break-word', overflowWrap: 'break-word', textAlign: 'left' }}
          >
            Make your kids happy just with a veggie-fruit smoothie.
          </p>
          <div className="relative mt-8 flex flex-col items-center">
            <div className="flex w-full justify-center absolute -top-2 left-0 right-0 z-10 pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={`top-tri-${i}`}
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "7.5px solid transparent",
                    borderRight: "7.5px solid transparent",
                    borderBottom: "8.9px solid #3E2412",
                    marginLeft: -1,
                    marginRight: -1,
                  }}
                />
              ))}
            </div>
            <div className="flex">
              <div className="relative">
                <button suppressHydrationWarning={true} className="bg-[#3E2412] text-white font-bold py-5 px-16 rounded-lg flex items-center shadow-lg transition-colors duration-300 relative z-20">
                  Start Shaking
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
                
              </div>
            </div>
            <div className="flex w-full justify-center absolute -bottom-2 left-0 right-0 z-10 pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={`bottom-tri-${i}`}
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "7.5px solid transparent",
                    borderRight: "7.5px solid transparent",
                    borderTop: "8.9px solid #3E2412",
                    marginLeft: -1,
                    marginRight: -1,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
</main>

      <div style={{ position: "relative", top: "8px", width: "100%", overflow: "hidden" }}>
        <svg width="1920" height="40" xmlns="http://www.w3.org/2000/svg">
          <polygon
            points={
              Array.from({ length: 161 }).map((_, i) => {
                const x = (i * 1920) / 160;
                const y = i % 2 === 0 ? 32 : 20;
                return `${x},${y}`;
              }).join(" ") + " 1920,32 0,32"
            }
            fill="white"
            stroke="white"
            strokeWidth="1"
          />
          <polyline
            points={
              Array.from({ length: 161 }).map((_, i) => {
                const x = (i * 1920) / 160;
                const y = i % 2 === 0 ? 32 : 20;
                return `${x},${y}`;
              }).join(" ")
            }
            fill="none"
            stroke="black"
            strokeWidth="1"
          />
        </svg>
      </div>

    <section className="relative bg-white py-16 px-4 md:px-8 flex flex-col md:flex-row items-center justify-center min-h-[500px]">
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src="/smoothies.png"
          alt="Smoothie Variety Pack"
          width={400}
          height={400}
          className="shadow-xl rounded-lg"
        />
      </div>
      <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left relative pl-0 md:pl-16">
        <h2 className="font-outfit text-4xl md:text-5xl font-bold text-[#333] leading-tight">
          Real Fruit + Veg <br /> Nothing artificial.
        </h2>
        <p className="text-base md:text-lg text-[#666] mt-4 md:mt-6 max-w-md">
          Ten guilt-free, delicious flavours with a variety of fruit + veg. And the best part? They're so tasty your kids won't realise.
        </p>
        <div className="relative mt-6 md:mt-8 flex flex-col items-center w-full max-w-xs">
          <svg
            width="100%"
            height="12"
            viewBox="0 0 240 12"
            xmlns="http://www.w3.org/2000/svg"
            className="block"
            style={{ minWidth: "180px", maxWidth: "100%" }}
            preserveAspectRatio="none"
          >
            <polyline
              points={
                Array.from({ length: 41 }).map((_, i) => {
                  const x = (i * 240) / 40;
                  const y = i % 2 === 0 ? 12 : 0;
                  return `${x},${y}`;
                }).join(" ")
              }
              fill="none"
              stroke="#333"
              strokeWidth="1"
            />
          </svg>
          <button
            className="w-full bg-white text-[#333] font-bold py-3 px-8 flex items-center justify-center text-base border-x-2 border-[#333] rounded-none"
            style={{
              borderTop: "none",
              borderBottom: "none",
              borderRadius: 0,
            }}
            suppressHydrationWarning={true}
          >
            Shop All Flavours
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
          <svg
            width="100%"
            height="12"
            viewBox="0 0 240 12"
            xmlns="http://www.w3.org/2000/svg"
            className="block"
            style={{ minWidth: "180px", maxWidth: "100%" }}
            preserveAspectRatio="none"
          >
            <polyline
              points={
                Array.from({ length: 41 }).map((_, i) => {
                  const x = (i * 240) / 40;
                  const y = i % 2 === 0 ? 0 : 12;
                  return `${x},${y}`;
                }).join(" ")
              }
              fill="none"
              stroke="#333"
              strokeWidth="1"
            />
          </svg>
        </div>
        <div className="absolute -bottom-20 md:-bottom-16 right-2 md:right-8 lg:right-16">
          <img
            src="/strawberrypng.png"
            alt="Strawberry Icon"
            width={100}
            height={100}
            className="relative right-2 md:right-6 lg:right-12"
            style={{}}
          />
        </div>
      </div>
    </section>

    <section className="bg-white py-16 px-4 md:px-8 text-center relative overflow-hidden">
    {/* <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 px-4 md:px-8"> */}
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 space-y-4 md:space-y-0">
  {/* Heading */}
  <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-bold text-[#333] relative z-20 mr-0 md:mr-4 text-center md:text-left w-full md:w-auto">
  Flavours to Go
</h2>


  {/* Zig-zag SVG */}
  <div className="flex items-center justify-center md:justify-start relative z-20 w-full md:w-auto">
    <svg
      width="100%"
      height="20"
      viewBox="0 0 300 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="max-w-[300px] mx-auto md:mx-0"
    >
      <polyline
        points={Array.from({ length: 21 })
          .map((_, i) => {
            const x = (i * 300) / 20;
            const y = i % 2 === 0 ? 16 : 0;
            return `${x},${y}`;
          })
          .join(" ")}
        fill="none"
        stroke="black"
        strokeWidth="2"
      />
    </svg>
  </div>

  {/* Paragraph */}
  <p className="text-sm sm:text-base md:text-lg text-[#666] max-w-full md:max-w-xs text-center md:text-left z-20">
    Delicious variety of fruit + veg with the fibre, vitamins, and minerals.
  </p>
</div>




      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mt-12">
        <div className="flex flex-col items-center">
          <img src="/img4.png" alt="Tropical Punch" width={350} height={750} className="drop-shadow-lg" />
          <button
            className="bg-[#F5F2D8] text-[#333] font-fredoka font-bold text-base py-2 px-4 mt-4 border-2 border-[#333] rounded-[5px]"
            style={{ backgroundColor: "#F5F2D8", boxShadow: "0 0 0 4px #F5F2D8" }}
            suppressHydrationWarning={true}
          >
            Tropical Punch
          </button>
        </div>
        <div className="flex flex-col items-center">
          <img src="/img5.png" alt="Happy Apple" width={350} height={750} className="drop-shadow-lg" />
          <button
            className="bg-[#EAF7D4] text-[#333] font-fredoka font-bold text-base py-2 px-4 mt-4 border-2 border-[#333] rounded-[5px]"
            style={{ backgroundColor: "#EAF7D4", boxShadow: "0 0 0 4px #EAF7D4" }}
            suppressHydrationWarning={true}
          >
            Happy Apple
          </button>
        </div>
        <div className="flex flex-col items-center">
          <img src="/img6.png" alt="Mango Passion" width={350} height={750} className="drop-shadow-lg" />
          <button
            className="bg-[#F7E0D4] text-[#333] font-fredoka font-bold text-base py-2 px-4 mt-4 border-2 border-[#333] rounded-[5px]"
            style={{ backgroundColor: "#F7E0D4", boxShadow: "0 0 0 4px #F7E0D4" }}
            suppressHydrationWarning={true}
          >
            Mango Passion
          </button>
        </div>
        <div className="flex flex-col items-center">
          <img src="/img7.png" alt="Chocberry Shake" width={350} height={750} className="drop-shadow-lg" />
          <button
            className="bg-[#D4EAF7] text-[#333] font-fredoka font-bold text-base py-2 px-4 mt-4 border-2 border-[#333] rounded-[5px]"
            style={{ backgroundColor: "#D4EAF7", boxShadow: "0 0 0 4px #D4EAF7" }}
            suppressHydrationWarning={true}
          >
            Chocberry Shake
          </button>
        </div>
        <div className="flex flex-col items-center">
          <img src="/img1.png" alt="Berry Beets" width={350} height={750} className="drop-shadow-lg" />
          <button
            className="bg-[#EED4F7] text-[#333] font-fredoka font-bold text-base py-2 px-4 mt-4 border-2 border-[#333] rounded-[5px]"
            style={{ backgroundColor: "#EED4F7", boxShadow: "0 0 0 4px #EED4F7" }}
            suppressHydrationWarning={true}
          >
            Berry Beets
          </button>
        </div>
      </div>

    </section>
      <div style={{ position: "relative", top: "-42px", width: "100%", overflow: "hidden" }}>
        <svg width="1920" height="40" xmlns="http://www.w3.org/2000/svg">
          <polygon
            points={
              Array.from({ length: 161 }).map((_, i) => {
                const x = (i * 1920) / 160;
                const y = i % 2 === 0 ? 32 : 20;
                return `${x},${y}`;
              }).join(" ") + " 1920,32 0,32"
            }
            fill="#4A2D2A"
            stroke="none"
            strokeWidth="1"
          />
        </svg>
      </div>
      <section className="bg-[#4A2D2A] text-white py-7 px-3 md:px-8 relative overflow-visible -mt-[50px]">
  <div className="flex flex-col md:flex-row items-center justify-center gap-10 relative z-20">
    
    {/* Features Section */}
    <div
      className="
        md:w-1/2 
        flex flex-row md:flex-col 
        items-center md:items-start 
        text-center md:text-left 
        gap-6 md:gap-5
        w-full
        justify-center
        md:justify-start
        px-0 md:px-10
      "
      style={{ position: "relative", left: "0" }}
    >
      {/* Gluten Free */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 w-full md:w-auto justify-center">
        <img src="/glutenfree.png" alt="Gluten Free Icon" className="w-16 h-16 md:w-20 md:h-20" />
        <div>
          <h3 className="font-bold text-base md:text-lg">Gluten Free</h3>
          <p className="text-xs md:text-sm opacity-80">Self explanatory</p>
        </div>
      </div>

      {/* All Natural */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 w-full md:w-auto justify-center">
        <img src="/natural.png" alt="All Natural Icon" className="w-16 h-16 md:w-20 md:h-20" />
        <div>
          <h3 className="font-bold text-base md:text-lg">All Natural</h3>
          <p className="text-xs md:text-sm opacity-80">No artificial colours</p>
        </div>
      </div>

      {/* No Added Sugar */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 w-full md:w-auto justify-center">
        <img src="/nosugar.png" alt="No Added Sugar Icon" className="w-16 h-16 md:w-20 md:h-20" />
        <div>
          <h3 className="font-bold text-base md:text-lg">Sugar Free</h3>
          <p className="text-xs md:text-sm opacity-80">Real fruit + veg.</p>
        </div>
      </div>
    </div>
        {/* Right: Sampler Pack */}
        <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left relative w-full">
          <h2 className="font-outfit text-3xl md:text-4xl font-bold leading-tight mb-2">
            Smoothie <br /> Sampler Pack
          </h2>
          <p className="text-base md:text-lg opacity-90 max-w-md relative z-10">
            Try all 5 smoothie flavours! An easy, guilt free way to get your kids consuming more fruit + veg without the arguments!
          </p>
          {/* Watermelon: Only absolutely positioned on desktop, static below text on mobile */}
          <img
            src="/watermelon.png"
            alt="Watermelon Slice"
            width={96}
            height={96}
            className="mt-4 block mx-auto md:mt-0 md:absolute md:-bottom-6 md:right-20 md:transform md:translate-x-1/2 z-0"
          />
        </div>
      </div>
    </section>
    <div style={{ position: "relative", top: "-8px", width: "100%", overflow: "hidden" }}>
  <svg
    width="1920"
    height="40"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transform: "scaleY(-1)" }}
  >
    <polygon
      points={
        Array.from({ length: 161 }).map((_, i) => {
          const x = (i * 1920) / 160;
          const y = i % 2 === 0 ? 32 : 20;
          return `${x},${y}`;
        }).join(" ") + " 1920,32 0,32"
      }
      fill="#4A2D2A"
      stroke="none"
      strokeWidth="1"
    />
  </svg>
</div>

    <section className="bg-[#F8F5EE] py-16 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
          <h1 className="font-outfit text-6xl md:text-7xl font-bold text-[#333] leading-tight mb-8">
            Good for your <br /> kids Health, Good <br /> for the Planet.
          </h1>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
            <button
              className="text-[#333] font-bold py-2 px-6 shadow-md border-2 border-black"
              style={{
                backgroundColor: "#E6C89F",
                borderRadius: "7px",
              }}
              suppressHydrationWarning={true}
            >
              Rip
            </button>
            <button
              className="text-[#333] font-bold py-2 px-6 shadow-md border-2 border-black"
              style={{
                backgroundColor: "#C89EDB",
                borderRadius: "7px",
              }}
              suppressHydrationWarning={true}
            >
              Tip
            </button>
            <button
              className="text-[#333] font-bold py-2 px-6 shadow-md border-2 border-black"
              style={{
                backgroundColor: "#9EC8DB",
                borderRadius: "7px",
              }}
              suppressHydrationWarning={true}
            >
              Shake
            </button>
            <button
              className="text-[#333] font-bold py-2 px-6 shadow-md border-2 border-black"
              style={{
                backgroundColor: "#A6D49F",
                borderRadius: "7px",
              }}
              suppressHydrationWarning={true}
            >
              Sip
            </button>
          </div>
          <p className="text-lg text-[#666] max-w-md mx-auto lg:mx-0 mb-10">
            Breakfast in a hurry, a lunchbox treat, an after-school snack and super fun, interactive activity, or post-sports replenishment.
          </p>
          <div className="relative inline-block">
            <svg
              width="100%"
              height="12"
              viewBox="0 0 240 12"
              xmlns="http://www.w3.org/2000/svg"
              className="block absolute -top-2 left-0 right-0"
              style={{ minWidth: "200px", maxWidth: "100%" }}
              preserveAspectRatio="none"
            >
              <polyline
                points={
                  Array.from({ length: 41 }).map((_, i) => {
                    const x = (i * 240) / 28;
                    const y = i % 2 === 0 ? 12 : 0;
                    return `${x},${y}`;
                  }).join(" ")
                }
                fill="none"
                stroke="#333"
                strokeWidth="1"
              />
            </svg>
            <button
            className="w-full bg-white text-[#333] font-bold py-3 px-8 flex items-center justify-center text-base border-x-2 border-[#333] rounded-none"
            style={{
              borderTop: "none",
              borderBottom: "none",
              borderRadius: 0,
            }}
            suppressHydrationWarning={true}
          >
            Shop Foora Now
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
            <svg
              width="100%"
              height="12"
              viewBox="0 0 240 12"
              xmlns="http://www.w3.org/2000/svg"
              className="block absolute -bottom-2 left-0 right-0"
              style={{ minWidth: "200px", maxWidth: "100%" }}
              preserveAspectRatio="none"
            >
              <polyline
                points={
                  Array.from({ length: 41 }).map((_, i) => {
                    const x = (i * 240) / 28;
                    const y = i % 2 === 0 ? 0 : 12;
                    return `${x},${y}`;
                  }).join(" ")
                }
                fill="none"
                stroke="#333"
                strokeWidth="1"
              />
            </svg>
          </div>
        </div>
        <div className="lg:w-1/2 flex flex-col items-center justify-center space-y-8">
          <div className="flex flex-col sm:flex-row space-y-8 sm:space-y-0 sm:space-x-8">
            <div className="relative">
              <img src="/img8.png" alt="Natural Kid" width={200} height={200} className="rounded-full shadow-lg" />
              <span className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-4 py-1 rounded-full text-sm font-semibold">Natural</span>
              <img src="/flower1.png" alt="Flower Icon" className="absolute -top-4 -right-4 w-16 h-16" />
            </div>
            <div className="relative mt-16 sm:mt-0">
              <img src="/img9.png" alt="Healthy Kid" width={200} height={200} className="rounded-full shadow-lg" />
              <span className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-4 py-1 rounded-full text-sm font-semibold">Healthy</span>
              <img src="/flower2.png" alt="Flower Icon" className="absolute -top-4 -right-4 w-16 h-16" />
            </div>
          </div>
          <div className="relative">
            <img src="/img10.png" alt="Proven Kid" width={200} height={200} className="rounded-full shadow-lg" />
            <span className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-4 py-1 rounded-full text-sm font-semibold">Proven</span>
            <img src="/star.png" alt="Star Icon" className="absolute -top-4 -right-4 w-16 h-16" />
          </div>
        </div>
      </div>
      <div className="mt-24 max-w-7xl mx-auto text-center px-4 md:px-0">
  {/* Heading + Zig-zag */}
  <div className="flex flex-col md:flex-row items-center md:justify-evenly mb-12 space-y-4 md:space-y-0">
    <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-bold text-[#333] relative z-20">
      Kids Love Foora
    </h2>

    <div className="flex flex-col justify-center ml-0 md:ml-4 w-full md:w-auto">
      <div style={{ height: "8px" }} />
      <div className="flex items-center justify-center md:justify-start relative z-20">
        <svg
          width="100%"
          height="20"
          viewBox="0 0 300 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="max-w-[300px]"
        >
          <polyline
            points={Array.from({ length: 21 })
              .map((_, i) => {
                const x = (i * 300) / 20;
                const y = i % 2 === 0 ? 16 : 0;
                return `${x},${y}`;
              })
              .join(" ")}
            fill="none"
            stroke="black"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>

    {/* Navigation buttons */}
    <div className="flex items-center mt-4 md:mt-0 space-x-2 justify-center">
      <button suppressHydrationWarning={true} className="bg-white border-2 border-gray-300 p-2 shadow-md rounded-[7px]">
        <svg
          className="w-5 h-5 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          ></path>
        </svg>
      </button>
      <button suppressHydrationWarning={true} className="bg-yellow-300 border-2 border-gray-300 p-2 shadow-md rounded-[7px]">
        <svg
          className="w-5 h-5 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          ></path>
        </svg>
      </button>
    </div>
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mt-8">
    <div className="bg-[#C89EDB] p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border-2 border-black">
      <p className="text-base sm:text-lg text-[#222] mb-6 font-extrabold">
        My boys not like veg, Welly let me mix up fruit and veggie in a fun way!
      </p>
      <div className="flex items-center mt-auto">
        <img
          src="/avatar1.png"
          alt="Emma Rose"
          width={48}
          height={48}
          className="rounded-full mr-4"
        />
        <div>
          <p className="font-bold text-[#222] font-extrabold">Emma Rose</p>
          <p className="text-sm text-[#444] font-bold">Business Woman</p>
        </div>
      </div>
    </div>

    <div className="bg-[#A6D49F] p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border-2 border-black">
      <p className="text-base sm:text-lg text-[#222] mb-6 font-extrabold">
        Because of the variety of flavors, children like drinking smoothies.
      </p>
      <div className="flex items-center mt-auto">
        <img
          src="/avatar2.png"
          alt="David William"
          width={48}
          height={48}
          className="rounded-full mr-4"
        />
        <div>
          <p className="font-bold text-[#222] font-extrabold">David William</p>
          <p className="text-sm text-[#444] font-bold">Occupied Father</p>
        </div>
      </div>
    </div>

    <div className="bg-[#E6C89F] p-6 sm:p-8 rounded-2xl shadow-lg flex flex-col items-center text-center border-2 border-black">
      <p className="text-base sm:text-lg text-[#222] mb-6 font-extrabold">
        This juice is such a good way for kids to get that extra minerals!
      </p>
      <div className="flex items-center mt-auto">
        <img
          src="/avatar3.png"
          alt="Julia Swift"
          width={48}
          height={48}
          className="rounded-full mr-4"
        />
        <div>
          <p className="font-bold text-[#222] font-extrabold">Julia Swift</p>
          <p className="text-sm text-[#444] font-bold">Health Freak Mother</p>
        </div>
      </div>
    </div>
  </div>
</div>

    </section>
    <div style={{ position: "relative", top: "0px", width: "100%", overflow: "hidden", lineHeight: 0 }}>
      <svg width="1920" height="32" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <polygon
      points={
        Array.from({ length: 321 }).map((_, i) => {
          const x = (i * 1920) / 320;
          const y = i % 2 === 0 ? 28 : 24;
          return `${x},${y}`;
        }).join(" ") + " 1920,32 0,32"
      }
      fill="#F2D067"
      stroke="none"
      strokeWidth="1"
    />
      </svg>
    </div>

    <div className="bg-[#F2D067] py-2 px-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-base font-semibold text-[#333]">
      <span style={{ position: "relative", top: "-4px" }}>100% Freesh</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>Gluten Free</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>Fibre</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>All Natural</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>Veggies and Fruits</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>Vitamins</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>Minerals</span>
      <span style={{ position: "relative", top: "-4px" }}>•</span>
      <span style={{ position: "relative", top: "-4px" }}>No Sugar</span>
    </div>
    <div style={{ position: "relative", top: "-28px", width: "100%", overflow: "hidden" }}>
  <svg width="1920" height="30" xmlns="http://www.w3.org/2000/svg">
    <polygon
      points={
        Array.from({ length: 321 }).map((_, i) => {
          const x = (i * 1920) / 320;
          const y = i % 2 === 0 ? 28 : 24;
          return `${x},${y}`;
        }).join(" ") + " 1920,32 0,32"
      }
      fill="#4A2D2A"
      stroke="none"
      strokeWidth="1"
    />
  </svg>
</div>
<section className="bg-[#4A2D2A] py-16 px-4 md:px-8 text-white relative flex items-center justify-center -mt-[28px]">
  <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center md:items-stretch justify-evenly gap-10">
    <div className="flex-1 flex items-center justify-start relative min-w-[300px]">
      <h2 className="font-outfit text-4xl md:text-4xl font-bold leading-tight mr-4 text-left max-w-[480px]">
        Get fruit + veg tips, great <br /> deals on goodness
      </h2>
      <img
        src="/mail.png"
        alt="Envelope Icon"
        width={100}
        height={100}
        className="absolute -right-20 top-1/2 transform -translate-y-1/2 rotate-12 hidden md:block"
      />
    </div>
    <div className="flex-1 flex items-center justify-center md:justify-end">
      <div className="flex flex-col sm:flex-row w-full max-w-md space-y-4 sm:space-y-0 sm:space-x-4">
        <input
          type="email"
          placeholder="Your email address"
          className="py-3 px-6 border-2 border-[#8A63D2] bg-[#4A2D2A] text-white focus:outline-none focus:ring-2 focus:ring-[#8A63D2] flex-1 rounded-none"
          style={{ minWidth: "200px", borderRadius: "0px" }}
          suppressHydrationWarning={true}
        />
        <button
          className="bg-[#E8751A] text-white font-bold py-3 px-8 flex items-center justify-center whitespace-nowrap rounded-none"
          style={{ borderRadius: "0px", marginLeft: "-2px" }}
          suppressHydrationWarning={true}
        >
          Get Offer
          <svg
            className="ml-2 w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
</section>
    <footer className="bg-[#4A2D2A] text-white py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-600 pb-8 mb-8">
          <div className="flex items-center mb-8 md:mb-0">
            <h2 className="font-outfit text-4xl md:text-5xl font-bold mr-4">FOORA</h2>
            <p className="text-lg opacity-90">Healthy fast food <br /> does exist !</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-lg font-medium">
            <a href="#" className="hover:text-[#8A63D2] transition-colors">About Us</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Flavours</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Our Story</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Resources</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Kids Blog</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Contact</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#8A63D2] transition-colors">Tiktok</a>
          </div>
          <p>©Foora 2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
    </div>
  );
}
