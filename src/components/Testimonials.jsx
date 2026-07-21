import { motion } from "framer-motion";


function Testimonials() {


  const testimonials = [

    {
      name: "Rahul Sharma",
      role: "Business Owner",
      image: "👨‍💼",
      review:
        "PraveenTech created an amazing website for our business. The design and performance are excellent.",
      rating: 5
    },


    {
      name: "Amit Kumar",
      role: "Startup Founder",
      image: "🚀",
      review:
        "Great experience working with the team. Modern design and smooth development process.",
      rating: 5
    },


    {
      name: "Priya Singh",
      role: "Product Manager",
      image: "👩‍💻",
      review:
        "Professional service with creative ideas. Highly recommended for digital solutions.",
      rating: 5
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
            TESTIMONIALS
          </p>




          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">

            What Clients Say

          </h2>




          <p className="text-gray-400 mt-4">

            Trusted by businesses and creators.

          </p>




        </motion.div>








        {/* Cards */}



        <div className="
        grid
        md:grid-cols-3
        gap-8
        ">





          {testimonials.map((item,index)=>(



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
                delay:index*0.2
              }}




              whileHover={{
                y:-10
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

                {item.image}

              </div>






              <div className="text-yellow-400 mb-4">

                {"⭐".repeat(item.rating)}

              </div>






              <p className="
              text-gray-300
              leading-relaxed
              ">

                "{item.review}"

              </p>







              <div className="mt-6">


                <h3 className="
                font-bold
                text-xl
                ">

                  {item.name}

                </h3>



                <p className="text-gray-400">

                  {item.role}

                </p>



              </div>





            </motion.div>



          ))}





        </div>




      </div>




    </section>


  );

}


export default Testimonials;