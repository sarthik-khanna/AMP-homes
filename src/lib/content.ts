/**
 * Site content migrated from the original ampcustomhomes.com.au pages.
 * Template placeholder copy (lorem ipsum, demo team members, sample stats and
 * testimonials) from the old Webflow theme has intentionally not been carried over.
 */

export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: ReadonlyArray<string>;
  image: string;
};

export const SERVICES: ReadonlyArray<Service> = [
  {
    slug: "new-homes",
    title: "New Homes",
    summary: "Custom homes built around your needs, your block and your budget.",
    image: "/images/services/new-homes.jpg",
    body: [
      "Buying a home can be considered as once a lifetime opportunity for most people, one that will shape the environment you live in for the rest of your life. We understand how important the decision of getting yourself a good home can turn out to be. So keeping this in mind, we offer you the best homes from our top-quality and budget efficient plans.",
      "We help you build your dream house catered to your needs and customisations, and that too within your budget. Our custom homes give you the freedom to decide how your home turns out. Once you experience our new homes you will see that not only are the designs and facades pleasing, but upon close inspection even the materials used are of top grade.",
      "We are one of the best construction companies in Sydney, with guaranteed customer satisfaction that has been proven with our past projects.",
    ],
  },
  {
    slug: "unit-development",
    title: "Unit Development",
    summary: "Guidance from permit to completion, on time and within budget.",
    image: "/images/services/unit-development.jpg",
    body: [
      "AMP Custom Homes offer you the finest service when you decide on a unit development project. Unit development can be a demanding process and we are here to guide and complete your construction project so that you can ease through the process without having to worry about anything.",
      "Experienced and fully capable building practitioners will help you complete the project on time and within budget, and even after completion you can easily get in touch with us.",
      "A town planning permit is required before any unit development project gets underway. As part of our pre-construction services we help you obtain the required permit by enhancing your design plans for better chances of approval.",
    ],
  },
  {
    slug: "knock-down-rebuild",
    title: "Knock Down Rebuild",
    summary: "From the first brick down to the final fit-out, handled end to end.",
    image: "/images/services/knock-rebuild.jpg",
    body: [
      "We are experienced with many demolition and rebuild projects. Bringing down a house is like letting go of the memories you made in it, so something more beautiful needs to be built in its place — a home for new memories, or simply a complete change of style.",
      "From the demolition of the first brick all the way up to the reconstruction, we handle it all for you with well thought out plans and procedures, and effective management for efficient scheduling, timely completion and delivery within the budget estimated at the very beginning.",
      "Our experienced and skilled staff, from project managers to workers, will provide you with the best of services that you require. Please feel free to contact us for any further details and get started on rebuilding.",
    ],
  },
  {
    slug: "home-renovations",
    title: "Home Renovations",
    summary: "A fresh new feel, with the same cosy sense of home.",
    image: "/images/services/home-renovation.jpg",
    body: [
      "We at AMP Custom Homes guarantee to provide you with the best builder renovations you will find. Every renovation project promises to deliver long-lasting quality along with a new feel to the house, yet with the same old cosy feeling.",
      "We start with an on-site visit from our qualified and skilled team to assess the area for renovation and collaborate with you in bringing your ideas to reality. Our expert panel of designers ensures the best possible design outcome in accordance with your ideas, keeping safety as the number one priority.",
      "From home extensions to refurbishment and renovations, we have ample experience, so you can be assured of the best service in the market once you contact us to get started.",
    ],
  },
  {
    slug: "house-and-land",
    title: "House & Land",
    summary: "Fixed-price house and land packages with no hidden charges.",
    image: "/images/services/house-land.jpg",
    body: [
      "AMP Custom Homes help you find the best house and land packages in Sydney. Whether you are searching for your first home or for properties to invest in, we provide you with the best package deals available.",
      "Package deals can help you spend a little less and save for something else. We provide the best fixed-price deals with no extra or hidden charges. Contact us today to get the best offers available in the market right now and start investing in a home or land.",
    ],
  },
  {
    slug: "home-civil-works",
    title: "Home Civil Works",
    summary: "Demolition, excavation, road and drainage works done right.",
    image: "/images/services/civil-works.jpg",
    body: [
      "We also provide the civil works that construction demands. Jobs such as demolition works, excavation works, road works and drainage works are done by us at the least possible fee, all while providing the finest service in getting the job done.",
      "We are one of Sydney's best construction companies, with ample experience in these works from our previous construction projects, and we guarantee the best work quality available in the market today.",
    ],
  },
  {
    slug: "pre-construction-services",
    title: "Pre-Construction Services",
    summary: "Designs, estimates, DA & CC approvals and development advice.",
    image: "/images/services/pre-construction-service.jpg",
    body: [
      "Not only during an ongoing project — we also assist you with all the necessary pre-construction services. These range from preliminary designs of the project plan, project estimates and cost-benefit analysis, to DA and CC approvals, rendering to facilitate pre-sales and consulting on development options.",
      "We provide the finest of services to make the project run smoothly, on time and within budget, so you don't have to take the stress and can be satisfied once the project is completed. Contact us for any type of pre-construction service you may require.",
    ],
  },
  {
    slug: "subdivision-experts",
    title: "Subdivision Experts",
    summary: "Every inch of land considered, for independent development.",
    image: "/images/services/subdivision-experts.jpg",
    body: [
      "We offer expert subdivision of your property or land so that it is efficiently divided, taking every inch of land into account, and can be developed independently for faster project completion with quality assured.",
      "Our team of experts will collaborate with you in devising a subdivision plan that is best for your property before carrying out the construction project. Get in touch with us today to start working with us.",
    ],
  },
];

