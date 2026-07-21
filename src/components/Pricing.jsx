import { motion } from "framer-motion";


function Pricing() {


  const plans = [

    {
      name: "Starter",
      price: "₹9,999",
      description: "Perfect for small businesses and startups.",
      features: [
        "Responsive Website",
        "Modern UI Design",
        "Basic SEO Setup",
        "WhatsApp Integration"
      ],
      popular: false
    },


    {
      name: "Professional",
      price: "₹24,999",
      description: "Best choice for growing businesses.",
      features: [
        "Advanced Website",
        "Premium UI/UX",
        "AI Features",
        "SEO Optimization",
        "Priority Support"
      ],
      popular: true
    },


    {
      name: "Enterprise",
      price: "Custom",
      description: "Complete digital solutions for companies.",
      features: [
        "Custom Software",
        "AI Solutions",
        "Advanced Features",
        "Dedicated Support"
      ],
      popular: false
    }

  ];







  return (

    <section
      id="pricing"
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
            PRICING PLANS
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">

            Choose Your Plan

          </h2>


          <p className="text-gray-400 mt-4">

            Flexible solutions designed for every business.

          </p>


        </motion.div>








        {/* Cards */}



        <div className="
        grid
        md:grid-cols-3
        gap-8
        ">





          {plans.map((plan,index)=>(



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




              className={`
              relative
              rounded-2xl
              p-8
              border
              shadow-xl
              ${
                plan.popular
                ?
                "bg-cyan-500 text-black border-cyan-400"
                :
                "bg-slate-900 border-slate-700"
              }
              `}



            >





              {plan.popular && (

                <span className="
                absolute
                top-4
                right-4
                bg-black
                text-white
                px-4
                py-1
                rounded-full
                text-sm
                ">

                  Popular

                </span>

              )}







              <h3 className="text-2xl font-bold">

                {plan.name}

              </h3>





              <h2 className="
              text-4xl
              font-bold
              mt-4
              ">

                {plan.price}

              </h2>





              <p className="
              mt-4
              opacity-80
              ">

                {plan.description}

              </p>







              <ul className="
              mt-6
              space-y-3
              ">



                {plan.features.map((feature,i)=>(


                  <li key={i}>

                    ✓ {feature}

                  </li>


                ))}



              </ul>








              <a

                href="#contact"

                className={`
                block
                text-center
                mt-8
                py-3
                rounded-full
                font-semibold
                ${
                  plan.popular
                  ?
                  "bg-black text-white"
                  :
                  "bg-cyan-500 text-black"
                }
                `}

              >

                Get Started

              </a>





            </motion.div>



          ))}





        </div>





      </div>




    </section>


  );

}


export default Pricing;