// import React, { useState } from "react";
// // import "./Header.css";

// const Header = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [openMega, setOpenMega] = useState(null);

//   const toggleMega = (name) => {
//     setOpenMega(openMega === name ? null : name);
//   };

//   return (
//     <header className="ww-header">
//       <div className="ww-container">

//         {/* LOGO */}
//         <div className="ww-logo">
//           <img src="/images/logo.png" alt="logo" />
//         </div>

//         {/* MOBILE ICON */}
//         <div
//           className="ww-menu-icon"
//           onClick={() => setMobileMenu(!mobileMenu)}
//         >
//           <i className="fas fa-bars"></i>
//         </div>

//         {/* NAV */}
//         <nav className={`ww-nav ${mobileMenu ? "active" : ""}`}>
//           <ul>

//             <li><a href="/">Home</a></li>

//             {/* PRODUCTS */}
//             <li
//               className={`ww-mega ${openMega === "products" ? "active" : ""}`}
//               onMouseEnter={() => setOpenMega("products")}
//               onMouseLeave={() => setOpenMega(null)}
//             >
//               <button onClick={() => toggleMega("products")}>
//                 Products <i className="fas fa-angle-down"></i>
//               </button>

//               <div className="ww-mega-menu">
//                 <div className="ww-mega-col">
//                   <h4>Wedge Wire Screens</h4>
//                   <a href="#">Screen Tube</a>
//                   <a href="#">Screen Panel</a>
//                   <a href="#">Flat Screen</a>
//                 </div>
//                 <div className="ww-mega-col">
//                   <h4>Filter Elements</h4>
//                   <a href="#">Cylinders</a>
//                   <a href="#">Baskets</a>
//                   <a href="#">Nozzles</a>
//                 </div>
//                 <div className="ww-mega-col">
//                   <h4>More Products</h4>
//                   <a href="#">Intake Screens</a>
//                   <a href="#">DSM Screen</a>
//                 </div>
//               </div>
//             </li>

//             {/* INDUSTRIES */}
//             <li
//               className={`ww-mega ${openMega === "industries" ? "active" : ""}`}
//               onMouseEnter={() => setOpenMega("industries")}
//               onMouseLeave={() => setOpenMega(null)}
//             >
//               <button onClick={() => toggleMega("industries")}>
//                 Industries <i className="fas fa-angle-down"></i>
//               </button>

//               <div className="ww-mega-menu two-col">
//                 <div className="ww-mega-col">
//                   <a href="#">Water Treatment</a>
//                   <a href="#">Oil & Gas</a>
//                   <a href="#">Mining</a>
//                 </div>
//                 <div className="ww-mega-col">
//                   <a href="#">Food Processing</a>
//                   <a href="#">Chemical</a>
//                   <a href="#">Power Plant</a>
//                 </div>
//               </div>
//             </li>

//             <li><a href="#">Capacities</a></li>
//             <li><a href="#">Service</a></li>
//             <li><a href="#">Selection Guide</a></li>
//             <li><a href="#">About</a></li>
//             <li><a href="#">Contact</a></li>

//             {/* LANGUAGE */}
//             <li className="ww-lang">
//               <button>
//                 <i className="fas fa-globe"></i> EN
//                 <i className="fas fa-angle-down"></i>
//               </button>
//               <div className="ww-lang-menu">
//                 <a href="#">DE</a>
//                 <a href="#">FR</a>
//                 <a href="#">ES</a>
//                 <a href="#">RU</a>
//               </div>
//             </li>

//           </ul>
//         </nav>

//       </div>
//     </header>
//   );
// };

// export default Header;


import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accordion, setAccordion] = useState(null);

  const toggleAccordion = (name) => {
    setAccordion(accordion === name ? null : name);
  };

  return (
    <>
      {/* HEADER BAR */}
      <header className="header">
        <div className="header-inner">
          <img src="/images/logo.png" alt="logo" className="logo" />

          <button
      className="hamburger"
      onClick={() => setMenuOpen(prev => !prev)}
    >
       {menuOpen ? "✕" : "☰"}
    </button>
        </div>
      </header>

      {/* OVERLAY */}
      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* OFFCANVAS */}
      <aside className={`offcanvas ${menuOpen ? "show" : ""}`}>
        <div className="offcanvas-header">
          {/* <img src="/images/logo.png" alt="logo" />
          <button onClick={() => setMenuOpen(false)}>✕</button> */}
        </div>

        <ul className="menu">

          <li><a href="/">Home</a></li>

          {/* PRODUCTS */}
          <li>
            <button onClick={() => toggleAccordion("products")}>
              Products
              <span>{accordion === "products" ? <i class="fa-solid fa-minus"></i> : <i class="fa-solid fa-plus"></i>}</span>
            </button>

            {accordion === "products" && (
              <div className="submenu">
                <a href="#">Wedge Wire Screen Tube</a>
                <a href="#">Wedge Wire Screen Panels</a>
                <a href="#">Wedge Wire Screen Cylinder</a>
                <a href="#">Centrifuge Baskets</a>
                <a href="#">Intake Screens</a>
                <a href="#">Wedge Wire Filter Nozzle</a>
                <a href="#">Wedge Wire Lateral Assemblies</a>
                <a href="#">Resin Trap</a>
                <a href="#">Internals Support Grid</a>
                <a href="#">Water Well Screens</a>
                <a href="#">Sieve Bends</a>
                <a href="#">Mining Screen</a>
              </div>
            )}
          </li>

          {/* INDUSTRIES */}
          <li>
            <button onClick={() => toggleAccordion("industries")}>
              Industries
              <span>{accordion === "industries" ? <i class="fa-solid fa-minus"></i> : <i class="fa-solid fa-plus"></i>}</span>
            </button>

            {accordion === "industries" && (
              <div className="submenu">
                <a href="#">Water Treatment</a>
                <a href="#">Oil & Gas</a>
                <a href="#">Mining</a>
              </div>
            )}
          </li>

          <li><a href="#">Capacities</a></li>
          <li><a href="#">Service</a></li>
          <li><a href="#">Selection Guide</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>

        </ul>
      </aside>
    </>
  );
};

export default Header;
