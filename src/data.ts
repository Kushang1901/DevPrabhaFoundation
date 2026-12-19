import {
  Activity,
  Project,
  Quote,
  TeamMember,
  Blog,
  BankDetails,
  TrustLegalDetails,
  CoreValue,
  BeneficiaryStory,
  Achievement,
  GalleryVideo,
  GalleryEvent,
  NewsItem,
} from "./types";

export const IMPACT_COUNTERS = [
  { count: 107, label: "Health Development Camps", suffix: "+" },
  { count: 79, label: "Vocational & Skill Trainings", suffix: "+" },
  { count: 125, label: "Environment Awareness Drives", suffix: "+" },
  { count: 207, label: "Children Educated & Supported", suffix: "+" },
];

export const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    description:
      "To build an inclusive, healthy, educated, and empowered society where every individual has the opportunity to live with dignity, equality, and self-reliance.",
    icon: "Eye",
  },
  mission: {
    title: "Our Mission",
    description:
      "To bring sustainable social transformation through accessible healthcare, quality education, livelihood opportunities, and collaborative partnerships with corporates, government institutions, and communities.",
    icon: "Compass",
  },
  objectives: {
    title: "Our Objectives",
    description:
      "Strengthening local healthcare infrastructure, establishing an affordable multispecialty hospital for Champaran and adjoining Nepal, conducting preventive health campaigns, advancing underprivileged child education, empowering women, conserving the environment, and fostering vocational entrepreneurship.",
    icon: "Target",
  },
  objectivesList: [
    "Strengthening local healthcare infrastructure across rural blocks;",
    "Establishing an affordable multispecialty hospital providing cost-effective quality care to the people of Champaran and adjoining Nepal;",
    "Conducting preventive healthcare and hygiene awareness campaigns;",
    "Advancing quality education and retention support for underprivileged children;",
    "Empowering women through self-help groups and financial literacy;",
    "Promoting environmental conservation and climate-resilient agroforestry;",
    "Fostering entrepreneurship development through vocational skill training.",
  ],
};

export const QUOTES: Quote[] = [
  {
    text: "True development of a society and a nation is only possible when every individual is healthy, educated, and self-reliant.",
    author: "Prof. (Dr.) B.B. Thakur",
    role: "Governing Council • M.D., F.I.C.P.",
  },
  {
    text: "Harmonizing rural prosperity with ecological preservation and community agroforestry is the foundation of sustainable, climate-resilient development.",
    author: "Dr. Shobh Nath Rai (Dr. S.N. Rai)",
    role: "IFS (Retd.) • Former PCCF (Karnataka)",
  },
  {
    text: "Lasting national development begins in our villages—when farmers are empowered with sustainable tools, fair opportunities, and essential social infrastructure.",
    author: "Shri Birendra Kunwar",
    role: "Founder & Executive Trustee • Farmer & Social Worker",
  },
  {
    text: "A man's mind, stretched by new ideas, may never return to its original dimensions.",
    author: "Oliver Wendell Holmes Jr.",
    role: "",
  },
  {
    text: "Arise, awake, and stop not till the goal is reached.",
    author: "Swami Vivekananda",
    role: "Spiritual Leader & Reformer",
  },
  {
    text: "The best way to find yourself is to lose yourself in the service of others.",
    author: "Mahatma Gandhi",
    role: "Father of the Nation",
  },

  // {
  //   text: "Learning gives creativity, creativity leads to thinking, thinking provides knowledge, and knowledge makes you great.",
  //   author: "Dr. A.P.J. Abdul Kalam",
  //   role: "Scientist & 11th President of India",
  // },

  // {
  //   text: "Not all of us can do great things. But we can do small things with great love.",
  //   author: "Mother Teresa",
  //   role: "Saint of the Gutters & Nobel Laureate",
  // },
  // {
  //   text: "I do not think in terms of work-life balance. I think in terms of work-life integration. Make your work your passion and you will never work a day in your life.",
  //   author: "Ratan Tata",
  //   role: "Industrialist & Philanthropist",
  // },
  // {
  //   text: "Education is the most powerful weapon which you can use to change the world.",
  //   author: "Nelson Mandela",
  //   role: "Anti-apartheid Activist & President of South Africa",
  // },
];

