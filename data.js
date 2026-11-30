/* ============================================================
   AM Innovations Hub — Content Data
   Edit this file to update content, or use admin.html.
   ============================================================ */

window.AM_DATA = {

  /* ---------- HERO (home page) ----------
     background: image filename in the same folder
  */
  hero: {
    eyebrow: "Innovation · Research · Enterprise",
    title: "From African challenges to practical solutions",
    titleEm: "practical solutions",
    lead: "We identify pressing development problems and turn them into technologies, enterprises and institutions that create real value.",
    slogan: "We think, create and transform",
    background: "team-field.jpg",
    primaryBtn: "Partner with us",
    primaryLink: "contact.html",
    secondaryBtn: "Our philosophy",
    secondaryLink: "about.html",
    cardTitle: "How we work",
    cardSteps: [
      "Observe and understand",
      "Design and test",
      "Prove with evidence",
      "Commercialise and grow",
      "Influence how systems work"
    ]
  },

  /* ---------- CONTACT DETAILS ---------- */
  contact: {
    phone: "0760 587 272",
    phoneTel: "+256760587272",
    email: "info@amininnovations.com",
    address: "P.O. Box 211147, Kampala",
    addressLines: ["P.O. Box 211147", "Kampala, Uganda"],
    whatsapp: "256760587272",
    whatsappMessage: "Hello AM Innovations Hub, I would like to get in touch."
  },

  /* ---------- LEADERSHIP ----------
     photo: filename in the same folder. Leave empty for initials only.
     studied: list of degrees / courses / qualifications (add as many as needed).
  */
  leaders: [
    {
      name: "Founder & Lead",
      role: "Founder / Project Lead",
      studied: ["Engineering and innovation management"],
      bio: "Leads AM Innovations Hub with a focus on practical innovation, biorefinery work, and turning local challenges into enterprises that can grow and inform policy.",
      photo: "leader-portrait.jpg"
    },
    {
      name: "Research & Innovation",
      role: "Head of Research & Demonstration",
      studied: ["Agricultural science and industrial research"],
      bio: "Leads technical research and pilot projects across agro-industrial and circular economy work, with emphasis on results that can be tested and repeated.",
      photo: "leader-presenting.jpg"
    },
    {
      name: "Enterprise & Partnerships",
      role: "Partnerships & Institutional Engagement",
      studied: ["Business development and public policy"],
      bio: "Builds relationships with government, universities, investors and development partners so successful pilots can grow beyond a single project.",
      photo: ""
    }
  ],

  /* ---------- GALLERY / PROJECT PHOTOS ---------- */
  gallery: [
    {
      src: "team-office.jpg",
      caption: "AM Innovations team with institutional partners"
    },
    {
      src: "team-field.jpg",
      caption: "Field engagement and project site visit"
    },
    {
      src: "project-landfill.jpg",
      caption: "On-site assessment for waste-to-value and circular economy work"
    },
    {
      src: "leader-presenting.jpg",
      caption: "Presenting the Uganda Agro-Waste Biorefinery initiative"
    }
  ],

  /* ---------- BLOG / NEWS ---------- */
  posts: [
    {
      id: "welcome",
      title: "Welcome to AM Innovations Hub",
      date: "2026-11-29",
      excerpt: "We start from real problems on the ground, test what works, build enterprises around the best ideas, and share the evidence so others can use it.",
      body: `<p>AM Innovations Hub is a platform for research, enterprise and practical innovation. We work on challenges that matter in Africa and turn workable ideas into products, services and organisations that create economic, social and environmental value.</p>
             <p>Problems are not only obstacles. They are also openings for new knowledge, better technology, jobs and stronger institutions.</p>
             <p>We aim for solutions that can outlast a single project and become part of how systems operate.</p>`,
      tag: "Announcement"
    },
    {
      id: "biorefinery",
      title: "Unlocking Uganda’s Cellulose Economy",
      date: "2026-11-06",
      excerpt: "Presenting the Uganda Agro-Waste Biorefinery concept: turning cotton linter, citrus peelings, banana peelings and bamboo into higher-value industrial materials.",
      body: `<p>AM Innovations is developing a biorefinery approach that converts agricultural residues into useful industrial inputs. The presentation covered project leadership, partner institutions and the steps from demonstration to wider use.</p>
             <p>Feedstocks under study include cotton linter, citrus peelings, banana peelings and bamboo. These materials are often underused today and could support a local cellulose economy.</p>`,
      tag: "Projects"
    }
  ]

};
