import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


function FAQ() {


  const [openIndex, setOpenIndex] = useState(null);



  const faqs = [

    {
      question: "How long does it take to build a website?",
      answer:
        "A basic website usually takes 7-15 days depending on features and requirements."
    },


    {
      question: "How much does a website cost?",
      answer:
        "Pricing depends on project requirements. Our packages start from affordable solutions for businesses."
    },


    {
      question: "Do you build custom software?",
      answer:
        "Yes, we create custom websites, web applications and AI-powered solutions."
    },


    {
      question: "Do you provide maintenance support?",
      answer:
        "Yes, we provide ongoing support, updates and improvements after project delivery."
    },


    {
      question: "Can you add AI features to websites?",
      answer:
        "Yes, we integrate AI chatbots, automation and smart features according to business needs."
    }

  ];






  return (


    <section
      className="
      py-24
      bg-slate-950
      text-white
      "
    >



      <div className="max-w-5xl mx-auto px-6">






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
            FAQ
          </p>



          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">

            Frequently Asked Questions

          </h2>



          <p className="text-gray-400 mt-4">

            Find answers to common questions about our services.

          </p>



        </motion.div>








        {/* FAQ Items */}



        <div className="space-y-5">





          {faqs.map((faq,index)=>(



            <motion.div


              key={index}


              initial={{
                opacity:0,
                y:40
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              viewport={{
                once:true
              }}



              transition={{
                duration:0.4,
                delay:index*0.1
              }}



              className="
              bg-slate-900
              rounded-xl
              border
              border-slate-800
              overflow-hidden
              "


            >





              <button

                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }


                className="
                w-full
                flex
                justify-between
                items-center
                p-6
                text-left
                font-semibold
                "

              >


                {faq.question}



                <span className="text-cyan-400 text-xl">

                  {openIndex === index ? "−" : "+"}

                </span>


              </button>







              <AnimatePresence>


                {openIndex === index && (



                  <motion.div


                    initial={{
                      opacity:0,
                      height:0
                    }}


                    animate={{
                      opacity:1,
                      height:"auto"
                    }}


                    exit={{
                      opacity:0,
                      height:0
                    }}



                    className="
                    px-6
                    pb-6
                    text-gray-400
                    "

                  >

                    {faq.answer}


                  </motion.div>



                )}



              </AnimatePresence>





            </motion.div>



          ))}





        </div>





      </div>




    </section>


  );

}


export default FAQ;