const womenempowerment = "/images/womenempowerment.webp";
export const WORKING_AREAS = [
  {
    id: "healthcare",
    title: "Healthcare & Nutrition",
    description:
      "Organizing diagnosis camps, distributing essential pediatric and geriatric supplements, and spreading hygiene awareness in underserved rural communities.",
    icon: "Activity",
    image:
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    gradient: "from-sky-700 to-teal-600",
  },
  {
    id: "education",
    title: "Education & Skilling",
    description:
      "Unlocking access to digitized materials, tutoring kids, and supporting foundational literacy for students standard 1 to 10.",
    icon: "BookOpen",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
    gradient: "from-blue-900 to-indigo-800",
  },
  {
    id: "women",
    title: "Women Empowerment",
    description:
      "Empowering rural women through tailoring, computer training, financial literacy courses, and setup of collaborative Self-Help Groups (SHGs).",
    icon: "Heart",
    image:
      womenempowerment,
    gradient: "from-rose-700 to-orange-600",
  },
  {
    id: "environment",
    title: "Environment & Climate Change",
    description:
      "Leading sapling plantations, lake cleanup drives, plastic-free campaigns, and solid-waste recycling guidelines for standard households.",
    icon: "Leaf",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    gradient: "from-emerald-700 to-teal-700",
  },
  {
    id: "agro",
    title: "Agro-Entrepreneurship",
    description:
      "Guiding micro-farmers with organic manure composting techniques, solar irrigation methods, and local cooperative crop markets.",
    icon: "Sprout",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800",
    gradient: "from-amber-700 to-orange-700",
  },
];

const bloodonations = "/images/bloodonations.webp";

export const ACTIVITIES: Activity[] = [
  {
    id: "act-1",
    title: "Health Development Camps",
    description:
      "Free medical screening, pediatric vitamins, dental care, and cardiac check-up drives conducted across remote blocks using modern testing equipment.",
    category: "healthcare",
    image:
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "Dev Prabha Foundation coordinates with community healthcare professionals to organize intensive Health Development Camps in underserved locations. These camps offer direct consultations, deliver critical diagnostics for hypertension and blood sugar, and provide free medicines, children's nutrition syrups, and specialized referrals.",
    impact:
      "Over 5,000 households received preventive screenings in the past year.",
  },
  {
    id: "act-2",
    title: "Educational Support Programs",
    description:
      "Supplying notebooks, bicycles for girls from remote villages, tablets, and tutoring lessons to prevent public school drop-outs.",
    category: "education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "Under our flagship Shiksha Initiative, we seek to reduce dropout rates among girls and underserved communities. DPF provides essential micro-grants, bicycles to bridge transportation gaps to high schools, textbooks, notebooks, and setup of evening smart-study centers equipped with custom study modules.",
    impact: "Supported 200+ kids, maintaining a 98% retention rate in schools.",
  },
  {
    id: "act-3",
    title: "Women Empowerment Workshops",
    description:
      "Comprehensive vocational tutorials in advanced tailoring, embroidery, digital micro-marketing, and managing bank credit schemes.",
    category: "women",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "DPF firmly believes that empowering women is the fastest driver of rural welfare. We run vocational schools for sewing and digital skills. Our workshops also guide women in forming Self-Help Groups (SHGs) to easily borrow bank credits and initiate home-made handicraft or spice enterprises.",
    impact:
      "Established 15 functional SHGs, rendering 150+ women financially independent.",
  },
  {
    id: "act-4",
    title: "Food Distribution & Nutrition Drives",
    description:
      "Delivering hot wholesome lunch packets, pregnancy nutrient charts, and dry ration grocery bags to migrant laborers and vulnerable families.",
    category: "general",
    image:
      "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "Our daily/weekly Annapurna Drives distribute fresh nutritious cooked meals consisting of standard pulses, grains, and greens. Additionally, we consult lactating and pregnant mothers with custom protein bars and guide sessions on hygienic infants nursing.",
    impact:
      "Over 12,000 warm meals distributed safely to vulnerable families and migrant communities.",
  },
  {
    id: "act-5",
    title: "Rural Infrastructure Development",
    description:
      "Installing solar-powered street lamps, setting up safe community drinking water filters, and aiding village sanitation paths.",
    category: "rural",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "Rural development focuses on hygiene and infrastructure. Dev Prabha Foundation installs automated bio-toilets and high-capacity central water purifiers in primary public spots, while fixing energy shortages via efficient solar lanterns on village corridors.",
    impact:
      "Electrified 12 dark village corridors and served 1,200 villagers with arsenic-free water.",
  },
  {
    id: "act-6",
    title: "Tree Plantation & Environment Conservation",
    description:
      "Afforestation campaigns mapping native medicinal plants and teaching school children about soil conservation and waste management.",
    category: "environment",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "Our environmental arm coordinates mass seed distribution and tree planting activities during the monsoon. We focus on fast-growing native shaded trees such as Neem and Peepal alongside educating local community youth about plastic disposal routines.",
    impact:
      "10,000+ native saplings planted with verified community watering watch groups.",
  },
  {
    id: "act-7",
    title: "Skill Training & Digital Literacy",
    description:
      "Basic programming, typing classes, retail management techniques, and interview preparation for youth in suburban zones.",
    category: "education",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "We organize computer modules and digital operations tutoring for educated rural youths who struggle to find corporate roles. This includes introductory MS Office suite, basic typing, web search, and communication grooming to prepare them for entry jobs.",
    impact:
      "79 youth certified in digital basics, with 34 placed in nearby urban retail shops.",
  },
  {
    id: "act-8",
    title: "Child Protection & General Welfare",
    description:
      "Child health clinics, vaccine awareness drives, and interactive play sessions in state-run crèches (Anganwadis).",
    category: "general",
    image:
      "https://images.unsplash.com/photo-1594708767771-a7502209ff51?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "We safeguard child growth by improving local public daycares. We supply colorful educational toys, primary learning charts, and facilitate pediatric checkups with booster immunization calendars for children from daily wage earners.",
    impact:
      "Over 500 toddlers in village Anganwadis benefitted with quality play material.",
  },
  {
    id: "act-9",
    title: "Career Guidance & Counseling",
    description:
      "Inviting industry professionals to guide rural high school students on competitive examinations, colleges, and trades.",
    category: "education",
    image:
      "https://images.unsplash.com/photo-1510070112810-d4e9a46d9e91?auto=format&fit=crop&q=80&w=800",
    fullContent:
      "High school children in villages are often unaware of vocational avenues. DPF brings counselors, engineering and medical professionals, and civil services experts to advise them on educational path opportunities, scholarships, and technical trades.",
    impact:
      "Guided 300+ secondary school students in shaping their career paths.",
  },
  {
    id: "act-10",
    title: "Blood Donation Camps",
    description:
      "Collaborating with authorized government blood banks to save emergency pediatric and surgery patients.",
    category: "healthcare",
    image: bloodonations,
    fullContent:
      "DPF conducts systematic blood registration camps where local volunteers safely donate blood to government-run medical colleges and diagnostic centers. Clean conditions are maintained with nutritious recovery refreshments.",
    impact:
      "Gathered 450+ blood units directly assisting oncology and trauma center networks.",
  },
];

