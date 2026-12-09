/**
 * Centralized Portfolio Configuration (Golden Amber Design Engineer Template)
 * ---------------------------------------------------------------------------
 * Ubah data di file ini untuk menyesuaikan nama, foto, kontak, keahlian,
 * proyek, pendidikan, dan sertifikasi Anda.
 */
window.PORTFOLIO_DATA = {
  profile: {
    brandName: "Hakim",
    firstName: "Hakim",
    fullName: "Husnul Hakim",
    availability: "Available for Opportunities",
    role: "Design Engineer",
    bioHero:
      "Passionate about bridging human-centered design, mechanical engineering, and the development of production-ready websites. Currently focused on mechanical design and the creation of intuitive interfaces. Open to opportunities in the field of design engineering.",
    // Isi path foto Anda di bawah ini, misal: "assets/images/portrait.jpg"
    // Jika kosong (""), portofolio menampilkan ilustrasi editorial bawaan.
    portrait: "assets/images/Gemini_Generated_Image_n0ce5n0ce5n0ce5n.jpeg",
    floatingLeft: {
      text: "Turning Ideas into Real Applications",
    },
    floatingRight: ["Build", "Learn", "Improve"],
    email: "husnulhakim778@gmail.com",
    phone: "+62 852-7110-1475",
    location: "Cikarang, Indonesia",
    educationSummary: "Sarjana Terapan Teknik Mesin (2021 - 2025)",
    specialtySummary: "Fresh Graduate",
    // Isi path file CV asli Anda di folder proyek (misal: "assets/cv/CV-Husnul-Hakim.pdf"),
    // atau gunakan fitur Upload CV langsung dari tampilan web.
    cvFile: "assets/cv/CV- HUSNUL HAKIM_Mechanical & Design Engineer.pdf",
    cvFileName: "CV- HUSNUL HAKIM_Mechanical & Design Engineer.pdf",
    aboutParagraph:
      "I am a professional graduate with a Bachelor of Applied Degree (D-4) in Manufacturing Engineering, with core competencies in manufacturing engineering, mechanical design, production planning, quality control, and process improvement driven by efficiency and productivity.",
    socials: {
      linkedin: "https://www.linkedin.com/in/husnul-hakim/",
      github: "https://github.com/husnulhakim778",
    },
  },

  skills: [
    { name: "SolidWorks", sub: "", icon: "Solidworks" },
    { name: "Autodesk", sub: "", icon: "AutoCad" },
    { name: "Inventor", sub: "", icon: "Inventor" },
    { name: "Ansys", sub: "", icon: "Ansys" },
    { name: "Catia", sub: "", icon: "Catia" },
    { name: "JavaScript", sub: "", icon: "js" },
    { name: "TypeScript", sub: "", icon: "ts" },
    { name: "Vercel", sub: "", icon: "Vercel" },
    { name: "Next.js", sub: "", icon: "next" },
    { name: "Apps Script", sub: "", icon: "Apps Script" },
    { name: "Git & GitHub", sub: "", icon: "git" },
    { name: "Supabase", sub: "", icon: "supabase" },
    { name: "Python", sub: "", icon: "Python" },
  ],

  projects: [
    {
      id: "Designed Jig & Wiring Stripping Machine",
      title: "Designed Jig & Wiring Stripping Machine",
      badge: "Design Jig & Fixture",
      mockupType: "https://drive.google.com/file/d/1f5SABj7iJOqVv2eqvXhcU9u9ZhlC9vvN/view",
      summary:
        " Improve operational efficiency and production performance.",
      bullets: [
        "Increasing production capacity from 1 cable to 5 cables per cycle",
      ],
      Url: "https://drive.google.com/file/d/1f5SABj7iJOqVv2eqvXhcU9u9ZhlC9vvN/view",
    },
    {
      id: "Designed an Automatic Pneumatic Cup Sealer Machine",
      title: "Designed an Automatic Pneumatic Cup Sealer Machine",
      badge: "Design & Automation",
      mockupType: "https://drive.google.com/file/d/1SkFjVKX_6cSBjp1CAf7PjvCwYMxT6NzW/view",
      summary:
        "Reducing production time.",
      bullets: [
        "Reducing production time by approximately 3 seconds per cup",
      ],
      Url: "https://drive.google.com/file/d/1SkFjVKX_6cSBjp1CAf7PjvCwYMxT6NzW/view",
    },
    {
      id: "Developed a Jig Design for Spider Installation",
      title: "Developed a Jig Design for Spider Installation",
      badge: "Design Jig & Fixture",
      mockupType: "https://drive.google.com/file/d/1YZVpstiiENlJv1Smy7ZsTG328cBVuUSr/view",
      summary:
        " Simplify assembly processes and reduce operation time",
      bullets: [
        "Reducing assembly time from 10 seconds to 5 seconds through efficient design engineering approaches.",
      ],
      Url: "https://drive.google.com/file/d/1YZVpstiiENlJv1Smy7ZsTG328cBVuUSr/view",
    },
    {
      id: "Dashboard Maintenance Mold",
      title: "Dashboard Maintenance Mold",
      badge: "Dashboard Web",
      mockupType: "assets/images/Screenshot 2026-12-09 133105.png",
      summary:
        "Simplify work processes",
      bullets: [
        "Can display work priorities",
        "Spare parts monitoring",
        "Monitoring mold condition",
      ],
      liveUrl: "https://mold-maintenance.vercel.app/",
    },
  ],

  education: [
    {
      degree: "Bachelor of Applied Engineering (Mechanical Engineering)",
      institution: "Study Program of Manufacturing Engineering",
      period: "2021 - 2025",
      highlight: "CGPA: 3.74 / 4.00 (Frontend Engineering & UI Architecture)",
      focus: "Product Design & Development, Jig & Fixture Design, Mold Design"
    },
  ],

  certifications: [
    {
      issuer: "Course Design Badge",
      summary: "Assembly Design, Part Design, Flow Mechanism, Piping Design",
      items: [
        {
          title: "SolidWorks Certificate",
          org: "Neosia",
          year: "2025",
          URL: "assets/sertifikat/SolidWork Husnul Hakim.pdf",
        },
        {
          title: "Ansys Mechanical Certificate",
          org: "Ansys",
          year: "2025",
          URL: "assets/sertifikat/Ansys Course Completion - Memulai dengan Ansys Mekanikal.pdf",
        },
        {
          title: "AutoPipe Certificate",
          org: "Neosia",
          year: "2025",
          URL: "assets/sertifikat/AutoPipe Husnul Hakim.pdf",
        },
      ],
    },
  ],
};
