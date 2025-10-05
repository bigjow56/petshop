import Image from 'next/image';
import about1img from './../../../assets/img/about-1.png';
import about2img from './../../../assets/img/about-2.png';
import { Check } from 'lucide-react';
import { MapPinIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";


export function About() {
    return (
       <section className="bg-[#FDF6ec] py-16">
        <div className="container px-4 mx-auto ">
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
                <div className='relative'>
                <div className='relative w-full h-[400px] rounded-3xl overflow-hidden'>
                    <Image src={about1img} alt="about-1" fill quality={75} className="object-cover hover:scale-110 durantion-300"/>
                </div>

                <div className='absolute w-40 h-40 right-4 -bottom-8 rounded-lg border-4 overflow-hidden border-white'>
                    <Image 
                        src={about2img}      alt="about-2" fill
                        quality={75} />
                </div>
            </div>

            <div className='space-y-6 mt-10'>
                <h2 className='text-4xl font-bold'>Sobre</h2>

                <p>No petshop konkin, acreditamos que cada pet merece cuidados com carinho e atenção.
                Nossa equipe é apaixonada por animais e trabalha todos os dias para garantir o bem-estar, a saúde e a felicidade do seu melhor amigo.
                Aqui, o amor pelos pets vem em primeiro lugar. ❤️</p>

                <ul className='space-y-4'>

                    <li className='flex items-center gap-2'>
                        <Check className='text-red-500'/>
                        Atendimento personalizado para cada pet
                    </li>
                    <li className='flex items-center gap-2'>
                        <Check className='text-red-500'/>
                        ativo há mais de dez anos
                    </li>
                    <li className='flex items-center gap-2'>
                        <Check className='text-red-500'/>
                        os melhores profissionais do mercado
                    </li>
                    <li className='flex items-center gap-2'>
                        <Check className='text-red-500'/>
                        contra o Estado
                    </li>
                </ul>

                <div className='flex gap-2'>

                    <a href="https://wa.me/5599999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20do%20petshop."
                    target='_blank'
                    rel='noopener noreferrer'
                    className='bg-[#E84C3D] text-white flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md'>

                        <WhatsappLogoIcon className="w-5 h-5 text-white" />
                        Fale com um especialista

                    </a>
                    <a href="#" className='flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md'>

                        <MapPinIcon className="w-5 h-5 text-black" />
                        endereço da loja

                    </a>
                </div>
            </div>
            </div>     
            

        </div>


       </section>
    )
}