const hospital = "/images/hospital.webp";
const medicalcamp = "/images/medicalcamp.webp";
const canopy = "/images/canopy.webp";
const kalyani = "/images/kalyani.webp";
export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "DevPrabha Memorial Hospital",
    description:
      "DevPrabha Memorial Hospital, Sugauli, is a proposed 200-bed multispecialty healthcare centre being built with community support and endowments to bridge the healthcare gap and provide accessible, quality treatment to underprivileged and rural families.",
    image: hospital,
    status: "proposed",
    location: "Sugauli, East Champaran, Bihar",
    beneficiaries: "200-Bed Multispecialty Care for Rural Families",
    details:
      "DevPrabha Memorial Hospital is a proposed 200-bed multispecialty healthcare center dedicated to providing affordable and quality medical services to poor and underprivileged communities.",
  },

  {
    id: "proj-2",
    title: "Sanjeevani Free Mega Medical Camps",
    description:
      "A specialized healthcare initiative organizing large-scale diagnostic camps in remote blocks. In partnership with volunteer surgeons and specialists, we provide free eye surgeries, dental check-ups, and pediatric care directly to pockets lacking stable medical infrastructure.",
    image: medicalcamp,
    status: "ongoing",
    location: "Sugauli, East Champaran, Bihar",
    beneficiaries: "8,500+ Tribal & Rural Patients",
    details:
      "Our periodic mega camps bridge the immediate gap for specialized treatments. We offer diagnostic screenings, distribute free corrective eyeglasses, and sponsor critical corrective surgeries for families living below the poverty line.",
  },
  {
    id: "proj-3",
    title: "Green Canopy Community Plantation Drive",
    description:
      "A localized environmental movement focused on restoring biodiversity and establishing community fruit orchards. By involving local youth and schools, we plant native, climate-resilient trees to combat soil erosion and create sustainable ecological zones.",
    image: canopy,
    status: "ongoing",
    location: "Sugauli, East Champaran, Bihar",
    beneficiaries: "25+ Villages & Local Ecosystems",
    details:
      "This green initiative combats rapid deforestation while giving rural communities a source of seasonal fruit income. Over 50,000 saplings have been planted alongside local water bodies to naturally replenish depleting groundwater levels.",
  },
  {
    id: "proj-4",
    title: "Kalyani Women-Led Agro-Kendra Initiative",
    description:
      "An integrated project empowering rural women through sustainable organic farming and micro-enterprise development. We provide training in climate-smart agriculture, high-yield organic composting, and direct farm-to-market trade channels.",
    image: kalyani,
    status: "proposed",
    location: "Sugauli, East Champaran, Bihar",
    beneficiaries: "1,800+ Women Farmers",
    details:
      "By transforming traditional homemakers into skilled agri-entrepreneurs, this project ensures financial independence. The program supplies initial bio-fertilizers, high-quality seeds, and sets up community grain-banks completely managed by local women self-help groups.",
  },
];

const thakur = "/images/thakur.webp";
const shob = "/images/shob.webp";
const birendra = "/images/birendra.webp";

