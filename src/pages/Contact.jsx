
import MainLayout from '../layouts/MainLayout'

import ContactBlock from '../components/ContactBlock'
import Map from '../components/Map'
import Breadcrumbs from '../components/Breadcrumbs'

import SEO from "../components/Seo";


export default function Contact() {


  return (
    <MainLayout>
      
       <SEO
          title="Contacto"
          description="Metadescripción de contacto."
       />

      <Breadcrumbs 
        currentPage="Contacto" 
        settings="u-pt-2xs"
      />

      <ContactBlock />

      <Map />

    </MainLayout>
  )
}
