// ---------------------------------------------------------------
// Built-in content for International Medical Center, taken from the
// client brief ("WEBSITE DETAILS" + the gastroenterology profile).
//
// It is used (1) to generate the database seed (scripts/gen-seed.mjs)
// and (2) as the fallback whenever the database can't be reached,
// so the website never goes blank. Edit live content in /admin.
// ---------------------------------------------------------------

export type ServiceGroup = { section?: string; title: string; description?: string; items: string[] };
export type Feature = { title: string; text: string };

export type ClinicSeed = {
  slug: string;
  name: string;
  short_name: string;
  icon: string;
  tagline: string;
  summary: string;
  body?: string;
  image_url?: string;
  card_image_url?: string;
  highlights: string[];
  service_groups: ServiceGroup[];
  features?: Feature[];
  seo_title?: string;
  seo_description?: string;
};

export type DoctorSeed = {
  slug: string;
  name: string;
  title: string;
  clinic_slug: string;
  experience: string;
  languages: string;
  summary: string;
  credentials: string[];
  highlights: string[];
  bio?: string;
  image_url?: string;
  seo_title?: string;
  seo_description?: string;
};

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

export const CLINICS: ClinicSeed[] = [
  {
    slug: "gynecology",
    name: "Gynecology Clinic",
    short_name: "Gynecology",
    icon: "venus",
    tagline: "Women’s health and pregnancy care, from antenatal follow-up to minimally invasive gynecologic surgery.",
    summary:
      "Dedicated care across every stage of women’s health — from routine antenatal follow-up and high-risk pregnancy management to minimally invasive laparoscopic and gynecologic care.",
    image_url: "/images/gynecology-ultrasound.jpg",
    highlights: ["Antenatal & high-risk pregnancy care", "Painless delivery options", "Infertility assessment", "Laparoscopic gynecology", "Cervical cancer screening"],
    service_groups: [
      {
        title: "Pregnancy & Delivery Care",
        items: lines(`
          Comprehensive antenatal pregnancy care
          Treatment of recurrent pregnancy loss
          Follow-up and antenatal care for high-risk pregnancies
          Management of medical disorders during pregnancy, including diabetes and hypertension in pregnancy
          Normal vaginal delivery, including painless delivery options
          Cesarean section, including painless delivery options (PCA and TAP block)
          Medical and surgical treatment of ectopic pregnancy
        `),
      },
      {
        title: "Gynecology Services",
        items: lines(`
          Infertility assessment and treatment
          Ovarian cyst management: aspiration, medical treatment, surgery and laparoscopy
          Fibroid management: medical and surgical treatment
          Diagnosis and treatment of sexually transmitted diseases
          Management of irregular, painful menses
          PCOS management: medical and laparoscopic treatment
          Treatment of endometriosis and chronic pelvic pain
          Management of urinary incontinence and pelvic organ prolapse
          Cervical cancer screening
          Family-planning counselling and treatment options
          Pre-conception (pre-marital) check-up for couples
        `),
      },
    ],
    seo_title: "Gynecology & Pregnancy Care in Dar es Salaam",
    seo_description:
      "Antenatal and high-risk pregnancy care, painless delivery options, infertility, PCOS, fibroids, endometriosis and laparoscopic gynecology at International Medical Center, Dar es Salaam.",
  },
  {
    slug: "dermatology-aesthetics",
    name: "Dermatology & Aesthetics Clinic",
    short_name: "Dermatology & Aesthetics",
    icon: "droplets",
    tagline: "Clinical treatment for complex skin conditions, plus modern injectable, laser and body-contouring procedures.",
    summary:
      "Targeted clinical treatment for complex skin conditions, paired with modern aesthetic, injectable, laser and body-contouring procedures.",
    image_url: "/images/aesthetics-suite.jpg",
    highlights: ["Acne, scars & pigmentation", "Psoriasis, vitiligo & hair loss", "Botox & dermal fillers", "Laser hair removal", "Body contouring"],
    service_groups: [
      {
        section: "Skin Diseases",
        title: "Medical Dermatology",
        items: lines(`
          Treatment of acne
          Treatment of acne scars
          Treatment of keloid scars
          Treatment of hyperpigmentation and melasma
          Treatment of skin tags
          Wart removal
          Treatment of age spots and freckles
          Treatment of skin blemishes
          Treatment of psoriasis and vitiligo
          Treatment of hair loss and alopecia
          Treatment of hirsutism
          Treatment of fungal and viral skin diseases
          Treatment of hyperhidrosis (excessive sweating)
        `),
      },
      {
        section: "Aesthetic & Cosmetic Procedures",
        title: "Botox",
        items: lines(`
          Forehead lines
          Crow’s feet
          Bunny lines
          Masseter treatment
          Hyperhidrosis (excessive sweating)
          Migraine and bruxism
          Neck rejuvenation
        `),
      },
      {
        section: "Aesthetic & Cosmetic Procedures",
        title: "Dermal Fillers",
        items: lines(`
          Lip filler
          Nasolabial line correction
          Nose filler
          Tear-trough treatment
          Chin filler
          Jawline filler
          Cheek contouring
        `),
      },
      { section: "Aesthetic & Cosmetic Procedures", title: "Thread Lifting", items: ["Thread lifting of the face"] },
      {
        section: "Aesthetic & Cosmetic Procedures",
        title: "Mesotherapy & Skin Rejuvenation",
        items: lines(`
          Microneedling
          PRP (platelet-rich plasma) regenerative therapy
          Meso Glow microneedling
          Exosome therapy
        `),
      },
      { section: "Aesthetic & Cosmetic Procedures", title: "Laser Therapy", items: ["Laser hair removal", "Fractional laser"] },
      {
        section: "Aesthetic & Cosmetic Procedures",
        title: "Body Treatments",
        items: lines(`
          Hydrofacial treatment
          Microneedling with radiofrequency (RF)
          Body lifting
          Body contouring
          Cryolipolysis and slimming
        `),
      },
    ],
    seo_title: "Dermatology & Aesthetic Clinic in Dar es Salaam",
    seo_description:
      "Acne, scars, melasma, psoriasis and hair-loss treatment, plus Botox, fillers, thread lifts, PRP, laser hair removal and body contouring at International Medical Center.",
  },
  {
    slug: "dental",
    name: "Dental Clinic",
    short_name: "Dental",
    icon: "tooth",
    tagline: "Confident smiles, exceptional care — preventive, restorative, cosmetic and orthodontic dentistry with 3D imaging.",
    summary:
      "At International Medical Center, we combine modern dental technology, clinical expertise and personalised care to provide comprehensive dental solutions in a comfortable and welcoming environment. From routine preventive check-ups to advanced restorative and cosmetic procedures, we are committed to preserving oral health, restoring beautiful smiles and improving our patients’ quality of life.",
    image_url: "/images/dental-cbct.jpg",
    highlights: ["Check-ups, scaling & fillings", "Dental implants & crowns", "Braces & clear aligners", "Teeth whitening & veneers", "3D CBCT imaging"],
    service_groups: [
      {
        title: "Preventive & General Dentistry",
        description:
          "Maintaining healthy teeth starts with prevention. Comprehensive dental examinations, professional scaling and polishing, tooth-coloured fillings, gum care and personalised oral-hygiene guidance help prevent dental problems and maintain long-term oral health.",
        items: ["Comprehensive dental examinations", "Professional scaling and polishing", "Tooth-coloured fillings", "Gum care", "Personalised oral-hygiene guidance"],
      },
      {
        title: "Dental Implants & Restorative Dentistry",
        description:
          "Restore your smile and chewing function with modern restorative solutions designed to replace missing teeth, restore damaged teeth and achieve natural-looking results.",
        items: ["Dental implants", "Crowns", "Bridges", "Customised restorations"],
      },
      {
        title: "Orthodontics & Clear Aligners",
        description:
          "Personalised orthodontic solutions to correct dental misalignment, improve bite relationships and enhance both function and appearance.",
        items: ["Conventional braces", "Clear aligners"],
      },
      {
        title: "Cosmetic Dentistry",
        description:
          "Personalised cosmetic treatments designed to create balanced, harmonious and natural-looking smiles.",
        items: ["Professional teeth whitening", "Porcelain veneers", "Aesthetic restorations", "Smile enhancement procedures"],
      },
      {
        title: "Root Canal Treatment",
        description:
          "Modern endodontic treatment to manage dental infections, relieve pain and help save teeth that might otherwise require extraction.",
        items: ["Root canal therapy"],
      },
      {
        title: "Pediatric Dentistry",
        description:
          "Gentle, child-friendly dental care in a supportive environment designed to make dental visits more comfortable for young patients.",
        items: ["Preventive examinations", "Fillings", "Oral-health education"],
      },
    ],
    features: [
      {
        title: "3D CBCT Imaging",
        text: "Advanced three-dimensional imaging provides detailed visualisation of teeth, jawbones, anatomical structures and implant sites, supporting accurate diagnosis and comprehensive treatment planning.",
      },
      {
        title: "Digital Dental Diagnostics",
        text: "Modern dental imaging supports detailed clinical assessment, better visualisation of dental conditions and more informed treatment decisions.",
      },
      {
        title: "Modern Treatment Facilities",
        text: "A comfortable, professional clinical environment with modern dental equipment and a strong focus on patient safety, precision and quality care.",
      },
    ],
    seo_title: "Dental Clinic in Dar es Salaam — Implants, Aligners & Whitening",
    seo_description:
      "Check-ups, fillings, implants, crowns, braces, clear aligners, whitening, veneers, root canal and children’s dentistry with 3D CBCT imaging at International Medical Center.",
  },
  {
    slug: "orthopedics",
    name: "Orthopedic & Trauma Surgery",
    short_name: "Orthopedics",
    icon: "bone",
    tagline: "Sports injuries, joint replacement, fractures, children’s orthopedics and hand microsurgery.",
    summary:
      "Comprehensive assessment and surgical management of musculoskeletal conditions, with a focus on pain relief, restoring function and helping patients return safely to sport, work and active living.",
    highlights: ["Sports medicine & arthroscopy", "Hip & knee replacement", "Fracture & trauma care", "Pediatric orthopedics", "Hand surgery & microsurgery"],
    service_groups: [
      {
        title: "Sports Medicine & Arthroscopy",
        items: lines(`
          Evaluation and management of ligament injuries
          Assessment and treatment of tendon injuries
          Management of meniscal injuries
          Treatment of articular cartilage injuries
          Minimally invasive arthroscopic procedures for the shoulder, knee, ankle and elbow
          Rehabilitation planning and guidance for a safe return to sport and active living
        `),
      },
      {
        title: "Arthroplasty (Joint Replacement)",
        items: lines(`
          Assessment of patients with advanced osteoarthritis
          Evaluation and management of avascular necrosis
          Assessment of degenerative joint conditions
          Hip replacement surgery
          Knee replacement surgery and replacement of other affected joints
          Pain relief and restoration of functional mobility
        `),
      },
      {
        title: "Orthopedic Trauma",
        items: lines(`
          Acute management of fractures
          Management of joint dislocations
          Treatment of complex musculoskeletal injuries
          Reconstructive management of nonunions and malunions
          Correction of post-traumatic deformities
        `),
      },
      {
        title: "Pediatric Orthopedic Surgery",
        items: lines(`
          Management of pediatric musculoskeletal conditions
          Treatment of traumatic injuries in children
          Assessment and management of growth-plate injuries
          Care for congenital limb conditions
          Management of developmental limb problems
          Child-friendly surgical approaches tailored to the needs of growing children
        `),
      },
      {
        title: "Hand Surgery & Microsurgery",
        items: lines(`
          Management of hand, wrist and forearm injuries
          Tendon repair and reconstruction
          Peripheral nerve repair and reconstruction
          Vascular repair and reconstruction
          Fracture fixation and ligament repair of the hand and wrist
          Diagnosis and treatment of compression neuropathies
          Microsurgical reconstruction using high-magnification techniques
        `),
      },
    ],
    features: [
      { title: "Clear diagnosis", text: "Detailed clinical examination and a clear explanation of the diagnosis." },
      { title: "Balanced options", text: "A balanced review of both non-surgical and surgical treatment options." },
      { title: "Guided recovery", text: "Personalised follow-up and rehabilitation guidance." },
    ],
    seo_title: "Orthopedic & Trauma Surgeon in Dar es Salaam",
    seo_description:
      "Sports injuries and arthroscopy, hip and knee replacement, fracture care, pediatric orthopedics and hand microsurgery at International Medical Center, Dar es Salaam.",
  },
  {
    slug: "laboratory",
    name: "Laboratory",
    short_name: "Laboratory",
    icon: "microscope",
    tagline: "Check-up panels and specialty tests for preventive health, fertility, hormones, infections and monitoring.",
    summary:
      "Comprehensive diagnostic panels and specialty laboratory testing supporting preventive health, fertility evaluation, hormonal balance, infectious screening and clinical monitoring.",
    image_url: "/images/lab-microscope.jpg",
    highlights: [
      "Whole body check-up",
      "Diabetic profile",
      "Hormonal profile",
      "Hepatic profile",
      "Kidney function profile",
      "Male fertility check-up",
      "Female fertility check-up",
      "Pre-conception (pre-marriage) check-up",
      "Cardiac profile",
      "Tumor markers",
      "Gynecology cancer screening",
      "Sexually transmitted diseases screening",
    ],
    service_groups: [
      { section: "Haematology", title: "Routine Haematology", items: ["Full blood count (FBC)", "Hemoglobin (Hb)", "Erythrocyte sedimentation rate (ESR)"] },
      {
        section: "Haematology",
        title: "Coagulation Profile",
        items: ["Prothrombin time (PT)", "International normalized ratio (INR)", "Partial thromboplastin time (PTT)", "D-dimer", "Fibrinogen"],
      },
      { section: "Haematology", title: "Special Haematology Tests", items: ["Sickling test", "Reticulocyte count", "CD4 test"] },
      {
        section: "Haematology",
        title: "Sexually Transmitted Diseases Screening",
        items: ["HIV", "VDRL (syphilis)", "Hepatitis B", "Hepatitis C", "HPV tests", "Pap smear", "Chlamydia", "Gonorrhea", "Herpes simplex virus"],
      },
      {
        section: "Haematology",
        title: "Serology",
        items: lines(`
          Hepatitis B screening
          Blood grouping (ABO/Rh)
          Hepatitis C screening
          HIV test
          Helicobacter pylori (H. pylori) — serum
          H. pylori — stool
          Typhoid test / Widal test
          Urine pregnancy test (UPT)
          Dengue test
          Malaria rapid diagnostic test (MRDT)
          Venereal disease research laboratory test (VDRL)
        `),
      },
      { section: "Haematology", title: "Inflammatory Marker", items: ["C-reactive protein (CRP)"] },
      {
        section: "Clinical Chemistry",
        title: "Hepatic Profile",
        items: lines(`
          Alanine aminotransferase (ALT)
          Aspartate aminotransferase (AST)
          Albumin
          Alkaline phosphatase (ALP)
          Gamma-glutamyl transferase (GGT)
          Total and direct bilirubin
          Globulin
          Albumin-to-globulin (A/G) ratio
          Total protein
        `),
      },
      { section: "Clinical Chemistry", title: "Kidney Function Profile", items: ["Urea", "Creatinine", "Uric acid"] },
      { section: "Clinical Chemistry", title: "Electrolytes & Minerals", items: ["Chloride", "Sodium", "Potassium", "Magnesium", "Calcium", "Phosphorus"] },
      {
        section: "Clinical Chemistry",
        title: "Thyroid Function Tests",
        items: ["Thyroid-stimulating hormone (TSH)", "Thyroxine (T4)", "Triiodothyronine (T3)", "Free T4 (FT4)", "Free T3 (FT3)", "Thyroglobulin"],
      },
      {
        section: "Clinical Chemistry",
        title: "Lipid Profile",
        items: ["Total cholesterol", "Triglycerides", "HDL (high-density lipoprotein)", "LDL (low-density lipoprotein)"],
      },
      { section: "Clinical Chemistry", title: "Iron Studies", items: ["Iron", "Transferrin", "Ferritin", "Total iron-binding capacity (TIBC)"] },
      {
        section: "Clinical Chemistry",
        title: "Body Fluid Analysis",
        items: ["Cerebrospinal fluid (CSF) glucose", "CSF protein", "Ascitic fluid glucose", "Ascitic fluid protein"],
      },
      { section: "Clinical Chemistry", title: "Pancreatic Tests", items: ["Amylase", "Lipase"] },
      {
        section: "Clinical Chemistry",
        title: "Reproductive Hormone Profile",
        items: lines(`
          Follicle-stimulating hormone (FSH)
          Luteinizing hormone (LH)
          Estrogen
          Prolactin
          Progesterone
          Estradiol (E2)
          Free testosterone
          Total testosterone
        `),
      },
      { section: "Clinical Chemistry", title: "B-hCG (Blood)", items: ["B-hCG quantitative", "B-hCG qualitative"] },
      {
        section: "Clinical Chemistry",
        title: "Cardiac Markers",
        items: ["Troponin I", "Troponin T", "Creatine kinase-MB (CK-MB)", "B-type natriuretic peptide (BNP)", "N-terminal pro-BNP (NT-proBNP)"],
      },
      {
        section: "Clinical Chemistry",
        title: "Diabetic Profile",
        items: lines(`
          Fasting blood glucose (FBG)
          Random blood glucose (RBG)
          Post-meal / post-prandial glucose (PG)
          Glycated hemoglobin (HbA1c)
          Oral glucose tolerance test (OGTT)
        `),
      },
      { section: "Clinical Chemistry", title: "Vitamins", items: ["Vitamin D3", "Vitamin D2", "Vitamin B12"] },
      {
        section: "Clinical Chemistry",
        title: "Tumor Markers",
        items: lines(`
          Free PSA (prostate-specific antigen)
          Total PSA (prostate-specific antigen)
          CA-125 (cancer antigen 125)
          CEA (carcinoembryonic antigen)
          CA 19-9 (carbohydrate antigen 19-9)
          AFP (alpha-fetoprotein)
          hCG (human chorionic gonadotropin)
          CA 15-3 / CA 27.29
          Pap smear
        `),
      },
      {
        section: "Parasitology",
        title: "Parasitology Tests",
        items: ["Urine analysis", "Stool analysis", "Blood slide for parasites (BS)", "Occult blood test", "MRDT", "Stool for ova and cysts", "Stool elastase"],
      },
      {
        section: "Microbiology",
        title: "Culture & Sensitivity",
        items: ["High vaginal swab (HVS) culture/sensitivity", "Blood C/S", "Pus C/S", "Urine C/S", "Stool C/S", "CSF C/S", "Body fluids C/S"],
      },
      {
        section: "Immunology",
        title: "Immunology Tests",
        items: ["Lupus anticoagulant test", "Anti-cardiolipin test", "ANA (anti-nuclear antibodies)", "Hepatitis B viral load", "HIV viral load", "Allergy test"],
      },
      { section: "Other Tests", title: "Other Tests", items: ["NIPT screening", "Semen analysis", "Pap smear"] },
    ],
    seo_title: "Medical Laboratory & Health Check-ups in Dar es Salaam",
    seo_description:
      "Whole body check-ups, diabetic, hormonal, liver, kidney, cardiac and fertility panels, tumor markers, STD screening, NIPT and more at the International Medical Center laboratory.",
  },
  {
    slug: "cardiology",
    name: "Cardiology Clinic",
    short_name: "Cardiology",
    icon: "heart-pulse",
    tagline: "Heart care from early screening and non-invasive tests to specialised management and urgent interventions.",
    summary:
      "Comprehensive heart and cardiovascular care — from early screening and non-invasive diagnostics to specialised management and urgent cardiac interventions.",
    highlights: ["ECG & echocardiography", "Holter & blood-pressure monitoring", "Stress testing", "Hypertension & cholesterol care", "Cardiac catheterisation"],
    service_groups: [
      {
        title: "Diagnostic Testing & Heart Monitoring",
        items: lines(`
          Electrocardiogram (ECG): rapid electrical heart-rhythm screening
          Adult echocardiography: detailed ultrasound imaging of heart structure and pumping function
          Holter monitoring: continuous heart-rhythm tracking for fast or irregular heartbeats
          Ambulatory blood pressure monitoring: extended tracking for suspected or unclear hypertension
          Exercise ECG (stress test): heart evaluation during physical exertion for suspected chest pain
          Cardiac fitness assessment: targeted cardiovascular evaluation for athletes and active individuals
        `),
      },
      {
        title: "Chest Pain & Cardiac Interventions",
        items: lines(`
          Chest pain evaluation: assessment and management of cardiac and non-cardiac chest pain
          Cardiac chest pain treatment: targeted medical care for heart-related chest pain
          Cardiac catheterisation for chronic chest pain that does not respond to standard treatment
          Urgent cardiac catheterisation: rapid intervention for life-threatening heart attacks
        `),
      },
      {
        title: "Risk Factors & Preventive Care",
        items: [
          "Hypertension care: screening, ongoing management and follow-up for high blood pressure",
          "Cholesterol management: evaluation, treatment and long-term follow-up",
        ],
      },
      {
        title: "Specialised & Long-Term Heart Care",
        items: lines(`
          Heart failure management: structured care and follow-up to support heart function and quality of life
          Valve disease care: monitoring and long-term management of heart-valve conditions
          Arrhythmia management: diagnosis and ongoing care for irregular heartbeats
          Cardio-obstetrics: dedicated care for pregnant women living with heart conditions
        `),
      },
    ],
    seo_title: "Cardiologist in Dar es Salaam — ECG, Echo & Heart Care",
    seo_description:
      "ECG, echocardiography, Holter and blood-pressure monitoring, stress tests, hypertension and cholesterol care, heart failure, arrhythmia and cardiac catheterisation at International Medical Center.",
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology & Hepatology Clinic",
    short_name: "Gastroenterology",
    icon: "stomach",
    tagline: "Stomach, bowel and liver care, advanced endoscopy, tropical and infectious diseases, and obesity management.",
    summary:
      "Expert diagnosis and treatment of digestive and liver conditions — from routine check-ups to advanced diagnostic and therapeutic endoscopy — together with care for tropical and infectious diseases, all in one clinic.",
    highlights: ["Gastroscopy & colonoscopy", "Liver disease & hepatitis", "ERCP, EUS & advanced endoscopy", "Tropical & infectious diseases", "Gastric balloon for weight loss"],
    service_groups: [
      {
        title: "Gastroenterology & Hepatology",
        items: ["Diagnosis and treatment of acute and chronic gastrointestinal disorders", "Liver cirrhosis", "Inflammatory bowel disease", "Related complications"],
      },
      {
        title: "Tropical & Infectious Diseases",
        items: lines(`
          Hepatitis B: diagnosis, treatment and follow-up
          Hepatitis C: diagnosis, treatment and follow-up
          Hepatitis A: diagnosis, treatment and follow-up
          HIV: diagnosis, treatment and follow-up
          Malaria: diagnosis and treatment
          Dengue: diagnosis and treatment
          Tuberculosis: diagnosis and treatment
          Other tropical diseases: diagnosis and treatment
        `),
      },
      {
        section: "Advanced Endoscopy",
        title: "Upper GI Endoscopy (Gastroscopy)",
        description:
          "Includes variceal band ligation, sclerotherapy, hemo-clipping, injection therapy and argon plasma coagulation.",
        items: lines(`
          Peptic ulcer disease
          Gastroesophageal reflux disease (GERD) and esophagitis
          Esophageal varices
          Upper GI bleeding
          Dyspepsia
          Esophageal strictures
        `),
      },
      {
        section: "Advanced Endoscopy",
        title: "Lower GI Endoscopy (Colonoscopy)",
        items: ["Colorectal cancer screening", "Evaluation of lower GI bleeding", "Diagnosis and management of colon polyps", "Inflammatory bowel disease assessment", "Colonic tumor resection"],
      },
      {
        section: "Advanced Endoscopy",
        title: "ERCP",
        description: "Endoscopic retrograde cholangiopancreatography, using stents, dilators and baskets.",
        items: ["Common bile duct stones", "Obstructive jaundice", "Cholangitis", "Benign and malignant biliary strictures", "Pancreatic duct disorders"],
      },
      {
        section: "Advanced Endoscopy",
        title: "EUS (Endoscopic Ultrasound)",
        items: ["Evaluation of pancreatic masses", "Biliary lesions", "Subepithelial GI tumors", "Staging of gastrointestinal malignancies"],
      },
      {
        section: "Advanced Endoscopy",
        title: "EMR & ESD",
        description: "Endoscopic mucosal resection and submucosal dissection.",
        items: ["Removal of early gastrointestinal cancers", "Large polyps", "Barrett’s-related lesions", "Colonic tumors"],
      },
      {
        section: "Advanced Endoscopy",
        title: "Stenting, PEG & GI Bleeding",
        items: [
          "Esophageal, duodenal and colonic stenting for malignant or benign strictures",
          "PEG tube insertion for long-term enteral feeding",
          "Emergency endoscopic control of upper and lower GI bleeding",
        ],
      },
      {
        title: "Diagnostic & Interventional Ultrasound",
        items: ["Abdominal ultrasound", "Ultrasound-guided liver biopsy", "Pleural tapping", "Paracentesis", "Central venous line insertion"],
      },
      {
        title: "Obesity Management",
        items: ["Gastric balloon placement for weight loss", "Other endoscopic obesity procedures combined with medical and dietary management"],
      },
    ],
    seo_title: "Gastroenterologist & Endoscopy in Dar es Salaam",
    seo_description:
      "Gastroscopy, colonoscopy, ERCP, EUS, liver disease and hepatitis care, tropical and infectious diseases, abdominal ultrasound and gastric balloon at International Medical Center.",
  },
];

