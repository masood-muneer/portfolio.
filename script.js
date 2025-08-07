// Typing effect
const typingText = ["System Administrator", "Cybersecurity Specialist"];
let count = 0, index = 0;
function type() {
  const current = typingText[count];
  document.querySelector(".typing").textContent = current.slice(0, ++index);
  if (index === current.length) {
    count = (count + 1) % typingText.length;
    index = 0;
    setTimeout(type, 1500);
  } else setTimeout(type, 120);
}
type();

// Like Button
let likeCount = localStorage.getItem("likes") || 0;
document.getElementById("likeCount").textContent = likeCount;
document.getElementById("likeBtn").addEventListener("click", () => {
  likeCount++;
  localStorage.setItem("likes", likeCount);
  document.getElementById("likeCount").textContent = likeCount;
});

// Viewer Counter using API
fetch("https://api.countapi.xyz/hit/talhamuneer/portfolio")
  .then(res => res.json())
  .then(data => document.getElementById("viewCount").textContent = data.value);

// Resume Modal
const modal = document.getElementById('resumeModal');
const btn = document.getElementById('viewResumeBtn');
const closeBtn = document.querySelector('.modal .close');
btn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; }

// Download Portfolio as PDF
document.getElementById('downloadPDFBtn').addEventListener('click', () => {
  const element = document.getElementById('portfolio-content');
  const opt = { margin: 0.5, filename: 'TalhaMuneer_Portfolio.pdf', html2canvas: { scale: 2 } };
  html2pdf().set(opt).from(element).save();
});
