const currentYear = document.querySelector("#current-year");
currentYear.textContent = new Date().getFullYear();

const portfolio = {
  profile: {
    name: "Syed Wilayat Ali Shah",
    location: "Pakistan",
    intro: "I help businesses grow through e-commerce solutions, eBay account management, product research, listing optimization, and AI-powered digital solutions. I am also developing my expertise in modern web technologies and AI-driven applications.",
    about: "My name is Syed Wilayat Ali Shah. I am an eBay consultant and e-commerce professional from Pakistan. I work on eBay account management, product research, product listing optimization, and customer service.\n\nI am also developing my skills in AI-powered development and modern web technologies through Full-Stack Development training. My goal is to combine e-commerce expertise with AI and software development to build practical digital solutions.",
    career_goals: "My goal is to combine e-commerce experience with AI and software development to build practical digital solutions for businesses and clients around the world.",
    profile_image_url: "./assets/profile.jpg",
    social_links: {
      facebook: "https://www.facebook.com/share/1PZepeQU3E/",
      linkedin: "https://www.linkedin.com/in/syed-wilayat-ali-shah-934818257",
      whatsapp: "https://wa.me/923445175037",
      email: "wilayatalishahsyed@gmail.com",
    },
  },
  projects: [
    { title: "Noor Foods", description: "A modern food e-commerce website with product management, categories, orders, database integration, and admin functionality.", technologies: ["E-commerce", "Database integration", "Admin tools"] },
    { title: "Sunochitral", description: "A digital platform for sharing news, culture, and community updates from Chitral.", technologies: ["News", "Community", "Digital platform"] },
    { title: "Hope Chemicals", description: "Digital marketing, social media content creation, product promotion, and online brand presentation for Hope Chemicals Pvt. Ltd. and its Cleanfree brand.", technologies: ["Digital marketing", "Canva", "CapCut"] },
  ],
  skills: [
    { category: "E-commerce & eBay", name: "eBay Account Management" },
    { category: "E-commerce & eBay", name: "eBay Product Research" },
    { category: "E-commerce & eBay", name: "Product Listing Optimization" },
    { category: "E-commerce & eBay", name: "Dropshipping" },
    { category: "E-commerce & eBay", name: "Product Sourcing" },
    { category: "E-commerce & eBay", name: "Order Management" },
    { category: "E-commerce & eBay", name: "Customer Service" },
    { category: "E-commerce & eBay", name: "eBay Seller Hub" },
    { category: "AI & Development", name: "AI Tools" },
    { category: "AI & Development", name: "AI-Powered Development" },
    { category: "AI & Development", name: "HTML" },
    { category: "AI & Development", name: "CSS" },
    { category: "AI & Development", name: "JavaScript" },
    { category: "AI & Development", name: "Python" },
    { category: "AI & Development", name: "FastAPI" },
    { category: "AI & Development", name: "REST APIs" },
    { category: "AI & Development", name: "PostgreSQL" },
    { category: "AI & Development", name: "Git and GitHub" },
    { category: "Creative Skills", name: "Canva" },
    { category: "Creative Skills", name: "CapCut" },
    { category: "Creative Skills", name: "Social Media Content Creation" },
    { category: "Creative Skills", name: "Digital Marketing" },
  ],
  services: [
    { title: "eBay Account Management", description: "Organized day-to-day account support, order workflows, and seller operations.", icon: "store" },
    { title: "eBay Account Setup", description: "Practical setup support to help prepare your eBay seller account for business.", icon: "settings" },
    { title: "eBay Product Research", description: "Product research support focused on market fit, competition, and sourcing possibilities.", icon: "search" },
    { title: "eBay Product Listing", description: "Clear, customer-focused product titles, descriptions, and listing details.", icon: "edit" },
    { title: "Dropshipping Support", description: "Operational support for product selection, listing workflows, and order coordination.", icon: "box" },
    { title: "Product Sourcing", description: "Research and coordination support to help identify suitable product sourcing options.", icon: "globe" },
    { title: "Customer Service", description: "Responsive, professional customer communication and order-related assistance.", icon: "chat" },
    { title: "E-commerce Consultation", description: "Practical guidance for e-commerce operations, marketplace workflows, and growth priorities.", icon: "chart" },
    { title: "AI-Powered Digital Solutions", description: "Support exploring useful AI tools and digital workflows for everyday business needs.", icon: "spark" },
    { title: "Website Development", description: "Responsive website development and API-connected experiences for business use.", icon: "code" },
  ],
  experience: [
    { title: "eBay Consulting and E-commerce Services", summary: "Supporting marketplace operations through account management, product research, listing optimization, and customer service." },
    { title: "E-commerce Virtual Assistance", summary: "Providing practical virtual support for online store workflows, order coordination, and product sourcing." },
    { title: "Social Media and Content Creation", summary: "Creating social content and product promotion materials for business and brand presentation." },
    { title: "Full-Stack Development Training", summary: "Developing practical skills in modern web technologies, APIs, databases, and AI-powered applications." },
  ],
};