export const DOCTORS: DoctorSeed[] = [
  {
    slug: "dr-mohamed-ramadan",
    name: "Dr. Mohamed Ramadan",
    title: "Gynecologist Specialist",
    clinic_slug: "gynecology",
    experience: "15+ years",
    languages: "English, Arabic",
    summary:
      "A gynecologist with more than 15 years of experience caring for women through pregnancy, delivery and every stage of gynecologic health.",
    credentials: ["Member of the Egyptian Medical Syndicate", "Member of the MDCN"],
    highlights: ["High-risk pregnancy follow-up", "Painless delivery options", "Laparoscopic gynecologic care"],
  },
  {
    slug: "dr-wael-badrawi",
    name: "Dr. Wael Badrawi",
    title: "Dermatologist & Aesthetic Dermatology Specialist",
    clinic_slug: "dermatology-aesthetics",
    experience: "20+ years",
    languages: "Russian, Arabic, English",
    summary:
      "A dermatologist and aesthetic dermatology specialist with more than 20 years of experience in medical skin treatment and modern aesthetic procedures.",
    credentials: ["Member of the Russian Medical Council"],
    highlights: ["Complex skin conditions", "Injectables & thread lifting", "Laser & body treatments"],
  },
  {
    slug: "dr-ahmed-elmanzalawy",
    name: "Dr. Ahmed Elmanzalawy",
    title: "General Dentist",
    clinic_slug: "dental",
    experience: "14 years",
    languages: "",
    summary:
      "A general dentist with 14 years of clinical experience in comprehensive dental care, with particular interests in restorative, cosmetic and orthodontic dentistry.",
    credentials: ["BDS (Bachelor of Dental Surgery)"],
    highlights: ["Restorative dentistry", "Cosmetic dentistry", "Orthodontics"],
    bio:
      "Dr. Ahmed Elmanzalawy is a general dentist with 14 years of clinical experience in comprehensive dental care. His professional approach focuses on patient-centred treatment, accurate diagnosis and personalised treatment planning, with particular interests in restorative, cosmetic and orthodontic dentistry.\n\nHe is committed to providing quality dental care while ensuring that every patient receives a professional, comfortable and individualised treatment experience.",
  },
  {
    slug: "dr-kemal-zencirli",
    name: "Dr. Kemal Zencirli",
    title: "Specialist in Orthopedics, Traumatology & Hand Surgery",
    clinic_slug: "orthopedics",
    experience: "About 15 years",
    languages: "Turkish (native), English (conversational)",
    summary:
      "An orthopedic and hand surgeon with approximately 15 years of clinical and surgical experience, offering evidence-based, patient-centred care focused on safe recovery and restoring daily function.",
    credentials: ["Specialist in Orthopedics & Traumatology", "Hand Surgery"],
    highlights: [
      "Detailed examination and a clear explanation of the diagnosis",
      "Balanced review of non-surgical and surgical options",
      "Personalised follow-up and rehabilitation guidance",
    ],
  },
  {
    slug: "dr-ahmed-fouad",
    name: "Dr. Ahmed Fouad",
    title: "Senior Consultant, Cardiology & Interventional Cardiology",
    clinic_slug: "cardiology",
    experience: "20 years",
    languages: "",
    summary:
      "A senior consultant in cardiology and interventional cardiology (cardiac catheterisation) with 16 years of cardiology experience in Egypt and 4 years in the Gulf.",
    credentials: [
      "Bachelor of Medicine — Mansoura University (2004)",
      "Master’s degree in Cardiology — Zagazig University (2012)",
      "PhD in Cardiology & Interventional Cardiology — Zagazig University (2023)",
      "Member of the Egyptian Society of Cardiology",
      "Member of the European Society of Cardiology",
    ],
    highlights: ["16 years of cardiology practice in Egypt", "4 years of cardiology practice in the Gulf", "Cardiac catheterisation"],
  },
  {
    slug: "dr-mahmoud-farouk",
    name: "Dr. Mahmoud Farouk Kamel Hassanein",
    title: "Consultant Physician, Gastroenterologist & Hepatologist",
    clinic_slug: "gastroenterology",
    experience: "15+ years",
    languages: "Arabic, English; basic German and French",
    summary:
      "A consultant physician with more than 15 years of clinical practice in hospitals across Egypt, China, Saudi Arabia and the Seychelles, combining internal medicine with specialist skills in digestive and liver disease and endoscopy.",
    credentials: ["MBBCh", "Master’s in Gastroenterology & Tropical Medicine", "International fellowships in advanced endoscopic procedures (China)"],
    highlights: [
      "Former Head of Internal Medicine and Director of Endoscopy, Seychelles Hospital",
      "Author of multiple studies in international medical journals",
      "Trained in tropical and infectious diseases",
    ],
    bio:
      "Dr. Mahmoud Farouk is a consultant physician with more than 15 years of clinical practice in hospitals across Egypt, China, Saudi Arabia and the Seychelles.\n\nHe combines broad expertise in general internal medicine with specialist skills in diseases of the stomach, intestines and liver, endoscopic (camera-guided) procedures of the digestive system, and examination of the airways and lungs. He is also trained in tropical and infectious diseases, so he is well prepared to diagnose and treat conditions common in many parts of the world.\n\nHis approach is patient-centred: clear communication, individual treatment plans and compassionate care — from routine check-ups to advanced procedures, all in one clinic.",
  },
];

