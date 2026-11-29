// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 2. Dynamic Notice Board Data & Filtering
const notices = [
  {
    title: "Mid-Semester Practical Examination Schedule (B.Tech 1st Year)",
    category: "exam",
    date: "Dec 05, 2026"
  },
  {
    title: "Hands-on Workshop on AWS S3 & Cloud Foundations",
    category: "event",
    date: "Dec 10, 2026"
  },
  {
    title: "Submission Deadline for Web Designing Project Files",
    category: "academic",
    date: "Dec 15, 2026"
  },
  {
    title: "Annual Departmental Coding Hackathon Registration Open",
    category: "event",
    date: "Dec 20, 2026"
  }
];

const noticeList = document.getElementById("noticeList");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderNotices(filter = "all") {
  const filtered =
    filter === "all"
      ? notices
      : notices.filter((item) => item.category === filter);

  noticeList.innerHTML = filtered
    .map(
      (notice) => `
      <div class="notice-item">
        <div>
          <span class="tag">${notice.category.toUpperCase()}</span>
          <h3>${notice.title}</h3>
        </div>
        <span class="notice-date">${notice.date}</span>
      </div>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderNotices(btn.dataset.filter);
  });
});

// Initial render
renderNotices();

// 3. Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name.length < 2) {
    showFeedback("Please enter a valid full name.", "error");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showFeedback("Please enter a valid email address.", "error");
    return;
  }

  if (message.length < 10) {
    showFeedback("Please enter a message of at least 10 characters.", "error");
    return;
  }

  showFeedback(
    `Thank you, ${name}! Your inquiry has been recorded by the CSE office.`,
    "success"
  );
  contactForm.reset();
});

function showFeedback(text, type) {
  formFeedback.textContent = text;
  formFeedback.className = `feedback ${type}`;
}