export const FOUNDERS: TeamMember[] = [
  {
    slug: "dr-bb-thakur",
    name: "Prof. (Dr.) B.B. Thakur",
    role: "M.D., F.I.C.P., F.I.A.M.S., F.I.A.C.M., F.A.C.P., F.I.S.P.D.",
    subtitle: "Distinguished Physician, Medical Academician & Social Reformer",
    image: thakur,
    bio: "A distinguished physician, medical academician, and lifelong social worker who has dedicated decades to community healthcare and rural upliftment, guiding Dev Prabha Foundation to serve underserved communities.",
    executiveSummary:
      "Prof. (Dr.) B.B. Thakur is a renowned senior physician, medical educator, and lifelong philanthropist based in Muzaffarpur, Bihar. With over five decades of dedicated service in clinical medicine, medical academia, and national healthcare leadership, Dr. Thakur brings visionary guidance to the Dev Prabha Foundation. His unwavering commitment to bridging the urban-rural healthcare divide and empowering underserved communities drives the foundation’s mission across rural Bihar.",
    sections: [
      {
        heading: "Academic & Clinical Career",
        items: [
          {
            label: "Medical Education",
            text: "Dr. Thakur completed his M.B.B.S. and Doctor of Medicine (M.D.) from the prestigious Patna Medical College, laying a strong foundation for a lifelong pursuit of clinical excellence.",
          },
          {
            label: "Academic Leadership",
            text: "He served with distinction as a Professor of Medicine at Sri Krishna Medical College and Hospital (SKMCH), Muzaffarpur, mentoring generations of young doctors and medical researchers.",
          },
          {
            label: "Clinical Expertise",
            text: "Practicing in Muzaffarpur for more than 50 years, he is widely respected for his expertise in internal medicine, diabetology, hypertension, and cardiovascular disorders.",
          },
        ],
      },
      {
        heading: "National Medical Leadership & Fellowships",
        intro:
          "Dr. Thakur has held several of the highest leadership positions in Indian medical associations, shaping clinical guidelines and continuing medical education across the country:",
        items: [
          { label: "Past National President", text: "Association of Physicians of India (API)" },
          { label: "Past National President", text: "Hypertension Society of India (HSI)" },
          { label: "Former Dean", text: "Indian College of Physicians (ICP)" },
          { label: "Patron", text: "Clinical Cardio and Diabetic Society of India (CCDSI)" },
          { label: "F.I.C.P.", text: "Fellow of the Indian College of Physicians" },
          { label: "F.I.A.M.S.", text: "Fellow of the IMA Academy of Medical Specialities" },
          { label: "F.I.A.C.M.", text: "Fellow of the Indian Association of Clinical Medicine" },
          { label: "F.A.C.P.", text: "Fellow of the American College of Physicians" },
          {
            label: "F.I.S.P.D.",
            text: "Fellow of the Indian Society of Pediatric and Adolescent Endocrinology / Diabetology",
          },
        ],
      },
      {
        heading: "Awards & Recognition",
        items: [
          {
            label: "Dr. Jivraj Mehta Award (2018)",
            text: "Honored by the national body of the Association of Physicians of India (API) in Kochi with a Gold Medal and Citation (presented by the Governor of Kerala) for his invaluable contributions to the medical fraternity and dedicated healthcare service.",
          },
          {
            label: "Research Contributions",
            text: "He has presented numerous scientific papers at national and international forums, notably advancing clinical understanding in areas such as resistant and refractory hypertension.",
          },
        ],
      },
      {
        heading: "Vision & Role at Dev Prabha Foundation",
        intro:
          "Beyond his clinical and academic accolades, Dr. Thakur has dedicated decades to grassroots social welfare and rural upliftment. Driven by the belief that true societal progress begins when individuals are healthy, educated, and self-reliant, he helps guide the Dev Prabha Foundation across its core pillars of Health, Education, Livelihood, and Prosperity (HELP):",
        items: [
          {
            label: "Accessible Rural Healthcare",
            text: "Spearheading initiatives like the Sanjeevani Free Mega Medical Camps—which have served thousands of tribal and rural patients—and guiding the development of the 200-bed DevPrabha Memorial Hospital in Sugauli, East Champaran.",
          },
          {
            label: "Grassroots Education & Empowerment",
            text: "Supporting educational retention programs, skill development, and sustainable livelihood opportunities to uplift marginalized communities across Bihar.",
          },
        ],
      },
    ],
    quote:
      "True development of a society and a nation is only possible when every individual is healthy, educated, and self-reliant.",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      facebook: "https://www.facebook.com/devprabhafoundation/",
    },
  },
  {
    slug: "dr-shobh-nath-rai",
    name: "Dr. Shobh Nath Rai (Dr. S.N. Rai)",
    role: "IFS (Retd.) | Former Principal Chief Conservator of Forests (Karnataka)",
    subtitle: "Eminent Forester, Tropical Silviculturist & Environmental Conservationist",
    image: shob,
    bio: "A retired Indian Forest Service (IFS) officer with distinguished diplomatic and administrative experience. He brings decades of leadership in public service, strategic partnerships, and community development.",
    executiveSummary:
      "Dr. Shobh Nath Rai was a celebrated officer of the Indian Forest Service (IFS), globally recognized for his pioneering contributions to tropical silviculture, biodiversity conservation, and natural forest management. Having served at the highest levels of forest administration in India—including as the Principal Chief Conservator of Forests (PCCF), Government of Karnataka, and Director of the Forest Survey of India (FSI)—Dr. Rai brought decades of administrative wisdom and environmental stewardship to the Dev Prabha Foundation.",
    sections: [
      {
        heading: "Distinguished Career in the Indian Forest Service",
        intro:
          "Joining the Indian Forest Service (1968 Batch), Dr. Rai dedicated nearly four decades to protecting India's ecological heritage before retiring in July 2005:",
        items: [
          {
            label: "Principal Chief Conservator of Forests (PCCF), Karnataka",
            text: "As the head of the Karnataka Forest Department, he led state-wide conservation strategies, championed the ecological protection of the Western Ghats, and guided sustainable forest governance.",
          },
          {
            label: "Director, Forest Survey of India (FSI), Dehradun",
            text: "On central deputation in the mid-1990s, he headed the national agency responsible for assessing and monitoring India's forest and tree cover, overseeing critical national reports on vegetation, mangroves, and protected areas.",
          },
          {
            label: "Forestry Education & Field Leadership",
            text: "Throughout his tenure, he held key roles in forest research, working plan formulation, and capacity building across Karnataka's major forest circles.",
          },
        ],
      },
      {
        heading: "Scientific & Ecological Contributions",
        intro:
          "Beyond administration, Dr. Rai was a prolific researcher whose data and publications remain foundational reference points in Indian forestry:",
        items: [
          {
            label: "Tropical Silviculture & Sandalwood Research",
            text: "He conducted landmark, long-term studies on the natural growth, regeneration, and heartwood formation of Indian Sandalwood (Santalum album), as well as tropical wet evergreen forests and eucalyptus species trials.",
          },
          {
            label: "Board Member, ATREE",
            text: "He served on the Board of the Ashoka Trust for Research in Ecology and the Environment (ATREE), helping bridge scientific research with grassroots biodiversity conservation and community agroforestry.",
          },
          {
            label: "Global Recognition",
            text: "In recognition of his lifetime dedication to forest ecology and conservation science, he was honored with a Lifetime Achievement Award by the Association for Tropical Biology and Conservation (ATBC).",
          },
        ],
      },
    ],
    closingNote: {
      heading: "Legacy & Guidance at Dev Prabha Foundation",
      text: "Dr. Rai’s deep expertise in community agroforestry, eco-restoration, and sustainable livelihoods directly informed the environmental and rural development vision of the Dev Prabha Foundation. His guidance helped shape initiatives focused on environmental sustainability, climate resilience, and harmonizing rural prosperity with ecological preservation.",
    },
    socials: {
      linkedin: "https://linkedin.com",
      facebook: "https://www.facebook.com/devprabhafoundation/",
    },
  },
  {
    slug: "shri-birendra-kunwar",
    name: "Shri Birendra Kunwar",
    role: "Founder & Executive Trustee | Farmer & Grassroots Social Worker",
    subtitle: "Champion of Sustainable Agriculture, Farmer Welfare & Rural Empowerment",
    image: birendra,
    bio: "A dedicated farmer and grassroots social worker deeply rooted in rural India. He champions sustainable agriculture, farmer welfare, and community-led initiatives to strengthen village livelihoods.",
    executiveSummary:
      "Shri Birendra Kunwar is a dedicated agriculturist, grassroots social reformer, and a Founder & Executive Trustee of the Dev Prabha Foundation. Deeply rooted in the rural heartland of Bihar, he brings firsthand lived experience of agrarian life and community mobilization to the foundation's leadership. His practical wisdom ensures that every initiative under the foundation’s HELP (Health, Education, Livelihood, and Prosperity) framework remains accessible, culturally grounded, and directly impactful for the villagers it serves.",
    sections: [
      {
        heading: "Grassroots Leadership & Rural Roots",
        items: [
          {
            label: "Voice of the Farming Community",
            text: "Having spent his life working the land and standing alongside fellow farmers in Bihar, Shri Kunwar possesses an intimate understanding of the economic, environmental, and infrastructural challenges faced by small and marginal landholders.",
          },
          {
            label: "Community Mobilization",
            text: "Operating on the ground in East Champaran and surrounding rural blocks, he plays a pivotal role in building trust between local communities and the foundation, ensuring high participation in welfare drives, health camps, and educational programs.",
          },
        ],
      },
      {
        heading: "Key Focus Areas at Dev Prabha Foundation",
        intro:
          "As an Executive Trustee, Shri Birendra Kunwar guides the ground-level execution of the foundation's rural upliftment missions:",
        items: [
          {
            label: "Sustainable Agriculture & Agro-Entrepreneurship",
            text: "Advocating for eco-friendly farming practices, soil health preservation, and modern agricultural techniques that boost crop resilience and help farmers transition toward profitable agro-entrepreneurship.",
          },
          {
            label: "Village Livelihoods & Self-Reliance",
            text: "Championing community-led livelihood programs, rural skill development, and Self-Help Groups (SHGs) that create sustainable local income opportunities and reduce forced migration.",
          },
          {
            label: "Access to Healthcare & Education",
            text: "Facilitating grassroots outreach for the Sanjeevani Free Mega Medical Camps and supporting the development of the DevPrabha Memorial Hospital in Sugauli, ensuring that quality medical care and schooling reach the most underserved families.",
          },
        ],
      },
    ],
    closingNote: {
      heading: "Vision for Rural India",
      text: "Shri Kunwar believes that lasting national development begins in the villages. By empowering farmers with sustainable tools, fair opportunities, and essential social infrastructure, he works tirelessly to foster self-reliant, dignified, and prosperous rural communities.",
    },
    socials: {
      linkedin: "https://linkedin.com",
      facebook: "https://www.facebook.com/devprabhafoundation/",
    },
  },
];

