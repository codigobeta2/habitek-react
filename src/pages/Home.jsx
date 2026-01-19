
import MainLayout from '../layouts/MainLayout'
import HeaderText from '../components/HeaderText'
import TextImages from '../components/TextImages'
import TextColumns from '../components/TextColumns'
import CardGroup from '../components/CardGroup'
import Outstanding from '../components/Outstanding'

import SEO from "../components/Seo";


// CARD GROUP

const homeCards = [
  {
    image: "/images/icon1.webp",
    title: "Carpintería",
    description: "Fabricación e instalación de muebles a medida, puertas, armarios y soluciones en madera adaptadas a cada espacio y necesidad.",
    url: "/contact"
  },
  {
    image: "/images/icon2.webp",
    title: "Albañilería",
    description: "Trabajos de obra nueva y reforma: tabiques, solados, alicatados y estructuras con acabados precisos y resistentes.",
    url: "/contact"
  },
  {
    image: "/images/icon3.webp",
    title: "Fontanería",
    description: "Instalaciones y reparaciones de fontanería, saneamiento y desagües, garantizando seguridad, eficiencia y durabilidad.",
    url: "/contact"
  },
  {
    image: "/images/icon4.webp",
    title: "Reformas",
    description: "Reformas integrales o parciales de viviendas y locales comerciales, coordinando todo para un resultado final impecable.",
    url: "/contact"
  }
];


export default function Home() {

  
  
  return (

    <MainLayout>

      <SEO
        title="Reformas integrales en Madrid"
        description="Especialistas en reformas de viviendas y locales en Madrid, Guadalajara y Toledo. Calidad, experiencia."
      />

      <HeaderText 
      
        pretitle="Madrid, Guadalajara y Toledo"
        title="Proyectos & reformas"
        description="Especialistas en reformas de viviendas y locales. Calidad, experiencia y cumplimiento de plazos en cada proyecto."
        btnText1="Servicios"
        btnUrl1="/services"
        btnText2="Contacto"
        btnUrl2="/contact"
        image="/images/header.webp"
      />

      <TextImages 
        settings=""
        title="Espacios a tu medida_"
        subtitle="Experiencia y acabados de calidad"
        description="Somos una empresa especializada en reformas integrales y trabajos de construcción. Nos adaptamos a cada proyecto, cuidando cada detalle desde el inicio hasta la entrega final. Nuestro objetivo es ofrecer soluciones funcionales, estéticas y duraderas."
        textButton="Contáctanos"
        image1="/images/004.webp"
        altImage1="Lorem ipsum dolor"
        image2="/images/007.webp"
        altImage2="Lorem ipsum dolor"
        image3="/images/002.webp"
        altImage3="Lorem ipsum dolor"
      />

     <TextColumns
        title="Servicios"
        description="Aquí encontrarás todos los servicios que neceistas para transformar tu vivienda en lo que siempre has deseado, nos adaptamos a las necesidades de todos los clientes."
     />

    <CardGroup cards={homeCards} />

    <Outstanding
        description="Nos encargamos de todo el proceso de reforma para que tú solo te preocupes de disfrutar del resultado final."
        textBtn="Solicitar presupuesto"
        urlBtn="/"
    />


    </MainLayout>
  )
}