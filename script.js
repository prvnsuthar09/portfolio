const CONTACT_EMAIL = "parveensuthar911@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/parveen-suthar-96264a27a/";
const GITHUB_URL = "https://github.com/prvnsuthar09";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

const progress = $("#progress");
function updateProgress() {
	const max = document.documentElement.scrollHeight - innerHeight;
	progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
}

addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

$("#menuBtn").addEventListener("click", () => $("#navlinks").classList.toggle("open"));
$$(".navlinks a").forEach((a) =>
	a.addEventListener("click", () => $("#navlinks").classList.remove("open")),
);

$("#themeBtn").addEventListener("click", () => {
	document.body.classList.toggle("light");
	$("#themeBtn").textContent = document.body.classList.contains("light") ? "☾" : "☼";
});
$("#printBtn").addEventListener("click", () => window.print());

const observer = new IntersectionObserver(
	(entries) =>
		entries.forEach((e) => {
			if (e.isIntersecting) {
				e.target.classList.add("show");
				observer.unobserve(e.target);
			}
		}),
	{ threshold: 0.12 },
);
$$(".reveal").forEach((el) => observer.observe(el));

$$(".filter").forEach((btn) =>
	btn.addEventListener("click", () => {
		$$(".filter").forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");

		const f = btn.dataset.filter;
		$$(".project").forEach((card) => {
			card.hidden = !(f === "all" || card.dataset.category === f);
		});
	}),
);

const toast = $("#toast");
function notify(message) {
	toast.textContent = message;
	toast.classList.add("show");
	clearTimeout(notify.timer);
	notify.timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function setProfileLink(id, url, label) {
	const el = $(id);
	if (url) {
		el.href = url;
		el.target = id === "#emailLink" ? "_self" : "_blank";
	} else {
		el.href = "#contact";
		el.addEventListener("click", (e) => {
			e.preventDefault();
			notify("Add your " + label + " in the website settings before publishing.");
		});
	}
}

setProfileLink("#emailLink", CONTACT_EMAIL ? "mailto:" + CONTACT_EMAIL : "", "email address");
setProfileLink("#linkedinLink", LINKEDIN_URL, "LinkedIn URL");
setProfileLink("#githubLink", GITHUB_URL, "GitHub URL");

$("#contactForm").addEventListener("submit", (e) => {
	e.preventDefault();
	if (!CONTACT_EMAIL) {
		notify("Add your professional email in the website settings first.");
		return;
	}

	const name = $("#senderName").value.trim();
	const email = $("#senderEmail").value.trim();
	const message = $("#senderMessage").value.trim();
	const subject = encodeURIComponent("Portfolio enquiry from " + name);
	const body = encodeURIComponent(message + "\n\nFrom: " + name + "\nEmail: " + email);
	location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
});