export const VALUES = [
  {
    title: "Best Quality",
    text: "AMP Custom Homes strive to provide high quality services to every customer.",
  },
  {
    title: "Genuine Cost",
    text: "We construct strong homes and buildings at a very genuine cost.",
  },
  {
    title: "100% Satisfaction",
    text: "Our motive is to construct the best and provide 100% satisfaction.",
  },
  {
    title: "Unique Solutions",
    text: "We help you find the perfect solution and craft a design to transform your space.",
  },
] as const;

export const CORE_VALUES = [
  "Professionalism",
  "High standards of workmanship & service",
  "Honesty & integrity",
  "Transparent communication",
] as const;

export const EXPERTISE = [
  {
    title: "Custom Build Designs",
    text: "We build the designs that you want. AMP Custom Homes are the perfect choice for custom builds.",
  },
  {
    title: "Home Designs",
    text: "We are experts in design, creating innovative, modern and unique homes for our clients.",
  },
  {
    title: "Renovations",
    text: "If you want to change the look and feel of your place, you're in the right place. AMP Custom Homes will renovate your house.",
  },
] as const;

export type Design = { src: string; alt: string; width: number; height: number };

const design = (src: string, alt: string, width: number, height: number): Design => ({
  src: `/images/homes/${src}`,
  alt,
  width,
  height,
});

export const DESIGNS = {
  single: [
    design("single-brick.jpg", "Single storey home with brick and render facade", 600, 400),
    design("single-hip.jpg", "Single storey home with hipped roof and double garage", 700, 406),
    design("single-curved.jpg", "Contemporary single storey home with curved roof feature", 960, 510),
    design("single-render.jpg", "Single storey home with dark brick and rendered facade", 600, 400),
    design("single-stone.jpg", "Single storey home with stacked stone and white render", 800, 598),
  ],
  double: [
    design("double-stone.jpg", "Modern double storey home with stone feature wall", 600, 400),
    design("double-timber.jpg", "Double storey home with timber cladding and balcony", 1000, 1000),
    design("modern-gable.jpg", "Double storey home with glazed gable at dusk", 1024, 741),
    design("double-dusk.jpg", "Double storey home with balcony lit at dusk", 950, 511),
    design("double-cedar.jpg", "Double storey home with cedar cladding and dark render", 600, 400),
    design("double-hamptons.jpg", "Hamptons style double storey weatherboard home", 900, 650),
    design("double-weatherboard.jpg", "Double storey weatherboard home with white picket fence", 1172, 747),
    design("double-classic.jpg", "Classic rendered double storey home with balcony", 895, 541),
  ],
  duplex: [
    design("duplex-street.jpg", "Row of contemporary duplex homes", 600, 400),
    design("duplex-terrace.jpg", "Attached duplex homes with gable roofs", 600, 400),
    design("single-stone.jpg", "Duplex frontage with stacked stone facade", 800, 598),
    design("double-dusk.jpg", "Duplex style double storey home at dusk", 950, 511),
    design("duplex-pair.jpg", "Pair of double storey duplex residences", 600, 400),
    design("single-curved.jpg", "Contemporary home with curved roof feature", 960, 510),
    design("double-weatherboard.jpg", "Weatherboard double storey residence", 1172, 747),
    design("single-hip.jpg", "Hipped roof residence with double garage", 700, 406),
  ],
} as const;

