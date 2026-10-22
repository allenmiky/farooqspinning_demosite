export const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Company Profile', to: '/company-profile' },
      { label: 'Vision & Mission', to: '/vision-mission' },
    ],
  },
  {
    label: 'Products',
    to: '/products',
    children: [
      { label: 'Men Socks', to: '/products/men-socks' },
      { label: 'Women Socks', to: '/products/women-socks' },
      { label: 'Sports Socks', to: '/products/sports-socks' },
      { label: 'Children Socks', to: '/products/children-socks' },
      { label: 'Towels', to: '/products/towels' },
    ],
  },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Quality', to: '/quality' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export const utilityLinks = [
  { label: 'Certification', to: '/certification' },
  { label: 'Exhibition', to: '/exhibition' },
]