export type HeroSlideSeed = { image_url: string; title: string; caption: string; link_url: string };

export const HERO_SLIDES: HeroSlideSeed[] = [
  { image_url: "/images/welcome-team.jpg", title: "A warm welcome", caption: "Our front-desk team", link_url: "/about" },
  { image_url: "/images/dental-cbct.jpg", title: "Dental care", caption: "3D CBCT imaging on site", link_url: "/clinics/dental" },
  { image_url: "/images/gynecology-ultrasound.jpg", title: "Women’s health", caption: "Antenatal & gynecology", link_url: "/clinics/gynecology" },
  { image_url: "/images/aesthetics-suite.jpg", title: "Dermatology & aesthetics", caption: "Laser & body treatments", link_url: "/clinics/dermatology-aesthetics" },
  { image_url: "/images/lab-microscope.jpg", title: "Laboratory", caption: "Check-ups & specialty tests", link_url: "/lab-tests" },
  { image_url: "/images/reception-desk.jpg", title: "International Medical Center", caption: "Tropical Center, Dar es Salaam", link_url: "/contact" },
];

export type GallerySeed = { image_url: string; alt: string; category: string; show_on_home: boolean };

export const GALLERY: GallerySeed[] = [
  { image_url: "/images/reception-wide.jpg", alt: "The International Medical Center reception and waiting area", category: "Reception", show_on_home: true },
  { image_url: "/images/welcome-team.jpg", alt: "Our front-desk team welcoming patients", category: "Our Team", show_on_home: true },
  { image_url: "/images/aesthetics-suite.jpg", alt: "Dermatology and aesthetics treatment room", category: "Clinics", show_on_home: true },
  { image_url: "/images/dental-panoramic.jpg", alt: "Digital dental imaging", category: "Equipment", show_on_home: true },
  { image_url: "/images/lab-analyser.jpg", alt: "Laboratory microscope and incubator", category: "Laboratory", show_on_home: true },
  { image_url: "/images/reception-front.jpg", alt: "Reception desk with the International Medical Center logo", category: "Reception", show_on_home: false },
  { image_url: "/images/gynecology-ultrasound-2.jpg", alt: "Ultrasound examination in the gynecology clinic", category: "Clinics", show_on_home: false },
  { image_url: "/images/aesthetics-device-3.jpg", alt: "Aesthetic laser equipment", category: "Equipment", show_on_home: false },
  { image_url: "/images/aesthetics-device-5.jpg", alt: "Laser hair-removal system", category: "Equipment", show_on_home: false },
  { image_url: "/images/lab-microscope-2.jpg", alt: "Laboratory microscope", category: "Laboratory", show_on_home: false },
  { image_url: "/images/operating-theatre.jpg", alt: "Procedure room", category: "Clinics", show_on_home: false },
  { image_url: "/images/reception-staff.jpg", alt: "Reception", category: "Reception", show_on_home: false },
];

