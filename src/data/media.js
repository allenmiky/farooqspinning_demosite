import heroBanner from '../assets/images/hero-banner-1.jpg'
import aboutFactory from '../assets/images/about-factory.jpg'
import aboutPlant from '../assets/images/about-plant.jpg'
import aboutUnit from '../assets/images/about-unit.jpg'
import aboutDetail from '../assets/images/about-detail.jpg'
import mfgKnitting from '../assets/images/mfg-knitting.jpg'
import mfgStitching from '../assets/images/mfg-stitching.jpg'
import mfgDyeing from '../assets/images/mfg-dyeing.jpg'
import mfgPacking from '../assets/images/mfg-packing.jpg'
import mfgProcessing1 from '../assets/images/mfg-processing-1.jpg'
import mfgProcessing2 from '../assets/images/mfg-processing-2.jpg'
import mfgProcessing3 from '../assets/images/mfg-processing-3.jpg'
import mfgProcessing4 from '../assets/images/mfg-processing-4.jpg'
import quality1 from '../assets/images/quality-1.jpg'
import quality2 from '../assets/images/quality-2.jpg'
import quality3 from '../assets/images/quality-3.jpg'
import qualityControl from '../assets/images/quality-control.png'
import exhibition1 from '../assets/images/exhibition-1.jpg'
import exhibition2 from '../assets/images/exhibition-2.jpg'
import exhibition3 from '../assets/images/exhibition-3.jpg'
import exhibition4 from '../assets/images/exhibition-4.jpg'
import exhibition5 from '../assets/images/exhibition-5.jpg'
import exhibition6 from '../assets/images/exhibition-6.jpg'
import exhibition7 from '../assets/images/exhibition-7.jpg'
import exhibition8 from '../assets/images/exhibition-8.jpg'
import exhibition9 from '../assets/images/exhibition-9.jpg'
import heimtextile from '../assets/images/exhibition-heimtextile.jpg'
import aspen1 from '../assets/images/exhibition-aspen-1.jpg'
import aspen2 from '../assets/images/exhibition-aspen-2.jpg'
import aspen3 from '../assets/images/exhibition-aspen-3.jpg'
import menSocks from '../assets/images/men-socks-main.jpg'
import womenSocks from '../assets/images/women-socks-1.jpg'
import sportsSocks from '../assets/images/sports-socks-1.jpg'
import towelsMain from '../assets/images/towels-main.jpg'
import certIso from '../assets/images/cert-iso9001.jpg'
import certOeko from '../assets/images/cert-oekotex.jpg'
import certSecp from '../assets/images/cert-secp.jpg'

export const certifications = [
  {
    name: 'ISO 9001',
    logo: certIso,
    text: 'Quality management system certification held by the group, supporting documented and repeatable production controls.',
  },
  {
    name: 'OEKO-TEX',
    logo: certOeko,
    text: 'Textile safety standard associated with the products we manufacture and the materials selected for them.',
  },
  {
    name: 'SECP',
    logo: certSecp,
    text: 'Corporate and regulatory compliance position within the Pakistani corporate framework.',
  },
]

export const exhibitionHighlights = [
  {
    name: 'HEIMTEXTIL FAIR FRANKFURT',
    year: '2025',
    location: 'Frankfurt, Germany',
    dates: '14 – 17 January 2025',
    image: heimtextile,
  },
  {
    name: 'ASPEN TEXTILE (PVT) LTD',
    year: '2025',
    location: 'Hall # 8.0, Stand # H73C',
    dates: 'ISO 9001:2008 certified',
    image: aspen1,
  },
]

export const galleryImages = [
  { src: heroBanner, title: 'Facility', category: 'Production' },
  { src: aboutFactory, title: 'Production floor', category: 'Production' },
  { src: aboutPlant, title: 'Unit overview', category: 'Facility' },
  { src: aboutUnit, title: 'Farooq Enterprises unit', category: 'Facility' },
  { src: aboutDetail, title: 'Product detail', category: 'Products' },
  { src: mfgKnitting, title: 'Knitting', category: 'Production' },
  { src: mfgStitching, title: 'Stitching', category: 'Production' },
  { src: mfgDyeing, title: 'Dyeing & processing', category: 'Production' },
  { src: mfgPacking, title: 'Boarding & packing', category: 'Production' },
  { src: mfgProcessing1, title: 'Machine operation', category: 'Production' },
  { src: mfgProcessing2, title: 'Line monitoring', category: 'Production' },
  { src: mfgProcessing3, title: 'Process control', category: 'Production' },
  { src: mfgProcessing4, title: 'Batch handling', category: 'Production' },
  { src: quality1, title: 'Quality assurance', category: 'Quality' },
  { src: quality2, title: 'Sample review', category: 'Quality' },
  { src: quality3, title: 'Inspection', category: 'Quality' },
  { src: qualityControl, title: 'Quality control unit', category: 'Quality' },
  { src: menSocks, title: 'Men socks', category: 'Products' },
  { src: womenSocks, title: 'Women socks', category: 'Products' },
  { src: sportsSocks, title: 'Sports socks', category: 'Products' },
  { src: towelsMain, title: 'Terry towels', category: 'Products' },
  { src: exhibition1, title: 'Exhibition stand', category: 'Events' },
  { src: exhibition2, title: 'Trade fair', category: 'Events' },
  { src: exhibition3, title: 'Product showcase', category: 'Events' },
  { src: exhibition4, title: 'Business meeting', category: 'Events' },
  { src: exhibition5, title: 'Exhibition display', category: 'Events' },
  { src: exhibition6, title: 'Trade partners', category: 'Events' },
  { src: exhibition7, title: 'Brand showcase', category: 'Events' },
  { src: exhibition8, title: 'Order discussion', category: 'Events' },
  { src: exhibition9, title: 'Fair highlights', category: 'Events' },
]

export const galleryCategories = ['All', 'Production', 'Facility', 'Quality', 'Products', 'Events']