export const TEAM: TeamMember[] = [...FOUNDERS];


const gal1 = "/images/gal1.webp";
const gal2 = "/images/gal2.webp";
const gal3 = "/images/gal3.webp";
const gal4 = "/images/gal4.webp";
const gal5 = "/images/gal5.webp";
const gal6 = "/images/gal6.webp";
const gal7 = "/images/gal7.webp";
const gal8 = "/images/gal8.webp";
const gal9 = "/images/gal1.webp";
const gal10 = "/images/gal10.webp";
const gal11 = "/images/gal11.webp";

export const GALLERY_IMAGES = [
  {
    src: gal1,
    caption:
      "Healthcare doctors diagnosing children under public school health check-up campaigns.",
  },
  {
    src: gal2,
    caption:
      "Happy pupils showing their textbooks in our primary community shelter library.",
  },
  {
    src: gal3,
    caption:
      "A woman artisan practicing high-quality custom embroidery in our suburban cluster center.",
  },
  {
    src: gal4,
    caption:
      "DPF volunteers and school pupils assembling together for a community tree plantation drive.",
  },
  {
    src: gal5,
    caption:
      "Rural evening tutoring sessions designed around playful primary learning material.",
  },
  {
    src: gal6,
    caption:
      "Distribution of wholesome fresh lunches as part of our weekly Annapurna Seva nutrition program.",
  },
  {
    src: gal7,
    caption:
      "Coordinating organic composting guidelines with community agro-entrepreneurs in farm plots.",
  },
  {
    src: gal8,
    caption:
      "Children from rural communities enjoying outdoor sports in our child health and wellness program.",
  },
  {
    src: gal9,
    caption:
      "Digital Literacy tutorial taking high-schoolers through fundamental computers and typing routines.",
  },
  {
    src: gal10,
    caption:
      "Community outreach and awareness session supporting local families in East Champaran.",
  },
  {
    src: gal11,
    caption:
      "Volunteers and youth participating in a Dev Prabha Foundation community development drive.",
  },
];

