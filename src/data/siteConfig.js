export const siteConfig = {
  name: 'Wallison Prado Advocacia',
  shortName: 'Wallison Prado',
  title: 'Wallison Prado | Advocacia para servidores públicos de MT',
  profession: 'Advogado para Servidores Públicos e Direito Administrativo',
  oabNumber: 'OAB/MT 31.726',
  oabLink: 'https://cna.oab.org.br/',
  attendanceMode: 'Atendimento por WhatsApp e videochamada, com assinatura eletrônica para servidores de todo o Mato Grosso',
  regionCoverage: 'Atendimento em Cuiabá e todo o interior de Mato Grosso',
  
  // Contatos oficiais
  whatsappNumber: '5565999405845',
  whatsappDisplay: '(65) 99940-5845',
  whatsappLink: 'https://wa.me/5565999405845?text=Ol%C3%A1%2C%20Dr.%20Wallison.%20Sou%20servidor%20p%C3%BAblico%20em%20MT%20e%20gostaria%20de%20uma%20orienta%C3%A7%C3%A3o%20sobre%20o%20meu%20caso.',
  instagram: 'https://www.instagram.com/wallison.prado',
  googleReviewLink: 'https://search.google.com/local/writereview?placeid=ChIJc8zdWx1_aU8RYgouRqB5cgg',
  instagramHandle: '@wallison.prado',
  email: 'adv.wallisonprado@gmail.com',
  
  // Horário e formato de atendimento
  openingHours: 'Segunda a sexta, das 8h às 18h',
  
  // Definido em .env (VITE_SITE_URL)
  // Optional env makes this module safe to import in the Node-side HTML prerenderer.
  baseUrl: import.meta.env?.VITE_SITE_URL || '',
  description: 'Orientação e defesa de servidores estaduais, municipais e federais em PAD, progressões, adicionais e licença-prêmio. Atendimento online em todo o Mato Grosso.',

  // LGPD: controlador dos dados e canal para pedidos do titular (usados na Política de Privacidade)
  privacy: {
    controller: 'Wallison Prado',
    controllerId: 'advogado inscrito na OAB/MT sob o nº 31.726',
    email: 'adv.wallisonprado@gmail.com',
    lastUpdated: '23 de outubro de 2026',
  },

  // Ferramentas de análise: só carregam após o consentimento no aviso de cookies
  analytics: {
    googleAnalyticsId: 'G-7NCSHSVRJ2',
    clarityId: 'z22rv9fzmd',
  },
};
