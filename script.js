const button = document.getElementById('changeTextBtn');
const title = document.querySelector('h1');

button.addEventListener('click', () => {
    title.textContent = 'Git works!';
});