export const BLOGS: Blog[] = [
  {
    id: "blog-1",
    title: "Importance of Education for Rural Children",
    description:
      "Quality education is the singular driver that breaks hereditary poverty, paving standard career paths and teaching community health ethics to remote rural youngsters.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    date: "May 15, 2026",
    author: "Dr. Devendra Pratap Singh",
    content: [
      "In India's rural segments, formal schooling remains limited due to high transport costs, deficient classroom infrastructure, and farming duties for small families. Yet, secondary schooling is the most robust key to break cycle of general deprivations.",
      "Dev Prabha Foundation addresses this systemic mismatch by delivering comprehensive tutoring networks directly inside village wards, equipping kids with essential typing, reading, and problem-solving tools.",
      "Furthermore, incorporating basic digital tools, simple tab tutorials, and evening interactive quizzes prepares these students for future jobs, building self-esteem and giving confidence to their families.",
    ],
  },
  {
    id: "blog-2",
    title: "Women Empowerment in Modern India",
    description:
      "Empowering rural women through tailoring, typing, and group banking fosters structural changes that uplift entire families and boost education metrics.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    date: "April 28, 2026",
    author: "Smt. Prabha Devi",
    content: [
      "Women hold the key for structural village development. When a mother achieves financial literacy and earns a basic income, she allocates resources to nutritious food, clinical vaccination schedules, and stable schooling for her kids.",
      "Our training centers provide custom classes in embroidery, advanced sewing machine operation, and digital commerce. We empower women with independent savings models so they are not fully dependent.",
      "By forming localized Self-Help Groups (SHGs), rural women share lessons on business safety, obtain interest-free credits, and successfully spearhead cottage industries, changing general societal mindsets.",
    ],
  },
  {
    id: "blog-3",
    title: "Healthcare Awareness in Villages",
    description:
      "Preventive medicine, nutritional guidelines, and clean drinking water are highly effective barriers against vector-borne and lifestyle illness in remote clusters.",
    image:
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800",
    date: "March 12, 2026",
    author: "Dr. Alok Verma",
    content: [
      "A substantial portion of poor rural families undergo heavy asset liquidation due to sudden, high-cost health emergencies that could have easily been avoided with early clinical diagnostics.",
      "Our mobile health vehicles deliver early warning checks of blood glucose, hypertension, and vitamin shortages directly to their streets. Educating residents about boiling water, safe refuse containers, and infant hygiene reduces infections by 60%.",
      "We continue to coordinate with district authorities to establish vaccine programs and provide accessible generic medicine dispensaries, safeguarding working elders and young children alike.",
    ],
  },
];

