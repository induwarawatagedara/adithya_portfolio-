/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to customize every section of your portfolio.
 *
 * - Portrait Photos: Placeholder SVGs kept in `/assets/` per preference;
 *   swap `src` and `alt` when ready to add studio photos.
 * - Design Gallery: All 37 works from the portfolio archive are grouped by
 *   theme under `projects`, with thumbnail (`thumbSrc`) and high-res zoom
 *   (`src`) WebP paths plus a short description for every image.
 */

window.PORTFOLIO_CONTENT = {
  siteTitle: "Adithya Sithumini — Graphic Designer Portfolio",

  hero: {
    scriptLabel: "Creative",
    heading: "PORTFOLIO",
    name: "Adithya Sithumini",
    title: "Graphic Designer",
    photo: {
      src: "assets/portrait-hero.svg",
      alt: "Portrait cut-out placeholder for Adithya Sithumini",
    },
  },

  about: {
    indexLabel: "02",
    heading: "ABOUT ME",
    scriptName: "Adithya",
    boldName: "SITHUMINI",
    bio: "A passionate and creative Graphic Design student with an eye for detail and a strong interest in visual communication. Currently pursuing an NVQ Level 4 qualification in Graphic Design, focused on developing innovative, visually appealing work across print, branding, and digital media while eager to contribute fresh ideas to a creative team.",
    skillsHeading: "Core Skills & Tools:",
    skills: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Poster, Flyer & Packaging Design",
      "Creativity, Attention to Detail & Collaboration",
      "Languages: Sinhala, English & Tamil",
    ],
    photo: {
      src: "assets/portrait-about.svg",
      alt: "About section portrait placeholder for Adithya Sithumini",
    },
  },

  education: {
    indexLabel: "03",
    scriptLabel: "My",
    heading: "EDUCATION",
    photo: {
      src: "assets/portrait-education.svg",
      alt: "Education portrait placeholder framed over a red semicircle",
    },
    items: [
      {
        years: "Currently Following",
        qualification: "NVQ Level 4 in Graphic Design — Matara Technical College",
        description:
          "Comprehensive vocational training in visual communication, digital illustration, typography, layout, and print production.",
      },
      {
        years: "[Years] · Distinction & Ongoing",
        qualification: "English & Business Communication — American Corner",
        description:
          "Completed Advanced Certificate in English (Distinction); currently following Business English and American English for Next Gen with AI.",
      },
      {
        years: "[G.C.E. A/L Year]",
        qualification: "G.C.E. Advanced Level Examination",
        description:
          "Political Science (B), Economics (C), General English (C), and Logic & Scientific Method (S).",
      },
      {
        years: "[G.C.E. O/L Year]",
        qualification: "G.C.E. Ordinary Level Examination",
        description:
          "Distinctions in Buddhism (A) and English (A); Aquatic Life Resources Technology (B); Sinhala, History & Commerce (C); Mathematics, Science & Dancing (S).",
      },
    ],
  },

  sampleBanner: {
    scriptLabel: "Sample",
    heading: "PROJECTS",
    polaroids: [
      {
        thumbSrc: "assets/designs-thumbs/fashion png 1.webp",
        src: "assets/designs-zoom/fashion png 1.webp",
        title: "Electric Bloom — Fashion Editorial",
        description:
          "Monochrome magenta editorial fashion poster pairing street-style apparel photography with bold serif typography.",
        alt: "Electric Bloom crimson and magenta fashion editorial poster",
      },
      {
        thumbSrc: "assets/designs-thumbs/purfume 2 png.webp",
        src: "assets/designs-zoom/purfume 2 png.webp",
        title: "Noir Orchidee — Fragrance Campaign",
        description:
          "Luxury purple cosmetics promotional visual showcasing a faceted perfume bottle on a circular podium framed by orchids.",
        alt: "Noir Orchidee purple perfume product advertisement",
      },
    ],
  },

  projects: [
    {
      id: "project-1",
      indexLabel: "04",
      layout: "mosaic-right",
      scriptLabel: "Theme 01",
      heading: "POSTERS",
      title: "Event Posters, Campaigns & Entertainment (12 Designs)",
      description:
        "High-impact concert flyers, sports matchday visuals, travel guides, fashion portraits, and motivational posters crafted for print and social campaigns. Click any tile or open the full gallery to zoom in and inspect details.",
      images: [
        {
          thumbSrc: "assets/designs-thumbs/MUSIC POSTER 1 png.webp",
          src: "assets/designs-zoom/MUSIC POSTER 1 png.webp",
          title: "Saturdays Meloverse — Concert Flyer",
          description:
            "Crimson-and-black nightclub event poster combining layered artist portraits, grunge textures, and Lotus Tower venue typography.",
          alt: "Saturdays Meloverse music event poster design",
        },
        {
          thumbSrc: "assets/designs-thumbs/food festival img.webp",
          src: "assets/designs-zoom/food festival img.webp",
          title: "A Taste of the World — Food Festival",
          description:
            "Vibrant event flyer blending global architectural landmarks, sushi, burgers, and festive typography for an outdoor food fair.",
          alt: "International Food Festival promotional flyer",
        },
        {
          thumbSrc: "assets/designs-thumbs/fashion png 1.webp",
          src: "assets/designs-zoom/fashion png 1.webp",
          title: "Electric Bloom — Fashion Editorial",
          description:
            "Monochromatic deep-magenta apparel campaign featuring full-body subject masking and classic editorial contrast.",
          alt: "Electric Bloom magenta fashion poster design",
        },
        {
          thumbSrc: "assets/designs-thumbs/football PNG.webp",
          src: "assets/designs-zoom/football PNG.webp",
          title: "Champions League 2026 — Matchday Poster",
          description:
            "Dramatic floodlit stadium composite showcasing Matara United vs Galle Warriors with balanced duel lighting.",
          alt: "Matara United vs Galle Warriors football match poster",
        },
        {
          thumbSrc: "assets/designs-thumbs/travel guide poster png.webp",
          src: "assets/designs-zoom/travel guide poster png.webp",
          title: "Sunset Spot in Essaouira — Travel Poster",
          description:
            "Warm Moroccan tourism poster combining polaroid coastal snapshots, lantern framing, and clean destination highlights.",
          alt: "Essaouira Morocco sunset travel guide poster",
        },
        {
          thumbSrc: "assets/designs-thumbs/crown img.webp",
          src: "assets/designs-zoom/crown img.webp",
          title: "Eclipse Wednesday Night — Lounge Flyer",
          description:
            "Gold-and-onyx luxury nightlife promo centered on a crowned portrait lit by warm golden highlights against an eclipse backdrop.",
          alt: "Eclipse Wednesday Night lounge event flyer",
        },
        {
          thumbSrc: "assets/designs-thumbs/dj imge png.webp",
          src: "assets/designs-zoom/dj imge png.webp",
          title: "Live Music Night — DJ Event Poster",
          description:
            "Neon cyan and ultraviolet club poster blending a silhouetted performer, turntables, and city bokeh reflections.",
          alt: "Live Music Night DJ concert poster",
        },
        {
          thumbSrc: "assets/designs-thumbs/realistic glass image PNG.webp",
          src: "assets/designs-zoom/realistic glass image PNG.webp",
          title: "Theera — Crimson Studio Portrait",
          description:
            "Red geometric fashion poster framing a studio portrait with diagonal border accents and crisp vertical lettering.",
          alt: "Theera red studio portrait poster design",
        },
        {
          thumbSrc: "assets/designs-thumbs/electrical 1 PNG.webp",
          src: "assets/designs-zoom/electrical 1 PNG.webp",
          title: "NVQ Level 4 Technical Course Banner",
          description:
            "Bilingual Sinhala and English vocational training banner highlighting Industrial Electrician, Electronics, and HVAC programs.",
          alt: "NVQ Level 4 Industrial Electrician bilingual informational banner",
        },
        {
          thumbSrc: "assets/designs-thumbs/lets run 2 PNG.webp",
          src: "assets/designs-zoom/lets run 2 PNG.webp",
          title: "Let's Run — Athletic Poster",
          description:
            "High-energy lime-yellow sprint poster weaving a runner cutout between oversized stacked display lettering.",
          alt: "Let's Run yellow athletic poster design",
        },
        {
          thumbSrc: "assets/designs-thumbs/keep going img.webp",
          src: "assets/designs-zoom/keep going img.webp",
          title: "Discipline Today — Keep Going Poster",
          description:
            "Sports motivation composite merging athlete silhouettes in a twilight sky over an open asphalt running track.",
          alt: "Keep Going motivational sports poster",
        },
        {
          thumbSrc: "assets/designs-thumbs/BEAR POSTER PNG.webp",
          src: "assets/designs-zoom/BEAR POSTER PNG.webp",
          title: "Protect the Wild — Double Exposure",
          description:
            "Minimal conservation poster blending pine treetops into a wild bear silhouette using clean double-exposure masking.",
          alt: "Protect the Wild double exposure bear conservation poster",
        },
      ],
    },
    {
      id: "project-2",
      indexLabel: "05",
      layout: "strip-top",
      scriptLabel: "Theme 02",
      heading: "BRANDING",
      title: "Brand Identity, Packaging & Commercial Media (12 Designs)",
      description:
        "E-commerce hero UI, beverage and luxury cosmetics promotions, jam jar packaging, interior catalogs, apparel graphics, and roll-up banners designed with cohesive brand systems.",
      images: [
        {
          thumbSrc: "assets/designs-thumbs/web design 4 png.webp",
          src: "assets/designs-zoom/web design 4 png.webp",
          title: "Glowora — Skincare E-Commerce UI",
          description:
            "Soft lavender skincare web hero mockup presenting cream tubes, botanical blossoms, and curved navigation controls.",
          alt: "Glowora natural skincare landing page UI design",
        },
        {
          thumbSrc: "assets/designs-thumbs/purfume 2 png.webp",
          src: "assets/designs-zoom/purfume 2 png.webp",
          title: "Noir Orchidee — Perfume Promo",
          description:
            "Commercial product key visual staging a violet crystal flacon atop matte cylindrical pedestals surrounded by orchids.",
          alt: "Noir Orchidee luxury perfume advertisement",
        },
        {
          thumbSrc: "assets/designs-thumbs/JUICE img.webp",
          src: "assets/designs-zoom/JUICE img.webp",
          title: "Fresh Drop Mango — Beverage Flyer",
          description:
            "Refreshing tropical juice flyer featuring dynamic mango splash compositing, ice highlights, and clear pricing tiers.",
          alt: "Mango Fresh Drop Juice orange promotional flyer",
        },
        {
          thumbSrc: "assets/designs-thumbs/BERRY png.webp",
          src: "assets/designs-zoom/BERRY png.webp",
          title: "Fruvita — Berry Jam Packaging Suite",
          description:
            "Print-ready strawberry and raspberry jam jar labels paired with 3D glass jar product mockups.",
          alt: "Fruvita strawberry and raspberry jam jar packaging design",
        },
        {
          thumbSrc: "assets/designs-thumbs/Coffe poster PNG.webp",
          src: "assets/designs-zoom/Coffe poster PNG.webp",
          title: "Coffe Time — Cafe Promo Flyer",
          description:
            "Warm cream-and-espresso promotional layout spotlighting a latte art cup, opening hours, and order call-to-action.",
          alt: "Coffe Time cafe opening hours flyer",
        },
        {
          thumbSrc: "assets/designs-thumbs/furnichure cover design png.webp",
          src: "assets/designs-zoom/furnichure cover design png.webp",
          title: "Casain — Interior Consult Cover",
          description:
            "Swiss-inspired architectural brochure cover pairing clean black vertical headings with modern bedroom photography.",
          alt: "Casain Interior Consult minimalist furniture catalog cover",
        },
        {
          thumbSrc: "assets/designs-thumbs/living room 1 png.webp",
          src: "assets/designs-zoom/living room 1 png.webp",
          title: "Home Decor — Lifestyle Catalog Flyer",
          description:
            "Refined ivory-and-gold furniture flyer balancing curved vignette medallions and delicate botanical line art.",
          alt: "Home Decor interior design lifestyle flyer",
        },
        {
          thumbSrc: "assets/designs-thumbs/Rollup stand design png.webp",
          src: "assets/designs-zoom/Rollup stand design png.webp",
          title: "Home For Sale — Real Estate Banner",
          description:
            "Standing roll-up display banner structuring property exterior photos, three room previews, checklists, and contact pricing.",
          alt: "Real estate Home For Sale roll-up stand design",
        },
        {
          thumbSrc: "assets/designs-thumbs/magazine 1 png.webp",
          src: "assets/designs-zoom/magazine 1 png.webp",
          title: "Our Vision — Botanical Editorial Spread",
          description:
            "Two-page sage-green brand lookbook spread combining clean packaging photography with numbered sustainability pillars.",
          alt: "Botanical brand vision two-page magazine spread",
        },
        {
          thumbSrc: "assets/designs-thumbs/SHIRT WHIT BACK png 2.webp",
          src: "assets/designs-zoom/SHIRT WHIT BACK png 2.webp",
          title: "TC Graphic — Crimson Rose T-Shirt Print",
          description:
            "Apparel back-print vector and shading illustration contrasting a deep red rose blossom against monochrome stems.",
          alt: "TC Graphic red rose illustration apparel back design",
        },
        {
          thumbSrc: "assets/designs-thumbs/t shirt white front png.webp",
          src: "assets/designs-zoom/t shirt white front png.webp",
          title: "Less Perfection — T-Shirt Front Graphic",
          description:
            "Playful typographic apparel print layering dark hand-lettered phrasing over four textured pastel paint strokes.",
          alt: "Less Perfection More Authenticity brushstroke t-shirt design",
        },
        {
          thumbSrc: "assets/designs-thumbs/bakery pattern png 2-01.webp",
          src: "assets/designs-zoom/bakery pattern png 2-01.webp",
          title: "Sweet Bakery — Seamless Vector Pattern",
          description:
            "Kawaii surface pattern tile repeating chef hats, frosted cupcakes, teacups, and biscuits on a blush pink backdrop.",
          alt: "Seamless pink illustrated bakery packaging pattern",
        },
      ],
    },
    {
      id: "project-3",
      indexLabel: "06",
      layout: "split-center",
      scriptLabel: "Theme 03",
      heading: "EDITORIAL",
      title: "Book Covers, Illustration & Photo Manipulation (13 Designs)",
      description:
        "Full front-and-back book jackets, Sinhala literary posters, surreal photo composites, macro splash retouching, and vector character illustrations.",
      images: [
        {
          thumbSrc: "assets/designs-thumbs/BOOK COVER 3 png.webp",
          src: "assets/designs-zoom/BOOK COVER 3 png.webp",
          title: "Horror: Walk the Right Side — Book Jacket",
          description:
            "Complete front, spine, and back book cover featuring moody grayscale woodland mist, silhouette framing, and barcode layout.",
          alt: "Walk Along Horror Walk the Right Side full book jacket design",
        },
        {
          thumbSrc: "assets/designs-thumbs/horror book cover PNG.webp",
          src: "assets/designs-zoom/horror book cover PNG.webp",
          title: "The Reborn Shadow — Gothic Book Cover",
          description:
            "Atmospheric dark-fantasy cover art combining a haunted hilltop manor, glowing lantern, fog, and metallic serif title.",
          alt: "The Reborn Shadow horror novel cover artwork",
        },
        {
          thumbSrc: "assets/designs-thumbs/රදළ png.webp",
          src: "assets/designs-zoom/රදළ png.webp",
          title: "Radala — The Kandyan Aristocrats",
          description:
            "Bilingual Sinhala and English drama poster cover merging vintage mansion architecture, dark character portraits, and classic car detail.",
          alt: "Radala The Kandyan Aristocrats Sinhala book or drama poster",
        },
        {
          thumbSrc: "assets/designs-thumbs/straberry edit png.webp",
          src: "assets/designs-zoom/straberry edit png.webp",
          title: "Strawberry Splash — Macro Photo Manipulation",
          description:
            "High-speed liquid splash retouching composite suspending a sliced berry inside dynamic water droplets above fresh strawberries.",
          alt: "Strawberry bursting inside a water splash photo manipulation",
        },
        {
          thumbSrc: "assets/designs-thumbs/Untitled-1.webp",
          src: "assets/designs-zoom/Untitled-1.webp",
          title: "Lost in Jungle — Hardcover Mockup",
          description:
            "3D perspective storybook presentation framing the illustrated cover beside lush forest foliage and wooden sign lettering.",
          alt: "Lost in Jungle hardcover storybook 3D presentation mockup",
        },
        {
          thumbSrc: "assets/designs-thumbs/yellow girl png.webp",
          src: "assets/designs-zoom/yellow girl png.webp",
          title: "Moonlit Waterfall — Fantasy Composite",
          description:
            "Dreamlike surreal composite contrasting a golden flowing gown against misty cliffs, cascading water, and a luminous full moon.",
          alt: "Girl in yellow gown facing a moonlit waterfall fantasy composite",
        },
        {
          thumbSrc: "assets/designs-thumbs/adhi - Copy.webp",
          src: "assets/designs-zoom/adhi - Copy.webp",
          title: "Lost in Jungle — Storybook Illustration",
          description:
            "Colorful children's adventure cover scene depicting four expressive kids exploring sunbeams, butterflies, and woodland creatures.",
          alt: "Lost in Jungle children's storybook illustrated cover",
        },
        {
          thumbSrc: "assets/designs-thumbs/imagine 1.webp",
          src: "assets/designs-zoom/imagine 1.webp",
          title: "Cloud Staircase — Surreal Concept Art",
          description:
            "Conceptual photo manipulation guiding a lone traveler up a spiral skyward staircase past coastal cliffs and golden arches.",
          alt: "Traveler climbing a surreal cloud staircase composite",
        },
        {
          thumbSrc: "assets/designs-thumbs/lion poster png.webp",
          src: "assets/designs-zoom/lion poster png.webp",
          title: "Be Unstoppable — Wildlife Composite",
          description:
            "Bold motivational composite uniting an eagle, lion, and wolf triad above warm horizon typography on Focus, Discipline, and Execution.",
          alt: "Eagle lion wolf wildlife motivational composite poster",
        },
        {
          thumbSrc: "assets/designs-thumbs/quote 1 png.webp",
          src: "assets/designs-zoom/quote 1 png.webp",
          title: "Celestial Butterfly — Quote Artwork",
          description:
            "Tactile cream paper-textured square graphic pairing an iridescent night-sky butterfly with classic serif reflection typography.",
          alt: "Butterfly celestial illustration and time quote graphic",
        },
        {
          thumbSrc: "assets/designs-thumbs/text add 1 png.webp",
          src: "assets/designs-zoom/text add 1 png.webp",
          title: "Split-Layout DJ Editorial Composite",
          description:
            "Cyan tonal portrait crop contrasted against clean multi-line column typography for an editorial music feature.",
          alt: "Cyan DJ portrait and split editorial typography layout",
        },
        {
          thumbSrc: "assets/designs-thumbs/cartoon draw png 2-01.webp",
          src: "assets/designs-zoom/cartoon draw png 2-01.webp",
          title: "Floral Girl — Vector Character Study",
          description:
            "Clean line-art character illustration with braided pigtails, floral hair clips, and layered primary-color streetwear.",
          alt: "Illustrated cartoon girl character with floral hair accessories",
        },
        {
          thumbSrc: "assets/designs-thumbs/dracula png-01.webp",
          src: "assets/designs-zoom/dracula png-01.webp",
          title: "Playful Vampire — Vector Character",
          description:
            "Friendly flat-vector cartoon Dracula character posed with a sweeping crimson-lined cape and crisp comic outlines.",
          alt: "Cartoon vector Dracula character illustration",
        },
      ],
    },
  ],

  contact: {
    scriptLabel: "Let's Connect",
    headingLines: ["THANK", "YOU"],
    phone: "077 4726 832",
    phoneHref: "tel:0774726832",
    cv: {
  label: "Download CV",
  file: "documents/Adithya_Sithumini_CV.pdf"
},
    email: "adithyasithumini0@gmail.com",
    emailHref: "mailto:adithyasithumini0@gmail.com",
    closingNote:
      "Kapugama, West Dewinuwara · Open to internships, collaborations & creative design roles.",
    photo: {
      src: "assets/portrait-contact.svg",
      alt: "Contact portrait placeholder for Adithya Sithumini",
    },
  },
};
