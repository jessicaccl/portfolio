// Fonte única dos dados pessoais usados no site e nos testes.
export const profile = {
  name: 'Jessica Lima',
  role: 'PO técnica · AI Builder',
  headline: 'Product Owner que une negócio, tecnologia e qualidade.',
  subheadline:
    'Entendo o negócio, desenvolvo com IA e garanto a qualidade, do critério de aceite ao monitoramento depois da entrega.',
  links: {
    linkedin: 'https://www.linkedin.com/in/jessica-lima-8ba677275/',
    github: 'https://github.com/jessicaccl',
    repo: 'https://github.com/jessicaccl/portfolio',
  },
  cv: {
    href: '/Jessica_Lima_Product_Owner.pdf',
    fileName: 'Jessica_Lima_Product_Owner.pdf',
  },
  photo: {
    src: '/foto/jessica-lima-960.webp',
    srcSet:
      '/foto/jessica-lima-480.webp 480w, /foto/jessica-lima-640.webp 640w, /foto/jessica-lima-720.webp 720w, /foto/jessica-lima-960.webp 960w',
    alt: 'Foto de Jessica Lima',
  } as { src: string; srcSet: string; alt: string } | null,
}