export const TRUST_DETAILS: TrustLegalDetails = {
  ngoName: "Dev Prabha Foundation",
  ngoType: "Public Charitable Trust (Non-Government)",
  registrationNumber: "2034/2017",
  registrationDate: "04/03/2017",
  darpanId: "BR/2018/0207803",
  section12A: "CIT(E)/Pat/12AA/04(341)/2018-19/1616-20",
  section80G: "CIT(E)/Pat/80G/11(31)/18-19/2861-65",
  registeredOffice: "Bangra, Sugauli, East Champaran, Bihar - 845456, India",
  contactPhone: "+91 9480259311",
  contactEmail: "info@dpf.org.in",

  website: "https://dpf.org.in",
};

export const BANK_DETAILS: BankDetails = {
  accountName: "DEVPRABHA FOUNDATION",
  accountNumber: "Available upon verified request",
  ifscCode: "Available upon verified request",
  bankName: "Punjab National Bank",
  branch: "Sugauli, East Champaran, Bihar",
  accountType: "Current Account",
  upiId: "",
  taxExemption: "Eligible for 50% Tax Exemption under Section 80G of Income Tax Act 1961",
  panNumber: "Protected",
};

export const CORE_VALUES: CoreValue[] = [
  {
    id: "val-1",
    title: "Compassion & Dignity",
    description:
      "Every individual deserves respectful care and opportunity regardless of socioeconomic background.",
    icon: "Heart",
  },
  {
    id: "val-2",
    title: "Transparency & Accountability",
    description:
      "Full statutory compliance (12A, 80G, NITI Aayog Darpan) and clear reporting of community funds.",
    icon: "ShieldCheck",
  },
  {
    id: "val-3",
    title: "Community Participation",
    description:
      "Designing grassroots programs alongside village families, local teachers, and self-help groups.",
    icon: "Users",
  },
  {
    id: "val-4",
    title: "Sustainable Self-Reliance",
    description:
      "Equipping people with skills, education, and preventive health so progress lasts across generations.",
    icon: "Sprout",
  },
];

