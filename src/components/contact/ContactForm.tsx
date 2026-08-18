"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ContactFormSchema, TContactForm } from "./Contact.schema"
import { motion } from "framer-motion"
import { slideInLeftInView } from "@/utils/motion";
import { input, label } from "@/utils/styles/form"
import { primaryButton } from "@/utils/styles/button"
import { FaWhatsapp } from "react-icons/fa6"
import { WHATSAPP_NUMBER } from "@/utils/constants"

export const ContactForm = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(ContactFormSchema)
    })

    const handleSendMessage = (data: TContactForm) => {
        const subject = `*${data.subject}*`
        const greeting = `Hola buen día, soy ${data.name}, visité el sitio web de Carnicería Rodríguez.`
        const details = data.details

        const encodedMessage = encodeURIComponent(`${subject}\n\n${greeting}\n\n${details}`);

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`

        window.open(whatsappUrl, "_blank")

        reset()
    }

    return (
        <motion.div {...slideInLeftInView} className="flex flex-col gap-5 bg-white rounded-lg shadow-lg px-5 py-10 border border-[#1D3D72]/25 w-full md:w-1/2">

            <div className="flex flex-col gap-2.5">
                <h3 className="text-[#1D3D72] font-semibold font-display uppercase text-xl lg:text-2xl">Arma tu pedido</h3>
                <p className="text-sm lg:text-base text-[#1D3D72]/75">
                    Llena los campos y al enviar abriremos WhatsApp con tu mensaje listo.
                </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit(handleSendMessage)}>
                <div className="form-group">
                    <label htmlFor="name" className={label}>Nombre </label>
                    <input type="text" id="name" autoComplete="name" {...register("name")} placeholder="Tu nombre" className={input} />
                    {errors.name && <p className="text-[#E52329]/75 font-medium text-xs lg:text-sm mt-1">*{errors.name.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="subject" className={label}>¿Qué Deseas Pedir? </label>
                    <input type="text" id="subject" autoComplete="off" {...register("subject")} placeholder="Ej. Pedido de bistec y molida" className={input} />
                    {errors.subject && <p className="text-[#E52329]/75 font-medium text-xs lg:text-sm mt-1">*{errors.subject.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="details" className={label}>Detalles de tu Pedido </label>
                    <textarea id="details" rows={4} autoComplete="off" {...register("details")} placeholder="Ej. 3 kg de bistec de res delgado y 2 kg de molida para el sábado" className={`${input} resize-none`} />
                    {errors.details && <p className="text-[#E52329]/75 font-medium text-xs lg:text-sm mt-1">*{errors.details.message}</p>}
                </div>


                <button className={`${primaryButton} flex w-full items-center justify-center gap-2.5`}>
                    <FaWhatsapp className="w-3.5 h-3.5 lg:w-4.5 lg:h-4.5" />
                    Enviar pedido por WhatsApp
                </button>
            </form>

            <p className="text-center text-xs lg:text-sm text-[#1D3D72]/75">
                Se abrirá WhatsApp con tu mensaje listo para enviar.
            </p>
        </motion.div>
    )
}