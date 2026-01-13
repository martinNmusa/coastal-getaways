import React from "react";
import { Instagram, Mail, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen px-6 py-16 bg-[#F5EEDC] text-[#2F5233]">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <p className="mb-8 text-lg">
        We'd love to help you plan your perfect coastal getaway. Reach out to us through any
        of the channels below.
      </p>

      <div className="space-y-6 text-lg">

        {/* Phone */}
        <div className="flex items-center gap-3">
          <Phone className="text-[#3A6EA5]" size={26} />
          <p><strong>Phone:</strong> +254 740237965</p>
        </div>

        {/* WhatsApp */}
        <div className="flex items-center gap-3">
          <MessageCircle className="text-green-600" size={26} />
          <p><strong>WhatsApp:</strong> +254 740237965</p>
        </div>
 
        {/* Email */}
        <div className="flex items-center gap-3">
          <Mail className="text-[#8B5E3C]" size={26} />
          <p><strong>Email:</strong> info@coastalgetaways.com</p>
        </div>

        {/* Instagram */}
        <div className="flex items-center gap-3">
          <Instagram className="text-pink-600" size={26} />
          <p><strong>Instagram:</strong> @coastalgetaways</p>
        </div>

      </div>
      {/* Google Maps Section */}
<div className="mt-12">
  <h2 className="text-2xl font-bold mb-4">Find Us</h2>

  <div className="w-full h-[300px] md:h-[450px] rounded-xl overflow-hidden shadow-lg border border-[#2F5233]">
    <iframe
      title="Coastal Getaways Location"
      width="100%"
      height="100%"
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!m3!1d31864.73370698243!2d39.6635!3d-4.0435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184012dd3f4b132f%3A0x4a3e726773126ba!2sNyali%2C%20Mombasa!5e0!3m2!1sen!2ske!4v1700000000000"
    ></iframe>
  </div>
</div>

    </div>
  );
}
