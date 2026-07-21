import { useState, useEffect } from "react";
import { FaRobot, FaTimes, FaWhatsapp } from "react-icons/fa";


function AIChat({ openChat, setOpenChat }) {


  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi 👋 Welcome to PraveenTech. How can I help you today?"
    }
  ]);



  const questions = [

    {
      text: "💻 Website Cost?",
      reply:
        "Our website packages start from ₹9,999. For custom projects contact our team."
    },

    {
      text: "🚀 Services?",
      reply:
        "We provide Web Development, UI/UX Design, AI Solutions, SEO and Custom Software."
    },

    {
      text: "🤖 AI Solutions?",
      reply:
        "We build AI chatbots, automation tools and smart business solutions."
    },

    {
      text: "📞 Contact Team?",
      reply:
        "You can contact our team through WhatsApp for project discussion."
    }

  ];




  const sendMessage = (item) => {


    setMessages((prev) => [

      ...prev,

      {
        sender:"user",
        text:item.text
      },

      {
        sender:"ai",
        text:item.reply
      }

    ]);


  };






  return (

    <>

      {/* Floating Button */}

      <button

        onClick={() => setOpenChat(!openChat)}

        className="
        fixed
        bottom-6
        right-6
        z-50
        bg-cyan-500
        text-black
        w-16
        h-16
        rounded-full
        flex
        items-center
        justify-center
        text-3xl
        shadow-xl
        hover:scale-110
        transition
        "

      >

        {openChat ? <FaTimes /> : <FaRobot />}

      </button>





      {openChat && (

        <div

          className="
          fixed
          bottom-24
          right-6
          z-50
          w-80
          bg-slate-900
          border
          border-slate-700
          rounded-2xl
          shadow-2xl
          overflow-hidden
          "

        >


          <div className="
          bg-cyan-500
          text-black
          p-4
          font-bold
          ">

            🤖 PraveenTech AI Assistant

          </div>




          <div className="
          h-72
          overflow-y-auto
          p-4
          space-y-3
          ">


            {messages.map((msg,index)=>(

              <div

                key={index}

                className={`
                p-3
                rounded-xl
                text-sm
                max-w-[85%]
                ${
                  msg.sender==="ai"
                  ?
                  "bg-slate-800 text-white"
                  :
                  "bg-cyan-500 text-black ml-auto"
                }
                `}

              >

                {msg.text}

              </div>


            ))}


          </div>





          <div className="
          p-4
          border-t
          border-slate-700
          space-y-2
          ">



            {questions.map((item,index)=>(


              <button

              key={index}

              onClick={()=>sendMessage(item)}

              className="
              w-full
              bg-slate-800
              hover:bg-cyan-500
              hover:text-black
              p-3
              rounded-lg
              text-left
              transition
              "

              >

                {item.text}

              </button>


            ))}





            <a

              href="https://wa.me/919534545091"

              target="_blank"

              rel="noopener noreferrer"

              className="
              flex
              justify-center
              items-center
              gap-2
              bg-green-500
              py-3
              rounded-lg
              font-semibold
              "

            >

              <FaWhatsapp />

              WhatsApp

            </a>



          </div>



        </div>

      )}


    </>

  );

}


export default AIChat;