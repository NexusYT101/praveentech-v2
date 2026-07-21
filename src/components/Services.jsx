import { motion } from "framer-motion";


function Services() {


  const services = [

    {
      icon: "💻",
      title: "Web Development",
      description:
        "Modern, fast and responsive websites built with latest technologies."
    },


    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Beautiful user interfaces designed for better customer experience."
    },


    {
      icon: "🤖",
      title: "AI Solutions",
      description:
        "Smart AI powered solutions to automate and improve business processes."
    },


    {
      icon: "📈",
      title: "SEO & Growth",
      description:
        "Digital strategies to improve online visibility and business growth."
    }


  ];





  return (


    <section
      id="services"
      className="
      py-24
      bg-slate-950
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
            OUR SERVICES
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">

            What We Build

          </h2>



          <p className="text-gray-400 mt-4">

            Powerful digital solutions to grow your business.

          </p>



        </motion.div>








        {/* Cards */}



        <div className="
        grid
        md:grid-cols-4
        gap-8
        ">





          {services.map((service,index)=>(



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
                y:-10
              }}




              className="
              bg-slate-900
              p-8
              rounded-2xl
              border
              border-slate-800
              hover:border-cyan-400
              transition
              shadow-lg
              "


            >




              <div className="
              text-5xl
              mb-5
              ">

                {service.icon}

              </div>





              <h3 className="
              text-xl
              font-bold
              mb-3
              ">

                {service.title}

              </h3>





              <p className="
              text-gray-400
              leading-relaxed
              ">

                {service.description}

              </p>




            </motion.div>



          ))}





        </div>




      </div>




    </section>


  );

}


export default Services;