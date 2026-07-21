import { FaWhatsapp } from "react-icons/fa";


function WhatsAppButton() {

  return (

    <a
      href="https://wa.me/919534545091"
      target="_blank"
      rel="noopener noreferrer"

      className="
      fixed
      bottom-6
      left-6
      z-50
      bg-green-500
      hover:bg-green-400
      text-white
      w-16
      h-16
      rounded-full
      flex
      items-center
      justify-center
      text-4xl
      shadow-2xl
      hover:scale-110
      transition
      duration-300
      "

      aria-label="Chat on WhatsApp"

    >

      <FaWhatsapp />

    </a>

  );

}


export default WhatsAppButton;