export const SUBURBS = ["Box Hill", "Campbelltown", "Colebee", "Hebersham"] as const;
export type Suburb = (typeof SUBURBS)[number];

const SITE_PHOTOS: ReadonlyArray<[number, Suburb, string]> = [
  [1, "Box Hill", "Slab preparation with reinforcement in place"],
  [2, "Campbelltown", "Concrete pour underway on site"],
  [3, "Colebee", "Steel reinforcement laid ahead of the slab pour"],
  [4, "Hebersham", "Concrete being placed across the slab"],
  [5, "Colebee", "Completed slab ready for framing"],
  [6, "Campbelltown", "Brickwork underway on site"],
  [7, "Box Hill", "AMP Custom Homes site fencing and signage"],
  [8, "Colebee", "Reinforcement mesh across the house footprint"],
  [9, "Campbelltown", "Team finishing the concrete slab"],
  [10, "Hebersham", "Wall frames standing on the slab"],
  [11, "Campbelltown", "Reinforcement grid before the pour"],
  [12, "Box Hill", "Concrete pump at work on site"],
  [13, "Campbelltown", "Timber frames rising from the slab"],
  [14, "Hebersham", "Framing and structural posts in progress"],
  [15, "Box Hill", "Finished slab in an established street"],
  [16, "Colebee", "Prepared site with formwork and fencing"],
  [17, "Box Hill", "Site set out with formwork and services"],
  [18, "Campbelltown", "Site works with insulation panels in place"],
];

export const GALLERY = SITE_PHOTOS.map(([n, suburb, alt]) => ({
  src: `/images/gallery/site-${String(n).padStart(2, "0")}.jpg`,
  suburb,
  alt: `${alt} — ${suburb}`,
  width: 440,
  height: 360,
}));

export const KDR_APPROVAL_STEPS = [
  {
    title: "Preparing plans",
    text: "Customised single or double storey designs drawn to suit your land size, from our extensive range of floor plans, facades and colour schemes.",
  },
  {
    title: "Acquiring all necessary certificates",
    text: "We undertake all the work required to submit and receive your DA (Development Approval) and CC (Construction Certificate).",
  },
  {
    title: "Lodgement with Council",
    text: "We lodge the work permit with Council and manage the approval process on your behalf.",
  },
] as const;

export const KDR_BENEFITS = [
  { title: "Keep the same address", text: "A knock down rebuild lets you stay in the area you've grown to love." },
  { title: "Stay close to friends", text: "Enjoy your new home while staying close to your friends." },
  { title: "Save real estate or stamp duty fees", text: "You can save real estate or stamp duty fees with a knock down rebuild." },
  { title: "Build exactly what you want", text: "Build your new home exactly the way you want without changing your location." },
  { title: "Stay near your kids' school", text: "With a knock down rebuild, your new home remains near your kids' school." },
  { title: "Save compared to a renovation", text: "A knock down rebuild can cost you less than an extensive renovation." },
  { title: "Increase the value of your asset", text: "A knock down rebuild increases your home and land's worth." },
  { title: "Designed to suit your needs", text: "Your new home is specially designed to suit all of your needs." },
] as const;

export const FAQS = [
  {
    q: "Do you handle DA and CC approvals?",
    a: "Yes. As part of our pre-construction services we prepare plans, acquire all necessary certificates, and lodge the work permit with Council — including DA (Development Approval) and CC (Construction Certificate).",
  },
  {
    q: "Can you build on sloping or narrow blocks?",
    a: "We rebuild on all types of sites including sloping, narrow and level blocks, and customise single or double storey designs to suit your land size.",
  },
  {
    q: "Do you offer house and land packages?",
    a: "Yes. Home and land packages are available at AMP Custom Homes, with fixed-price deals and no extra or hidden charges.",
  },
  {
    q: "Can you help me with finance?",
    a: "Our associates specialise in financial solutions for home buyers — whether you need assistance organising an initial deposit or a home loan. Call us to make an appointment.",
  },
  {
    q: "Which areas do you build in?",
    a: "We are a Sydney based builder located at The Ponds, with recent projects across Box Hill, Campbelltown, Colebee and Hebersham.",
  },
] as const;
