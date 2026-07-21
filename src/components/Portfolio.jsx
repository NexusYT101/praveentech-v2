import { motion } from "framer-motion";


function Portfolio() {


  const projects = [

    {
      title: "Business Website",
      category: "Web Development",
      image: "🌐",
      description:
        "Modern responsive business website with premium UI and smooth user experience.",
      tech: ["React", "Tailwind", "JavaScript"],
      demo: "#contact",
      code: "#"
    },


    {
      title: "AI Interview Coach",
      category: "AI Application",
      image: "🤖",
      description:
        "AI powered interview assistant that helps users practice and improve skills.",
      tech: ["React", "AI API", "Node.js"],
      demo: "#contact",
      code: "#"
    },


    {
      title: "Notiq App",
      category: "Productivity App",
      image: "📝",
      description:
        "Smart notes and task management application for better productivity.",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "#contact",
      code: "#"
    }

  ];





  return (

    <section
      id="portfolio"
      className="py-24 bg-slate-900 text-white"
    >

      <div className="max-w-7xl mx-auto px-6">



        <motion.div

          initial={{opacity:0,y:-40}}

          whileInView={{opacity:1,y:0}}

          viewport={{once:true}}

          transition={{duration:0.6}}

          className="text-center mb-14"

        >

          <p className="text-cyan-400 font-semibold">
            OUR PORTFOLIO
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-3
          ">
            Featured Projects
          </h2>


          <p className="text-gray-400 mt-4">
            Innovative digital solutions built with modern technology.
          </p>


        </motion.div>





        <div className="
        grid
        md:grid-cols-3
        gap-8
        ">



        {projects.map((project,index)=>(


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
            rounded-2xl
            overflow-hidden
            border
            border-slate-700
            hover:border-cyan-400
            transition
            shadow-xl
            "

          >




            <div className="
            h-56
            bg-gradient-to-br
            from-cyan-500/20
            to-blue-600/20
            flex
            items-center
            justify-center
            text-7xl
            ">

              {project.image}

            </div>





            <div className="p-6">


              <p className="
              text-cyan-400
              text-sm
              font-semibold
              ">

                {project.category}

              </p>




              <h3 className="
              text-2xl
              font-bold
              mt-2
              ">

                {project.title}

              </h3>




              <p className="
              text-gray-400
              mt-3
              ">

                {project.description}

              </p>





              <div className="
              flex
              flex-wrap
              gap-2
              mt-5
              ">


                {project.tech.map((item,i)=>(

                  <span
                  key={i}
                  className="
                  bg-slate-700
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  "
                  >

                    {item}

                  </span>


                ))}


              </div>






              <div className="
              flex
              gap-3
              mt-6
              ">



                <a

                href={project.demo}

                className="
                flex-1
                bg-cyan-500
                text-black
                py-2
                rounded-full
                font-semibold
                text-center
                hover:bg-cyan-400
                transition
                "

                >

                  Live Demo

                </a>





                <a

                href={project.code}

                className="
                flex-1
                border
                border-slate-600
                py-2
                rounded-full
                text-center
                hover:border-cyan-400
                transition
                "

                >

                  Code

                </a>



              </div>




            </div>



          </motion.div>



        ))}


        </div>


      </div>


    </section>

  );

}


export default Portfolio;