export const BENEFICIARY_STORIES: BeneficiaryStory[] = [
  {
    id: "story-1",
    name: "Sunita Devi",
    location: "Sugauli Block, East Champaran",
    pillar: "Livelihood",
    quote:
      "Learning tailoring and joining the Self-Help Group helped me support my children's school fees without taking high-interest loans.",
    story:
      "After completing a 4-month vocational sewing and micro-enterprise workshop at Dev Prabha Foundation, Sunita started a home tailoring unit and now mentors five neighboring women.",
    image: "/images/womenempowerment.webp",
    outcome: "Consistent monthly household income & 5 women mentored",
  },
  {
    id: "story-2",
    name: "Ramesh Kumar & Family",
    location: "Bangra Village, Bihar",
    pillar: "Healthcare",
    quote:
      "The free diagnostic camp caught my father's blood pressure and vision issues early, and we received free medicines and glasses on the spot.",
    story:
      "Through DPF's Sanjeevani Medical Camp, over 180 elderly residents in Bangra received blood sugar screening, eye checkups, and follow-up referrals at zero cost.",
    image: "/images/medicalcamp.webp",
    outcome: "Early diagnosis & free corrective treatment",
  },
  {
    id: "story-3",
    name: "Anjali Kumari",
    location: "East Champaran Rural Cluster",
    pillar: "Education",
    quote:
      "Having an evening study center and textbooks nearby kept me in school through Class 10.",
    story:
      "First-generation learner Anjali attended Anil Educational Center's evening study circle, received syllabus books and career counseling, and topped her block's secondary school batch.",
    image: "/images/gal2.webp",
    outcome: "98% attendance & secondary school merit",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    year: "2010–2017",
    title: "Grassroots Foundation & Trust Registration",
    description:
      "Initiated community health and education drives in Bihar in 2010 and formalized as a Registered Public Charitable Trust (Reg. 2034/2017) with 12A, 80G & NITI Aayog Darpan.",
    metric: "16+ Years of Service",
  },
  {
    id: "ach-2",
    year: "2018–2023",
    title: "100+ Health & Blood Donation Camps",
    description:
      "Organized over 107 free diagnostic health camps and voluntary blood donation drives across East Champaran, serving thousands of rural households.",
    metric: "8,500+ Patients Screened",
  },
  {
    id: "ach-3",
    year: "2020–2025",
    title: "Education, Skilling & Green Canopy",
    description:
      "Supported 207+ children via Anil Educational Center, trained 79+ youth and women in vocational skills, and led 125+ tree plantation & climate drives.",
    metric: "50,000+ Saplings Planted",
  },
  {
    id: "ach-4",
    year: "2024–Present",
    title: "200-Bed DevPrabha Memorial Hospital",
    description:
      "Laid the foundation and advancing development of the 200-bed multispecialty charitable hospital in Sugauli to provide permanent affordable care.",
    metric: "Flagship Healthcare Hub",
  },
];

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: "vid-1",
    title: "DevPrabha Memorial Hospital Foundation Ceremony",
    description:
      "Highlights from the community gathering and bhoomi pujan for the 200-bed multispecialty hospital in Sugauli, East Champaran.",
    thumbnail: "/images/hospital.webp",
    duration: "03:45",
    category: "Flagship Project",
  },
  {
    id: "vid-2",
    title: "Sanjeevani Free Medical Camp in Rural Bihar",
    description:
      "On-ground coverage of doctors conducting free health screenings, eye checkups, and medicine distribution.",
    thumbnail: "/images/medicalcamp.webp",
    duration: "02:50",
    category: "Healthcare",
  },
  {
    id: "vid-3",
    title: "Women Vocational Skilling & SHG Showcase",
    description:
      "Stories from rural women trained at DPF tailoring and digital literacy centers.",
    thumbnail: "/images/womenempowerment.webp",
    duration: "04:10",
    category: "Livelihood",
  },
];

export const GALLERY_EVENTS: GalleryEvent[] = [
  {
    id: "evt-1",
    title: "Annual Health & Eye Screening Mega Camp",
    date: "November 2026",
    location: "Sugauli, East Champaran",
    description:
      "Full-day multispecialty medical camp with volunteer physicians, free medicines, and pediatric nutrition kits.",
    image: "/images/medicalcamp.webp",
    category: "Healthcare Event",
  },
  {
    id: "evt-2",
    title: "Green Canopy Monsoon Plantation Drive",
    date: "August 2026",
    location: "Bangra & Sugauli Schools",
    description:
      "Students, panchayat leaders, and DPF volunteers planted native Neem, Peepal, and fruit saplings.",
    image: "/images/gal4.webp",
    category: "Environment Event",
  },
  {
    id: "evt-3",
    title: "Voluntary Blood Donation & Youth Awareness Camp",
    date: "June 2026",
    location: "East Champaran District",
    description:
      "Youth volunteers partnered with district blood banks to address emergency maternity and trauma shortages.",
    image: "/images/bloodonations.webp",
    category: "Community Event",
  },
];

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: "news-1",
    title: "DevPrabha Memorial Hospital Project Advances Phase-1 Planning in Sugauli",
    summary:
      "Community stakeholders, medical advisors, and trustees reviewed architectural and clinical blueprints for the proposed 200-bed charitable hospital in East Champaran.",
    date: "December 2026",
    type: "news",
    tag: "Flagship Project",
    image: "/images/hospital.webp",
  },
  {
    id: "news-2",
    title: "Sanjeevani Health Camp Reaches 450+ Residents in Remote Champaran Wards",
    summary:
      "Volunteer doctors conducted free diabetes, hypertension, and pediatric screenings along with complimentary medicine distribution.",
    date: "November 2026",
    type: "update",
    tag: "Field Update",
    image: "/images/medicalcamp.webp",
  },
  {
    id: "news-3",
    title: "Anil Educational Center Launches New Evening Digital Literacy Batch",
    summary:
      "35 rural students enrolled in foundational computer and career-readiness sessions with tablets and study kits.",
    date: "October 2026",
    type: "update",
    tag: "Education",
    image: "/images/gal2.webp",
  },
  {
    id: "news-4",
    title: "DPF Invites CSR & Institutional Partners for Rural Livelihood Expansion",
    summary:
      "Registered under Section 12A, 80G, and NITI Aayog Darpan, Dev Prabha Foundation opens 2026-27 partnership tracks for women SHGs and agri-entrepreneurship.",
    date: "September 2026",
    type: "news",
    tag: "Partnership",
    image: "/images/Aboutus.webp",
  },
];

