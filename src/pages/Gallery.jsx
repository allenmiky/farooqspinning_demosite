import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import GalleryGrid from '../components/GalleryGrid'
import CTASection from '../components/CTASection'
import { galleryImages, galleryCategories } from '../data/media'

import heroBanner from '../assets/images/hero-banner-1.jpg'

export default function Gallery() {
  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="Inside Farooq Enterprises."
        subtitle="Production floors, machinery, quality checks, finished products and exhibitions — a look at how we work and what we make."
        image={heroBanner}
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="site-container">
          <SectionHeading
            eyebrow="Image library"
            title="Production, quality and products."
            text="Select a category to filter the gallery, and select any image to open it larger."
          />

          <div className="mt-12">
            <GalleryGrid images={galleryImages} categories={galleryCategories} columns={3} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
