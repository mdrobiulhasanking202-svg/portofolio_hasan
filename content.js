/* ================================================================
   content.js — PERSONAL PORTFOLIO CONTENT
   ----------------------------------------------------------------
   এই ফাইলটিই শুধু বদলাবেন। index.html এ হাত দিতে হবে না।
   ONLY edit this file to change your text, links and images.
   index.html reads everything from window.PORTFOLIO_DATA below.

   • কোনো ঘর ফাঁকা ("") বা তালিকা ফাঁকা ([]) রাখলে সেটি সাইটে দেখাবে না।
     Leave a field empty ("") or an array empty ([]) to HIDE it.
   • ছবির ফাইলগুলো এই ফাইলের পাশে (রিপো রুটে) রাখুন।
     Put image files in the repo root, next to this file.
   • GitHub এ Commit করলে ১–২ মিনিটে সাইট আপডেট হবে।
     Commit on GitHub and the site updates in 1–2 minutes.
   ================================================================ */

window.PORTFOLIO_DATA = {

  // আপনার পুরো নাম — হিরো টাইটেল, ব্রাউজার ট্যাব ও ফুটারে দেখাবে।
  // Your full name — shown in the hero title, browser tab and footer.
  name: "Md Robiul Hasan",

  // পেশা / পরিচয়ের এক লাইন — হিরো সেকশনে নামের নিচে দেখাবে।
  // One-line role — shown under your name in the hero section.
  role: "First-year BSc student in Software Engineering & Artificial Intelligence",

  // মূল ট্যাগলাইন — হিরোর বড় লেখার পরের লাইন।
  // Main tagline — the line under the big hero heading.
  tagline: "Building intelligent systems with Computer Vision & Deep Learning.",

  // ব্যাজের লেখা — হিরোতে নামের উপরের ছোট পিল। ফাঁকা রাখলে ব্যাজ দেখাবে না।
  // Badge text — small pill above the hero title. Leave empty ("") to hide it.
  badge: "Open to research collaborations",

  // প্রোফাইল ছবির ফাইলনেম — ছবিটি এই ফাইলের পাশে (রিপো রুটে) রাখুন।
  // Profile photo file name — put the file in the repo root.
  // Default: "photo.jpg". Swap in your own photo (keep the same name, or change this value).
  // ছবি না থাকলে অটোমেটিক গ্রেডিয়েন্ট + আপনার নামের আদ্যক্ষর দেখাবে।
  // If the file is missing, the site shows a gradient with your initials instead.
  photo: "photo.jpg",

  // "About" সেকশনের পূর্ণ প্যারা। এখানে আপনার পরিচয় লিখুন।
  // Full paragraph for the About section. Write your introduction here.
  about: "I am a motivated first-year Bachelor's student in Software Engineering and Artificial Intelligence at Yugra State University, Russia. My current focus is on Computer Vision and Deep Learning — from image data preprocessing pipelines to training and evaluating neural network models. I have hands-on research experience at the Laboratory of Complex Digital Solutions, where I contributed to an applied Computer Vision project under the supervision of Dr. Mostafa Salah Eldin Abdelsalam Abotaleb. Beyond academics, I co-founded a youth-led community welfare organization and serve as its Public Secretary. I also volunteered in frontline flood relief operations in Bangladesh during the 2024 floods.",

  // About সেকশনের ডান পাশের তথ্য কার্ড। প্রতিটি লাইন: { label: "...", value: "..." }
  // Info card on the right side of About. Each row: { label: "...", value: "..." }
  // কোনো লাইনের value ফাঁকা রাখলে সেই লাইন দেখাবে না।
  // A row with an empty value is skipped.
  info: [
    { label: "Location", value: "Khanty-Mansiysk, Russia" },
    { label: "From", value: "Lakshmipur, Bangladesh" },
    { label: "University", value: "Yugra State University" },
    { label: "Program", value: "BSc Software Engineering & AI" },
    { label: "Year", value: "1st Year (2026 – )" },
    { label: "Email", value: "mdrobiulhasan3966@gmail.com" }
  ],

  // Skills সেকশনের কার্ড। icon এ ইমোজি দিন, items এ স্কিলের নাম।
  // Skill cards. Put an emoji in "icon" and skill names in "items".
  skills: [
    { title: "Programming", icon: "⌨", items: ["Python", "C++", "Problem Solving"] },
    { title: "AI & Computer Vision", icon: "🧠", items: ["Deep Learning", "Computer Vision", "Image Processing", "Model Evaluation"] },
    { title: "Tools & Libraries", icon: "🛠", items: ["GitHub", "Git", "VS Code"] },
    { title: "Soft Skills", icon: "🤝", items: ["Teamwork", "Communication", "Analytical Thinking", "Leadership"] }
  ],

  // Projects সেকশনের কার্ড।
  // Project cards.
  //   tag   = ছোট লেবেল (যেমন "Python · ML")
  //   link  = আপনার আসল লিংক দিন — নিচের "https://github.com/" গুলো বদলান!
  //           Replace the "https://github.com/" links with your real project links.
  //   image = ঐচ্ছিক ছবির ফাইলনেম (রিপো রুটে রাখুন)। ফাঁকা ("") রাখলে ছবি দেখাবে না।
  //           Optional image file name (repo root). Leave empty ("") for no image.
  projects: [
    {
      tag: "Research · Computer Vision",
      title: "CV & Deep Learning Research Project",
      desc: "Implemented image data preprocessing pipelines, structured training/validation datasets, developed and tested deep learning models for computer vision, and documented experimental metrics and software improvements. Project No. 2026-252-01 at the Laboratory of Complex Digital Solutions, Yugra State University.",
      link: "https://github.com/",
      image: ""
    },
    {
      tag: "Python · ML",
      title: "Iris Flower Classification",
      desc: "Built a machine learning classifier on the classic Iris dataset using scikit-learn. Covered train/test splitting, feature scaling, model selection, and accuracy evaluation.",
      link: "https://github.com/",
      image: ""
    },
    {
      tag: "Python · NLP",
      title: "Spam SMS Classifier",
      desc: "Text classification project that detects spam messages using TF-IDF feature extraction and a Naive Bayes classifier.",
      link: "https://github.com/",
      image: ""
    },
    {
      tag: "Web · API",
      title: "Weather App",
      desc: "A web application that fetches real-time weather data from the OpenWeatherMap API. Practiced API handling, JSON parsing, error handling, and responsive UI design.",
      link: "https://github.com/",
      image: ""
    }
  ],

  // Experience & Education টাইমলাইন। উপরে থেকে নিচে দেখাবে।
  // Experience & Education timeline, shown top to bottom.
  timeline: [
    {
      date: "Nov 2026",
      title: "Student Project Contributor — Computer Vision & Deep Learning",
      org: "Laboratory of Complex Digital Solutions, Yugra State University",
      desc: "Completed practical project work (Project No. 2026-252-01) under Dr. Mostafa Salah Eldin Abdelsalam Abotaleb."
    },
    {
      date: "Sep 2026 – Present",
      title: "BSc in Software Engineering and Artificial Intelligence",
      org: "Yugra State University, Khanty-Mansiysk, Russia",
      desc: "Core coursework: Programming Fundamentals, Linear Algebra, Calculus, Algorithms & Data Structures, Discrete Mathematics, AI Foundations. Medium of instruction: English."
    },
    {
      date: "2023 – 2024",
      title: "Higher Secondary Certificate (HSC)",
      org: "Laxmipur Govt. College, Bangladesh",
      desc: "GPA 4.42 / 5.00 — ICT, Economics, Civics, Islamic History, Social Work, English, Bengali."
    },
    {
      date: "2020 – 2022",
      title: "Secondary School Certificate (SSC)",
      org: "Digholi High School, Lakshmipur, Bangladesh",
      desc: "GPA 5.00 / 5.00 — Science group."
    },
    {
      date: "Sep 2022",
      title: "Certificate in Computer Office Application (Grade A)",
      org: "Expert Youth ICT Development, Bangladesh",
      desc: "3-month practical ICT training course approved by the Government of Bangladesh."
    }
  ],

  // Community & Volunteering কার্ড। প্রতিটি কার্ডের উপরে ছবি দেখায় (16:10 অনুপাত)।
  // Volunteering cards. Each card shows an image on top (16:10 ratio).
  //   image = ছবির ফাইলনেম, রিপো রুটে রাখুন। নাম হুবহু মিলতে হবে:
  //           Image file name in the repo root. The name must match exactly:
  //           "volunteering-flood.jpg" and "volunteering-leadership.jpg"
  //   ফাইল না থাকলে অটোমেটিক গ্রেডিয়েন্ট + ক্যাপশন দেখাবে।
  //   If the file is missing, a gradient + caption shows instead.
  volunteering: [
    {
      tag: "Emergency Relief · 2024",
      title: "Emergency Flood Relief & Rescue Volunteer",
      desc: "Actively participated in frontline emergency rescue operations during the devastating 2024 floods in Bangladesh. Assisted in evacuating stranded families, organizing relief distribution camps, and delivering essential food packages, clean water, and emergency medicines to affected communities under challenging conditions.",
      meta: "Lakshmipur, Bangladesh · Aug 2024",
      image: "volunteering-flood.jpg"
    },
    {
      tag: "Leadership · Current",
      title: "Co-Founder & Public Secretary",
      desc: "Co-founded a youth-led community welfare organization and currently serve as its Public Secretary. Lead public communications, digital awareness campaigns, fundraising outreach, and volunteer mobilization. Responsible for coordinating social initiatives, drafting public announcements, and building community engagement to support ongoing humanitarian activities.",
      meta: "Since Sep 2024",
      image: "volunteering-leadership.jpg"
    }
  ],

  // ---- খালি সেকশন (পরে ভরবেন; খালি [] থাকলে সাইটে দেখাবে না) ----
  // ---- EMPTY SECTIONS (fill later; leave [] empty to hide them on the site) ----

  // ভাষা — যেমন: { name: "English", level: "B2" }
  // Languages — example: { name: "English", level: "B2" }
  languages: [],

  // সার্টিফিকেট — যেমন: { title: "...", org: "...", date: "..." }
  // Certifications — example: { title: "...", org: "...", date: "..." }
  certifications: [],

  // ব্লগ / লেখা — যেমন: { title: "...", url: "https://..." }
  // Blog posts — example: { title: "...", url: "https://..." }
  blog: [],

  // Contact সেকশনের মূল লেখা। ফাঁকা রাখলে লেখা দেখাবে না।
  // Main text in the Contact section. Leave empty ("") to hide it.
  contactText: "I'm open to research collaborations, internships, and opportunities in Computer Vision and AI. Feel free to reach out — I usually reply within a day.",

  // সোশ্যাল লিংক। কোনো লিংক ফাঁকা ("") রাখলে সেই বাটন দেখাবে না।
  // Social links. A button for an empty link is hidden.
  //   whatsapp = শুধু নম্বর (কান্ট্রি কোডসহ), + বা স্পেস ছাড়া।
  //   whatsapp = digits only, with country code, no "+" or spaces.
  //   github = আপনার আসল GitHub প্রোফাইল লিংক দিন।
  //   github = put your real GitHub profile link here.
  socials: {
    email: "mdrobiulhasan3966@gmail.com",
    whatsapp: "8801836774598",
    github: "https://github.com/",
    linkedin: "",
    facebook: "https://www.facebook.com/hasan202212",
  }
};
