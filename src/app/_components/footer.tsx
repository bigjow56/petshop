import Image from 'next/image'
import whiskas from '../../../assets/img/whiskas.png'
import natural from '../../../assets/img/natural.png'
import premier from '../../../assets/img/primier.png'
import golden from '../../../assets/img/golden.png'
import royal from '../../../assets/img/royal.png'
import { WhatsappLogoIcon, InstagramLogoIcon, TwitterLogoIcon } from '@phosphor-icons/react/dist/ssr'

const brands = [
  { src: whiskas, alt: 'Whiskas' },
  { src: natural, alt: 'Natural' },
  { src: premier, alt: 'Premier' },
  { src: golden, alt: 'Golden' },
  { src: royal, alt: 'Royal' },
  { src: golden, alt: 'Golden Premium' },
]

export function Footer() {
  return (
    <footer className="bg-[#E84C3D] py-16">
      <h1 className="text-3xl font-bold text-center text-white mb-8">
        Marcas que trabalham conosco
      </h1>

      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-items-center">
          {brands.map((brand, index) => (
            <Image
              key={index}
              src={brand.src}
              alt={brand.alt}
              className="rounded-md h-auto w-auto object-contain bg-white p-2 shadow-sm"
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto my-12 border-t border-b-amber-700 w-full">
        <div className="flex flex-wrap justify-between px-4 text-white text-start space-y-4 py-8">
          <div className="border-r border-amber-700 pr-4 lg:border-none">
            <h2 className="font-bold text-2xl mb-4">PetShop</h2>
            <p className="text-md">Cuidando do seu pet com amor e dedicação</p>
            <p className="flex items-center gap-2 bg-green-500 p-2 rounded-md w-fit mt-3">
              <a
                href="https://wa.me/5599999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20do%20petshop."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2">
                <WhatsappLogoIcon className="w-4 h-4 text-white" />
                Contato para WhatsApp
            </a>
            </p>
          </div>

          <div className="border-r border-amber-700 pr-4 lg:border-none px-4">
            <h2 className="font-bold text-2xl mb-4">Contatos</h2>
            <ul className="space-y-2 text-md">
              <li>Telefone: (99) 99999-9999</li>
              <li>Email: contato@petshop.com</li>
              <li>Endereço: Rua dos Bichos, 123</li>
              <li>Cidade: Petrópolis, RJ</li>
            </ul>
          </div>

          <div className="px-4">
            <h2 className="font-bold text-2xl mb-4">Redes sociais</h2>
            <ul className="flex gap-2">
              <li>
                <a href="#" className="text-white">
                  <InstagramLogoIcon className='w-5 h-5' />
                </a>
              </li>
              <li>
                <a href="#" className="text-white">
                  <TwitterLogoIcon className='w-5 h-5' />
                </a>
              </li>
              <li>
                <a href="#" className="text-white">
                  <WhatsappLogoIcon className='w-5 h-5'/>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center text-white mt-8 text-md">
          <p>© 2023 PetShop. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
