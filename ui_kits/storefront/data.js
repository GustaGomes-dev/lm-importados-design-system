/* ===========================================================================
   LM Importados — demo catalog data (BRL).
   Prices are PLAUSIBLE DEMO values for the entry / mid-premium Arabic niche.
   All editable — keep them in a structure like this (or a CMS / JSON) in prod.
   Pricing ladder: compareAt (anchor) → price (promo) → pix (~10% off) → 6x.
   =========================================================================== */
(function () {
  const pix = (p) => Math.round(p * 0.9 * 100) / 100;

  const P = [
    { id: 'asad', name: 'Asad', brand: 'Lattafa', gender: 'Masculino', img: 'asad.jpg',
      inspiration: 'Sauvage Elixir — Dior', price: 199.90, compareAt: 289.90,
      rating: 4.8, reviews: 213, bestseller: true, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Amadeirado Especiado', fixacao: 'Muito Alta', projecao: 'Alta', ocasiao: 'Noite',
      notas: 'Pimenta preta, tabaco, abacaxi, patchouli, café, baunilha e âmbar.',
      desc: 'Uma assinatura masculina intensa e sofisticada — especiarias nobres, tabaco e âmbar para quem quer marcar presença e ser lembrado.' },

    { id: 'club-de-nuit-intense', name: 'Club de Nuit Intense', brand: 'Armaf', gender: 'Masculino', img: 'club-de-nuit-intense.jpg',
      inspiration: 'Aventus — Creed', price: 209.90, compareAt: 319.90,
      rating: 4.9, reviews: 487, bestseller: true, badge: { label: 'Mais vendido', variant: 'bestseller' },
      profile: 'Frutado Amadeirado', fixacao: 'Muito Alta', projecao: 'Alta', ocasiao: 'Versátil',
      notas: 'Abacaxi, limão, bergamota, groselha preta, vidoeiro, jasmim, almíscar e baunilha.',
      desc: 'O fenômeno mundial: abacaxi cintilante, fundo amadeirado e defumado. Elegante, versátil e absurdamente elogiado — performance de importado de grife.' },

    { id: 'the-kingdom', name: 'The Kingdom', brand: 'Lattafa', gender: 'Masculino', img: 'the-kingdom.jpg',
      inspiration: 'Le Male Elixir — Jean Paul Gaultier', price: 184.90, compareAt: 259.90,
      rating: 4.7, reviews: 156, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Aromático Doce', fixacao: 'Muito Alta', projecao: 'Muito Alta', ocasiao: 'Encontros',
      notas: 'Lavanda, hortelã, sálvia, baunilha, tabaco, fava tonka e benjoim.',
      desc: 'Frescor aromático que abre sedutor e fecha quente, com baunilha e tabaco. Feito para encontros e noites que você quer prolongar.' },

    { id: 'mandarin-sky', name: 'Odyssey Mandarin Sky', brand: 'Armaf', gender: 'Masculino', img: 'mandarin-sky.jpg',
      inspiration: 'Scandal — Jean Paul Gaultier', price: 174.90, compareAt: 244.90,
      rating: 4.6, reviews: 98, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Cítrico Doce', fixacao: 'Alta', projecao: 'Poderosa', ocasiao: 'Noite',
      notas: 'Mandarina, laranja, bergamota, caramelo e fava tonka.',
      desc: 'Cítrico vibrante que desliza para um fundo doce e amadeirado. Moderno, envolvente e cheio de assinatura.' },

    { id: 'asad-elixir', name: 'Asad Elixir', brand: 'Lattafa', gender: 'Masculino', img: 'asad-elixir.jpg',
      inspiration: 'Boss Bottled Absolu — Hugo Boss', price: 189.90, compareAt: 269.90,
      rating: 4.7, reviews: 121, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Oriental Ambarado', fixacao: 'Muito Alta', projecao: 'Alta', ocasiao: 'Noite',
      notas: 'Tabaco, baunilha cremosa e resinas ambaradas.',
      desc: 'A versão mais intensa e envolvente do Asad: especiarias, baunilha cremosa e resinas para uma presença poderosa e elegante.' },

    { id: 'club-urban', name: 'Club de Nuit Urban Man Elixir', brand: 'Armaf', gender: 'Masculino', img: 'club-urban.jpg',
      inspiration: 'Sauvage — Dior', price: 199.90, compareAt: 284.90,
      rating: 4.8, reviews: 175, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Cítrico Amadeirado', fixacao: 'Alta', projecao: 'Poderosa', ocasiao: 'Noite',
      notas: 'Bergamota, pimenta rosa, lavanda, âmbar, patchouli e cedro.',
      desc: 'Cítrico-amadeirado moderno com um toque especiado. Limpo, marcante e perfeito para a noite.' },

    { id: 'fakhar-black', name: 'Fakhar Black', brand: 'Lattafa', gender: 'Masculino', img: 'fakhar-black.jpg',
      inspiration: 'Y Eau de Parfum — Yves Saint Laurent', price: 164.90, compareAt: 229.90,
      rating: 4.6, reviews: 87, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Fresco Amadeirado', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Trabalho',
      notas: 'Maçã, bergamota e gengibre sobre fundo amadeirado.',
      desc: 'Fresco, frutado e refinado. O coringa para o dia a dia e o trabalho, com elegância discreta.' },

    { id: 'yara', name: 'Yara', brand: 'Lattafa', gender: 'Feminino', img: 'yara.jpg',
      inspiration: 'Bombshell — Victoria\u2019s Secret', price: 169.90, compareAt: 239.90,
      rating: 4.9, reviews: 612, bestseller: true, badge: { label: 'Mais vendido', variant: 'bestseller' },
      profile: 'Doce Cremoso', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Versátil',
      notas: 'Baunilha, frutas tropicais, almíscar e notas florais.',
      desc: 'O queridinho do Brasil: doce, cremoso e elegante. Envolvente do dia à noite e impossível de passar despercebido.' },

    { id: 'yara-elixir', name: 'Yara Elixir', brand: 'Lattafa', gender: 'Feminino', img: 'yara-elixir.jpg',
      inspiration: 'Her Elixir — Burberry', price: 184.90, compareAt: 254.90,
      rating: 4.8, reviews: 248, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Gourmand Frutado', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Encontros',
      notas: 'Frutas vermelhas, rosas e baunilha oriental.',
      desc: 'Frutas vermelhas suculentas e baunilha cremosa. Um gourmand moderno, marcante e perfeito para encontros.' },

    { id: 'yara-moi', name: 'Yara Moi', brand: 'Lattafa', gender: 'Feminino', img: 'yara-moi.jpg',
      inspiration: 'Perfect Intense — Marc Jacobs', price: 179.90, compareAt: 249.90,
      rating: 4.8, reviews: 194, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Floral Gourmand', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Versátil',
      notas: 'Jasmim, pêssego, caramelo e sândalo.',
      desc: 'Flores delicadas, frutas aveludadas e um fundo quente de caramelo e madeiras. Confortável, elegante e muito feminino.' },

    { id: 'afeef', name: 'Afeef', brand: 'Lattafa', gender: 'Feminino', img: 'afeef.jpg',
      inspiration: 'Kirke — Tiziana Terenzi', price: 174.90, compareAt: 244.90,
      rating: 4.7, reviews: 103, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Frutado Floral', fixacao: 'Muito Alta', projecao: 'Alta', ocasiao: 'Eventos',
      notas: 'Pêssego, pimenta rosa e bergamota sobre flores brancas.',
      desc: 'Luxuoso e irresistível: frutas suculentas, flores brancas e base cremosa adocicada. Sofisticação para eventos.' },

    { id: 'angham', name: 'Angham', brand: 'Lattafa', gender: 'Feminino', img: 'angham.jpg',
      inspiration: 'Goddess — Burberry', price: 169.90, compareAt: 234.90,
      rating: 4.7, reviews: 76, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Especiado Gourmand', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Versátil',
      notas: 'Gengibre, mandarina e pimenta rosa sobre fundo gourmand.',
      desc: 'Notas especiadas, florais e gourmand em equilíbrio. Moderno, confortável e com assinatura refinada.' },

    { id: 'atheeri', name: 'Atheeri', brand: 'Lattafa', gender: 'Feminino', img: 'atheeri.jpg',
      inspiration: 'Flora Gorgeous Orchid — Gucci', price: 164.90, compareAt: 229.90,
      rating: 4.6, reviews: 64, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Floral Frutado', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Dia a dia',
      notas: 'Flor de maracujá, orquídea, jasmim e baunilha.',
      desc: 'Radiante e alegre: flores delicadas, frutas exóticas e baunilha cremosa. Elogios garantidos no dia a dia.' },

    { id: 'club-de-nuit-woman', name: 'Club de Nuit Woman', brand: 'Armaf', gender: 'Feminino', img: 'club-de-nuit-woman.jpg',
      inspiration: 'Coco Mademoiselle — Chanel', price: 179.90, compareAt: 249.90,
      rating: 4.7, reviews: 142, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Floral Frutado', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Eventos',
      notas: 'Laranja, bergamota, rosa, jasmim, patchouli e baunilha.',
      desc: 'Elegância atemporal: floral frutado chique para jantares, reuniões e eventos especiais.' },

    { id: 'club-de-nuit-untold', name: 'Club de Nuit Untold', brand: 'Armaf', gender: 'Unissex', img: 'club-de-nuit-untold.jpg',
      inspiration: 'Baccarat Rouge 540 — MFK', price: 199.90, compareAt: 299.90,
      rating: 4.9, reviews: 398, bestseller: true, badge: { label: 'Mais vendido', variant: 'bestseller' },
      profile: 'Ambarado Doce', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Especial',
      notas: 'Açafrão, âmbar, madeira, almíscar e notas doces.',
      desc: 'O lendário âmbar adocicado que todo mundo pergunta "que perfume é esse?". Sofisticado, marcante e único.' },

    { id: 'vulcan-feu', name: 'Vulcan Feu', brand: 'French Avenue', gender: 'Unissex', img: 'vulcan-feu.jpg',
      inspiration: 'God of Fire — SHL 777', price: 219.90, compareAt: 309.90,
      rating: 4.8, reviews: 167, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Tropical Frutado', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Noites especiais',
      notas: 'Manga, limão, gengibre, ruibarbo, jasmim, pimenta rosa e pralinê.',
      desc: 'Tropical premium e vibrante: manga suculenta, gengibre e pralinê. Compartilhável, sofisticado e cheio de personalidade.' },

    { id: 'art-of-arabia', name: 'Art of Arabia III', brand: 'Lattafa', gender: 'Unissex', img: 'art-of-arabia.jpg',
      inspiration: 'The One Luminous Night — Dolce & Gabbana', price: 189.90, compareAt: 264.90,
      rating: 4.7, reviews: 91, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Oriental Ambarado', fixacao: 'Muito Alta', projecao: 'Alta', ocasiao: 'Especial',
      notas: 'Tâmaras, tabaco, sândalo, mirra, baunilha e fava tonka.',
      desc: 'Misterioso e luxuoso: tâmaras, tabaco e resinas orientais para uma assinatura rica e exclusiva.' },

    { id: 'badee-amethyst', name: 'Badee Al Oud Amethyst', brand: 'Lattafa', gender: 'Unissex', img: 'badee-amethyst.jpg',
      inspiration: 'Atomic Rose — Initio', price: 209.90, compareAt: 294.90,
      rating: 4.8, reviews: 134, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Rosa Oud', fixacao: 'Alta', projecao: 'Alta', ocasiao: 'Especial',
      notas: 'Pimenta rosa, rosa turca, jasmim, oud, âmbar e baunilha.',
      desc: 'Rosas luxuosas e oud elegante com baunilha cremosa. Sensual, refinado e extremamente envolvente.' },

    { id: 'badee-glory', name: 'Badee Al Oud for Glory', brand: 'Lattafa', gender: 'Unissex', img: 'badee-glory.jpg',
      inspiration: 'Oud for Greatness — Initio', price: 214.90, compareAt: 299.90,
      rating: 4.8, reviews: 119, badge: { label: '100% Original', variant: 'selo' },
      profile: 'Oud Especiado', fixacao: 'Extremamente Alta', projecao: 'Alta', ocasiao: 'Especial',
      notas: 'Açafrão, noz-moscada, lavanda, oud, patchouli e almíscar.',
      desc: 'Oud poderoso e especiado, com fixação extrema. Para quem quer presença imponente e duradoura.' },
  ];

  // attach pix + installment to each
  P.forEach((p) => { p.pix = pix(p.price); p.installments = 6; });

  window.LM_PRODUCTS = P;
  window.LM_BY_ID = Object.fromEntries(P.map((p) => [p.id, p]));
  window.LM_BRL = (n) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
})();
