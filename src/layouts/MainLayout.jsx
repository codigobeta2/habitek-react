import Header from '../components/Header'
import Footer from '../components/Footer'
import LazyLoad from '../components/LazyLoad'
import BodyPageClass from "../components/BodyPageClass";

import '../scss/base/spaces.scss'
import '../scss/base/general.scss'
import '../scss/base/lazy.scss'
import '../scss/atoms/text.scss'
import '../scss/atoms/btn.scss'
import '../scss/molecules/container.scss'
import '../scss/atoms/color.scss'
import '../scss/base/pages.scss'



export default function MainLayout({ children }) {
  return (
    <>
      <Header />

        <LazyLoad />
        <BodyPageClass />

        <main>
          {children}
        </main>
        
      <Footer />
    </>
  )
} 