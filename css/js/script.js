// 1. FAQ Data (Structured as an array for effortless React .map() migration later)
const faqs = [
  {
    question: "What if my child currently understands or speaks zero Yoruba?",
    answer:
      "That is completely fine—most of our UK and diaspora learners start from scratch. We begin with warm, everyday phrases, clear tonal rhythms, and encouraging repetition so your child feels proud rather than pressured.",
  },
  {
    question: "What ages do you teach?",
    answer:
      "We tailor lessons for children aged 4 to 14, grouping or pacing activities according to your child's age, attention span, and current familiarity with Yoruba.",
  },
  {
    question:
      "How are morals (Ọmọlúàbí values) included without feeling preachy?",
    answer:
      "We weave character naturally into language—through respectful greetings, polite requests, sincere apologies, gratitude, and short, engaging Ìjàpá (Tortoise) folktales and proverbs that spark discussion.",
  },
  {
    question: "What if my own Yoruba is rusty?",
    answer:
      "You don’t need to be fluent to raise a Yoruba-speaking child. After each lesson, we share simple home phrases you and your child can practice together in under two minutes a day.",
  },
  {
    question: "Do your lesson times work with UK school schedules?",
    answer:
      "Yes. We offer after-school weekday slots and Saturday morning/afternoon slots aligned with UK time (GMT/BST) as well as US/Canadian time zones.",
  },
];

// 2. Render FAQ Accordion
function renderFAQs() {
  const faqList = document.getElementById("faq-list");
  if (!faqList) return;

  faqList.innerHTML = faqs
    .map(
      (item, index) => `
      <div class="faq-item ${index === 0 ? "open" : ""}">
        <button class="faq-question" type="button" aria-expanded="${index === 0}">
          <span>${item.question}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer">
          <p>${item.answer}</p>
        </div>
      </div>
    `,
    )
    .join("");

  faqList.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

// 3. Capture & Persist UTM Parameters From TikTok / Facebook Ads
function captureUTMs() {
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const utmData = {};

  utmKeys.forEach((key) => {
    const val = params.get(key);
    if (val) {
      utmData[key] = val;
      sessionStorage.setItem(key, val);
    } else if (sessionStorage.getItem(key)) {
      utmData[key] = sessionStorage.getItem(key);
    }
  });

  // Append captured UTMs to the Calendly embed URL so you see ad source inside your booking details
  const calendlyEl = document.getElementById("calendly-widget");
  if (calendlyEl && Object.keys(utmData).length > 0) {
    const baseUrl = calendlyEl.getAttribute("data-url");
    const urlObj = new URL(baseUrl);
    Object.entries(utmData).forEach(([k, v]) => urlObj.searchParams.set(k, v));
    calendlyEl.setAttribute("data-url", urlObj.toString());
  }
}

// 4. Listen for Calendly Booking Completion & Redirect to thank-you.html for Pixel Tracking
function initCalendlyRedirect() {
  window.addEventListener("message", function (e) {
    if (e.data && e.data.event === "calendly.event_scheduled") {
      window.location.href = "thank-you.html";
    }
  });
}

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  captureUTMs();
  renderFAQs();
  initCalendlyRedirect();
});
