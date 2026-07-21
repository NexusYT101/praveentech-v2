import { motion } from "framer-motion";


function Contact() {


  const whatsappMessage =
    "Hello PraveenTech, I want to discuss a project.";

  const whatsappURL =
    `https://wa.me/919534545091?text=${encodeURIComponent(whatsappMessage)}`;



  return (

    <section
      id="contact"
      className="py-24 bg-slate-900 text-white"
    >


      <div className="max-w-6xl mx-auto px-6">



        <motion.div

          initial={{opacity:0,y:-40}}

          whileInView={{opacity:1,y:0}}

          viewport={{once:true}}

          transition={{duration:0.6}}

          className="text-center mb-12"

        >


          <p className="text-cyan-400 font-semibold">
            CONTACT US
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">

            Let's Build Something Amazing

          </h2>


          <p className="text-gray-400 mt-4">

            Have a project idea? Let's discuss and create it together.

          </p>


        </motion.div>








        <div className="grid md:grid-cols-2 gap-10">





          {/* Contact Info */}



          <motion.div

            initial={{opacity:0,x:-50}}

            whileInView={{opacity:1,x:0}}

            viewport={{once:true}}

            transition={{duration:0.6}}

            className="space-y-6"

          >



            <div>

              <h3 className="font-bold text-xl">
                📧 Email
              </h3>


              <a

                href="mailto:praveenksingh9534@gmail.com"

                className="text-gray-400 hover:text-cyan-400 transition"

              >

                praveenksingh9534@gmail.com

              </a>


            </div>






            <div>

              <h3 className="font-bold text-xl">
                📱 Phone
              </h3>


              <a

                href="tel:+919534545091"

                className="text-gray-400 hover:text-cyan-400 transition"

              >

                +91 9534545091

              </a>


            </div>






            <div>

              <h3 className="font-bold text-xl">
                💬 WhatsApp
              </h3>


              <a

                href={whatsappURL}

                target="_blank"

                rel="noopener noreferrer"

                className="text-gray-400 hover:text-cyan-400 transition"

              >

                Chat on WhatsApp

              </a>


            </div>







            <div>

              <h3 className="font-bold text-xl">
                📍 Location
              </h3>


              <p className="text-gray-400">
                India
              </p>


            </div>



          </motion.div>









          {/* Contact Form */}



          <motion.div

            initial={{opacity:0,x:50}}

            whileInView={{opacity:1,x:0}}

            viewport={{once:true}}

            transition={{duration:0.6}}

            className="
            bg-slate-800
            p-8
            rounded-2xl
            "

          >



            <input

              type="text"

              placeholder="Your Name"

              className="
              w-full
              bg-slate-700
              p-3
              rounded-lg
              mb-4
              outline-none
              "

            />




            <input

              type="email"

              placeholder="Your Email"

              className="
              w-full
              bg-slate-700
              p-3
              rounded-lg
              mb-4
              outline-none
              "

            />






            <textarea

              placeholder="Tell us about your project"

              rows="5"

              className="
              w-full
              bg-slate-700
              p-3
              rounded-lg
              mb-4
              outline-none
              "

            />







            <a

              href={whatsappURL}

              target="_blank"

              rel="noopener noreferrer"

              className="
              block
              text-center
              w-full
              bg-cyan-500
              hover:bg-cyan-400
              text-black
              py-3
              rounded-full
              font-semibold
              transition
              "

            >

              Send Message

            </a>




          </motion.div>





        </div>



      </div>



    </section>

  );

}


export default Contact;