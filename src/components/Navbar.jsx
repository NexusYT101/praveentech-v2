import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);


  const menuItems = [
    { name: "Home", link: "#" },
    { name: "Services", link: "#services" },
    { name: "Portfolio", link: "#portfolio" },
    { name: "Pricing", link: "#pricing" },
    { name: "Contact", link: "#contact" },
  ];


  return (
    <nav className="
      sticky 
      top-0 
      z-50 
      bg-slate-950/90 
      backdrop-blur-md 
      border-b 
      border-slate-800
    ">

      <div className="
        max-w-7xl 
        mx-auto 
        flex 
        items-center 
        justify-between 
        px-6 
        py-4
      ">


        {/* Logo */}

        <a href="#" className="flex items-center gap-3">

          <div className="
            w-12 
            h-12 
            rounded-xl 
            bg-cyan-400 
            flex 
            items-center 
            justify-center 
            text-black 
            font-extrabold 
            text-xl
            shadow-lg
          ">
            PT
          </div>


          <div>

            <h1 className="text-xl font-bold text-white">
              Praveen<span className="text-cyan-400">Tech</span>
            </h1>

            <p className="text-xs text-gray-400">
              Digital Studio
            </p>

          </div>

        </a>



        {/* Desktop Menu */}

        <ul className="
          hidden 
          md:flex 
          items-center 
          gap-8 
          font-medium
        ">

          {menuItems.map((item,index)=>(

            <li key={index}>

              <a
                href={item.link}
                className="
                hover:text-cyan-400
                transition
                duration-300
                "
              >
                {item.name}
              </a>

            </li>

          ))}


          <li>

            <a
              href="#contact"
              className="
              bg-cyan-500
              text-black
              px-5
              py-2
              rounded-full
              font-semibold
              hover:bg-cyan-400
              transition
              "
            >
              Start Project
            </a>

          </li>


        </ul>




        {/* Mobile Button */}

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen 
          ? 
          <FaTimes /> 
          : 
          <FaBars />
          }

        </button>


      </div>




      {/* Mobile Menu */}

      {menuOpen && (

        <div className="
          md:hidden 
          bg-slate-900 
          border-t 
          border-slate-800
        ">


          {menuItems.map((item,index)=>(

            <a
              key={index}
              href={item.link}
              onClick={()=>setMenuOpen(false)}
              className="
              block
              px-6
              py-4
              hover:bg-slate-800
              hover:text-cyan-400
              transition
              "
            >
              {item.name}

            </a>

          ))}



          <a
            href="#contact"
            onClick={()=>setMenuOpen(false)}
            className="
            block
            mx-6
            my-4
            text-center
            bg-cyan-500
            text-black
            py-3
            rounded-full
            font-semibold
            "
          >
            Start Project
          </a>


        </div>

      )}


    </nav>
  );
}


export default Navbar;