import { motion } from "framer-motion";
import { FaWhatsapp, FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";


function Footer() {


  return (

    <footer className="
    bg-slate-950
    text-white
    border-t
    border-slate-800
    ">


      <div className="max-w-7xl mx-auto px-6 py-12">



        <motion.div

          initial={{opacity:0,y:40}}

          whileInView={{opacity:1,y:0}}

          viewport={{once:true}}

          transition={{duration:0.6}}

          className="
          grid
          md:grid-cols-4
          gap-8
          "

        >




          {/* Brand */}


          <div>


            <h2 className="text-2xl font-bold">

              Praveen

              <span className="text-cyan-400">
                Tech
              </span>

            </h2>



            <p className="text-gray-400 mt-4">

              Innovating Digital Experiences with modern
              websites, AI solutions and software products.

            </p>


          </div>







          {/* Quick Links */}


          <div>


            <h3 className="font-bold text-lg mb-4">
              Quick Links
            </h3>


            <ul className="space-y-2 text-gray-400">


              <li>
                <a href="#">
                  Home
                </a>
              </li>


              <li>
                <a href="#services">
                  Services
                </a>
              </li>


              <li>
                <a href="#portfolio">
                  Portfolio
                </a>
              </li>


              <li>
                <a href="#contact">
                  Contact
                </a>
              </li>


            </ul>


          </div>









          {/* Services */}


          <div>


            <h3 className="font-bold text-lg mb-4">
              Services
            </h3>


            <ul className="space-y-2 text-gray-400">


              <li>Web Development</li>

              <li>UI/UX Design</li>

              <li>AI Solutions</li>

              <li>SEO & Growth</li>


            </ul>


          </div>









          {/* Social */}


          <div>


            <h3 className="font-bold text-lg mb-4">
              Connect
            </h3>



            <div className="flex gap-4 text-2xl">



              <a

                href="https://wa.me/919534545091"

                target="_blank"

                rel="noopener noreferrer"

                className="hover:text-green-400 transition"

              >

                <FaWhatsapp />

              </a>





              <a

                href="#"

                className="hover:text-blue-400 transition"

              >

                <FaLinkedin />

              </a>






              <a

                href="#"

                className="hover:text-pink-400 transition"

              >

                <FaInstagram />

              </a>






              <a

                href="#"

                className="hover:text-gray-300 transition"

              >

                <FaGithub />

              </a>



            </div>



            <p className="text-gray-400 mt-5 text-sm">

              📧 praveenksingh9534@gmail.com

            </p>



          </div>





        </motion.div>








        <div className="
        border-t
        border-slate-800
        mt-10
        pt-6
        text-center
        text-gray-400
        ">


          © 2026 PraveenTech. All rights reserved.


        </div>





      </div>



    </footer>

  );

}


export default Footer;