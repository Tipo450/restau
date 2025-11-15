// petit comportement interactif pour la page (likes, commentaires, partage)
document.addEventListener('DOMContentLoaded', () => {
const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');
let likes = 0;
likeBtn.addEventListener('click', () => {
likes += 1;
likeCount.textContent = likes;
});


const shareBtn = document.getElementById('shareBtn');
shareBtn.addEventListener('click', async () => {
const url = window.location.href;
if (navigator.share) {
try {
await navigator.share({ title: document.title, url });
} catch (e) {
alert('Partage annulé.');
}
} else {
navigator.clipboard.writeText(url).then(() => {
alert('URL copiée dans le presse-papier : ' + url);
});
}
});


const commentForm = document.getElementById('commentForm');
const commentsList = document.getElementById('commentsList');
commentForm.addEventListener('submit', (e) => {
e.preventDefault();
const name = document.getElementById('name').value.trim();
const comment = document.getElementById('comment').value.trim();
if (!name || !comment) return;
const li = document.createElement('li');
li.innerHTML = `<strong>${escapeHtml(name)}</strong> — <p>${escapeHtml(comment)}</p>`;
commentsList.prepend(li);
commentForm.reset();
});


function escapeHtml(str) {
return str.replaceAll('&', '&amp;')
.replaceAll('<', '&lt;')
.replaceAll('>', '&gt;')
.replaceAll('"', '&quot;')
.replaceAll("'", '&#39;');
}
});