export type FaqSeed = { question: string; answer: string; category: string };

export const FAQS: FaqSeed[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "Use the online booking form: choose a clinic, an optional doctor and your preferred date and time. Our team will call or WhatsApp you to confirm. You can also call us or send a WhatsApp message.",
    category: "Appointments",
  },
  {
    question: "Is my appointment confirmed as soon as I book online?",
    answer:
      "An online booking is a request. Our team reviews it and contacts you to confirm the exact time, or to suggest the nearest available slot.",
    category: "Appointments",
  },
  {
    question: "Where is International Medical Center?",
    answer:
      "We are at Tropical Center on New Bagamoyo Road in Dar es Salaam, Tanzania — the same address as our sister hospital, the International Eye Hospital.",
    category: "Visiting",
  },
  {
    question: "Which languages do your doctors speak?",
    answer:
      "All our doctors consult in English. Depending on the specialist, consultations are also available in Arabic, Russian or Turkish — see each doctor’s profile.",
    category: "Clinics",
  },
  {
    question: "What should I bring to my visit?",
    answer:
      "Please bring a form of identification, any previous test results, scans or reports, and a list of the medicines you currently take.",
    category: "Visiting",
  },
];

/** Defaults for editable settings (the database values win). */
export const SETTINGS_DEFAULTS: Record<string, string> = {
  site_name: "International Medical Center",
  site_phone: "+255 725 829 595",
  site_whatsapp: "+255 725 829 595",
  site_email: "",
  site_address: "Tropical Center, New Bagamoyo Road,\nP.O. Box 2083, Dar es Salaam, Tanzania",
  map_url: "https://www.google.com/maps/search/?api=1&query=Tropical+Center+New+Bagamoyo+Road+Dar+es+Salaam",
  working_hours_weekday: "8:30 AM – 5:30 PM",
  working_hours_saturday: "8:30 AM – 2:00 PM",
  working_hours_sunday: "Closed",
  hero_badge: "An American Healthcare Institution",
  hero_title: "Specialist care for every stage of life",
  hero_highlight: "every stage of life",
  hero_text:
    "Seven specialist clinics, an on-site laboratory and experienced international doctors under one roof at Tropical Center, Dar es Salaam. Book online in a minute — we’ll confirm by phone or WhatsApp.",
  announcement: "",
  about_title: "American standards of care, in the heart of Dar es Salaam",
  about_text:
    "International Medical Center brings together experienced specialists from around the world — in women’s health, dermatology and aesthetics, dentistry, orthopedics, cardiology and gastroenterology — supported by a comprehensive on-site laboratory.\n\nWe are part of the same family as the International Eye Hospital and Hope IVF, sharing one commitment: clear communication, careful diagnosis and treatment plans built around each patient.",
};
