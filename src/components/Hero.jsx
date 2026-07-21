import { motion } from "framer-motion";


function Hero() {

  return (

    <section className="min-h-screen flex items-center bg-slate-950 text-white">


      <div className="
      max-w-7xl
      mx-auto
      px-6
      grid
      md:grid-cols-2
      gap-12
      items-center
      ">



        {/* Left Content */}


        <motion.div

          initial={{ opacity: 0, x: -60 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.8 }}

        >


          <p className="text-cyan-400 font-semibold mb-4">
            🚀 Innovating Digital Experiences
          </p>




          <h1 className="
          text-5xl
          md:text-6xl
          font-bold
          leading-tight
          ">

            Build Your Future

            <br />

            With

            <span className="text-cyan-400">
              {" "}PraveenTech
            </span>


          </h1>




          <p className="
          text-gray-400
          mt-6
          text-lg
          leading-relaxed
          ">

            We create modern websites, AI solutions and
            digital products that help businesses grow
            in the digital world.

          </p>





          <div className="
          mt-8
          flex
          gap-5
          flex-wrap
          ">


            <motion.a

              href="#contact"

              whileHover={{ scale: 1.05 }}

              className="
              bg-cyan-500
              hover:bg-cyan-400
              text-black
              px-7
              py-3
              rounded-full
              font-semibold
              transition
              "

            >

              Start Project

            </motion.a>





            <motion.a

              href="#portfolio"

              whileHover={{ scale: 1.05 }}

              className="
              border
              border-slate-600
              hover:border-cyan-400
              px-7
              py-3
              rounded-full
              transition
              "

            >

              View Work

            </motion.a>



          </div>






          {/* Stats */}


          <div className="
          flex
          gap-10
          mt-12
          flex-wrap
          ">


            <div>

              <h3 className="text-3xl font-bold">
                20+
              </h3>

              <p className="text-gray-400">
                Projects
              </p>

            </div>




            <div>

              <h3 className="text-3xl font-bold">
                100%
              </h3>

              <p className="text-gray-400">
                Quality
              </p>

            </div>





            <div>

              <h3 className="text-3xl font-bold">
                24/7
              </h3>

              <p className="text-gray-400">
                Support
              </p>

            </div>



          </div>




        </motion.div>








        {/* Right Dashboard */}



        <motion.div

          initial={{ opacity: 0, x: 60 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.8 }}

          className="relative"

        >



          <div className="
          bg-slate-900
          rounded-3xl
          p-6
          shadow-2xl
          border
          border-slate-800
          ">



            <div className="
            rounded-2xl
            bg-gradient-to-br
            from-cyan-500/20
            to-blue-600/20
            p-6
            ">




              <div className="flex gap-2 mb-6">

                <div className="w-3 h-3 rounded-full bg-red-400"></div>

                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>

                <div className="w-3 h-3 rounded-full bg-green-400"></div>

              </div>






              <div className="
              bg-slate-800
              rounded-xl
              p-6
              ">


                <p className="text-cyan-400 text-sm">
                  PraveenTech
                </p>



                <h2 className="
                text-3xl
                font-bold
                mt-3
                ">

                  Innovating

                  <br />

                  Digital

                  <br />

                  Experiences


                </h2>




                <p className="text-gray-400 mt-4">

                  AI • Web • Software Development

                </p>





                <div className="
                mt-6
                h-3
                bg-slate-700
                rounded-full
                ">
                </div>




                <div className="
                mt-3
                h-3
                bg-slate-700
                rounded-full
                w-3/4
                ">
                </div>



              </div>






              <div className="
              mt-5
              inline-block
              bg-cyan-500
              text-black
              px-4
              py-2
              rounded-full
              font-semibold
              ">

                🤖 AI Powered Studio

              </div>



            </div>



          </div>



        </motion.div>



      </div>


    </section>

  );

}


export default Hero;