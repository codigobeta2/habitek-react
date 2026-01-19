
import MainLayout from '../layouts/MainLayout'

import TextImageFullwidth from '../components/TextImageFullwidth'
import Breadcrumbs from '../components/Breadcrumbs'
import TextBlock from '../components/textBlock'
import MasonryGallery from '../components/MasonryGallery'

import SEO from "../components/Seo";

 
// Items imágenes

const galleryImages = [
  { src: "/images/003.webp", alt: "Imagen 1" },
  { src: "/images/001.webp", alt: "Imagen 2" },
  { src: "/images/012.webp", alt: "Imagen 3" },
  { src: "/images/006.webp", alt: "Imagen 4" },
  { src: "/images/010.webp", alt: "Imagen 4" },
  { src: "/images/009.webp", alt: "Imagen 4" },
  { src: "/images/005.webp", alt: "Imagen 4" },
  { src: "/images/011.webp", alt: "Imagen 4" },
  { src: "/images/header.webp", alt: "Imagen 4" },
  { src: "/images/007.webp", alt: "Imagen 4" },
  { src: "/images/004.webp", alt: "Imagen 4" },
  { src: "/images/008.webp", alt: "Imagen 4" },
  { src: "/images/002.webp", alt: "Imagen 4" },
  { src: "/images/007.webp", alt: "Imagen 4" }
];

export default function Services() {


  return (
    <MainLayout>

       <SEO
          title="Servicios"
          description="Metadescripción de servicios."
       />

      <Breadcrumbs 
        currentPage="Servicios" 
        settings="u-pt-2xs"
      />
     
      <TextImageFullwidth 
          settings="u-pt-2xs"
          title="Carpintería_"
          subtitle="Soluciones a medida en madera"
          description="Diseñamos y fabricamos elementos de carpintería a medida: puertas, armarios, muebles, tarimas y revestimientos, adaptándonos al espacio y al estilo que buscas. Ofrecemos acabados de calidad, precisión en el montaje y resultados funcionales y estéticos." 
          textBtn="Pedir presupuesto"
          urlBtn="/contact"
          image="/images/008.webp"
          colorBackground="#ffffff"
      />

      <TextImageFullwidth 
          settings="mg-custom--flex-reverse"
          title="Albañilería_"
          subtitle="La base de cualquier reforma"
          description="Realizamos trabajos de albañilería como tabiques, rozas, alicatados, solados y reparaciones estructurales, asegurando una ejecución sólida y bien acabada. Cuidamos cada fase del trabajo para garantizar resistencia, durabilidad y un resultado profesional." 
          textBtn="Pedir presupuesto"
          urlBtn="/contact"
          image="/images/007.webp"
          colorBackground="#ffffff"
      />

      <TextImageFullwidth 
          settings=""
          title="Fontanería_"
          subtitle="Instalaciones y reparaciones profesionales"
          description="Instalación, reparación y mantenimiento de sistemas de fontanería en viviendas y locales. Solucionamos fugas, atascos, cambios de tuberías, grifería y sanitarios de forma rápida y eficaz. Trabajamos con materiales de calidad y cumplimos la normativa vigente para garantizar resultados duraderos y seguros." 
          textBtn="Pedir presupuesto"
          urlBtn="/contact"
          image="/images/002.webp"
          colorBackground="#ffffff"
      />

      <TextImageFullwidth 
          settings="mg-custom--flex-reverse color-mode--white"
          title="Reformas_"
          subtitle="Reformas integrales y parciales"
          description="Realizamos reformas completas o parciales adaptadas a tus necesidades y presupuesto. Coordinamos todos los gremios para que el proceso sea cómodo, ordenado y sin sorpresas. Transformamos espacios cuidando cada detalle, desde la planificación hasta los acabados finales." 
          textBtn="Pedir presupuesto"
          urlBtn="/contact"
          image="/images/013.webp"
          colorBackground="#0068B9"
      />

      <TextBlock
        title="Estamos orgullosos de nuestros trabajos y aquí te mostramos algunos de ellos"
      />

      <MasonryGallery images={galleryImages} />

      

    </MainLayout>
  )
}