const text = (element, value) => {
  element.textContent = value ?? "";
};

const make = (tag, className, value) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
};

function renderProjects(projects) {
  const list = document.querySelector("#projects-list");
  list.replaceChildren();
  projects.forEach((project, index) => {
    const card = make("article", "project-card");
    card.append(make("span", "project-number", `PROJECT / ${String(index + 1).padStart(2, "0")}`));
    const title = make("h3", "", project.title);
    if (project.project_url) {
      const link = make("a", "project-link", "↗");
      link.href = project.project_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Open ${project.title}`);
      card.append(link);
    }
    card.append(title, make("p", "", project.description));
    const tags = make("div", "project-tags");
    (project.technologies ?? []).forEach((technology) => tags.append(make("span", "", technology)));
    card.append(tags);
    list.append(card);
  });
}

function renderSkills(skills) {
  const groups = document.querySelector("#skills-list");
  groups.replaceChildren();
  const categorized = new Map();
  skills.forEach((skill) => {
    if (!categorized.has(skill.category)) categorized.set(skill.category, []);
    categorized.get(skill.category).push(skill.name);
  });
  categorized.forEach((names, category) => {
    const group = make("section", "skill-group");
    group.append(make("h3", "", category));
    const chips = make("div", "skill-chips");
    names.forEach((name) => chips.append(make("span", "", name)));
    group.append(chips);
    groups.append(group);
  });
}

function renderServices(services) {
  const list = document.querySelector("#services-list");
  list.replaceChildren();
  const symbols = { store: "↗", settings: "⚙", search: "⌕", edit: "✎", box: "◇", globe: "◎", chat: "☏", chart: "▥", spark: "✦", code: "</>" };
  services.forEach((service) => {
    const card = make("article", "service-card");
    card.append(make("span", "service-icon", symbols[service.icon] ?? "✦"));
    card.append(make("h3", "", service.title), make("p", "", service.description));
    list.append(card);
  });
}

function renderExperience(experience) {
  const list = document.querySelector("#experience-list");
  list.replaceChildren();
  experience.forEach((item) => {
    const row = make("article", "timeline-item");
    row.append(make("span", "timeline-marker"));
    const content = make("div");
    content.append(make("h3", "", item.title), make("p", "", item.summary));
    row.append(content);
    list.append(row);
  });
}

function renderSocialLinks(links) {
  const list = document.querySelector("#social-links");
  list.replaceChildren();
  const labels = { linkedin: "LinkedIn", facebook: "Facebook", whatsapp: "WhatsApp", email: "Email" };
  Object.entries(links ?? {}).forEach(([name, url]) => {
    if (!url) return;
    const link = make("a", "", labels[name] ?? name);
    link.href = name === "email" ? `mailto:${url}` : url;
    if (name !== "email") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    list.append(link);
  });
}

function renderProfilePhoto(profile) {
  const photo = document.querySelector("#profile-photo");
  const fallback = document.querySelector("#photo-fallback");
  photo.addEventListener("error", () => {
    console.error(`Could not load profile photo: ${profile.profile_image_url}`);
    photo.hidden = true;
    fallback.hidden = false;
  }, { once: true });

  if (profile.profile_image_url) {
    photo.src = profile.profile_image_url;
    photo.alt = `Portrait of ${profile.name}`;
    photo.hidden = false;
    fallback.hidden = true;
  }
}

function loadPortfolio() {
  const { profile, projects, skills, services, experience } = portfolio;
  document.title = `${profile.name} | Portfolio`;
  text(document.querySelector("#profile-intro"), profile.intro);
  text(document.querySelector("#profile-about"), profile.about);
  text(document.querySelector("#profile-location"), profile.location);
  text(document.querySelector("#about-location"), profile.location);
  text(document.querySelector("#career-goals"), profile.career_goals);
  renderProfilePhoto(profile);
  renderProjects(projects);
  renderSkills(skills);
  renderServices(services);
  renderExperience(experience);
  renderSocialLinks(profile.social_links);
}

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector("button[type='submit']");
  const message = document.querySelector("#form-message");
  const values = Object.fromEntries(new FormData(form).entries());
  if (values.website) {
    message.textContent = "Please try submitting the form again.";
    return;
  }
  const subject = encodeURIComponent(values.subject);
  const body = encodeURIComponent(
    `Name: ${values.full_name}\nEmail: ${values.email}\n\n${values.message}`,
  );
  button.disabled = true;
  window.location.href = `mailto:wilayatalishahsyed@gmail.com?subject=${subject}&body=${body}`;
  message.textContent = "Your email app should open with the message ready to send.";
  button.disabled = false;
});

loadPortfolio();
