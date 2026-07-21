import { motion } from "framer-motion";


function WhyChoose() {


  const reasons = [

    {
      icon: "⚡",
      title: "Fast Development",
      description:
        "We build fast, optimized and scalable digital solutions."
    },


    {
      icon: "🎯",
      title: "Quality First",
      description:
        "Clean code, modern design and reliable user experience."
    },


    {
      icon: "🤖",
      title: "AI Powered",
      description:
        "Using modern AI technologies to create smarter solutions."
    },


    {
      icon: "🛡️",
      title: "Reliable Support",
      description:
        "Continuous support and improvements for your digital products."
    }

  ];





  return (

    <section
      className="
      py-24
      bg-slate-900
      text-white
      "
    >


      <div className="max-w-7xl mx-auto px-6">





        {/* Heading */}


        <motion.div

          initial={{
            opacity:0,
            y:-40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:0.6
          }}

          className="text-center mb-14"

        >


          <p className="text-cyan-400 font-semibold">
            WHY CHOOSE US
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">

            Why PraveenTech?

          </h2>


          <p className="text-gray-400 mt-4">

            Building powerful digital experiences with innovation and quality.

          </p>


        </motion.div>








        {/* Cards */}



        <div className="
        grid
        md:grid-cols-4
        gap-8
        ">




          {reasons.map((item,index)=>(


            <motion.div


              key={index}


              initial={{
                opacity:0,
                y:60
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              viewport={{
                once:true
              }}


              transition={{
                duration:0.5,
                delay:index*0.15
              }}



              whileHover={{
                scale:1.05
              }}



              className="
              bg-slate-800
              p-8
              rounded-2xl
              border
              border-slate-700
              hover:border-cyan-400
              transition
              shadow-xl
              "


            >




              <div className="
              text-5xl
              mb-5
              ">

                {item.icon}

              </div>





              <h3 className="
              text-xl
              font-bold
              mb-3
              ">

                {item.title}

              </h3>





              <p className="
              text-gray-400
              leading-relaxed
              ">

                {item.description}

              </p>




            </motion.div>



          ))}



        </div>





      </div>



    </section>


  );

}


export default WhyChoose;