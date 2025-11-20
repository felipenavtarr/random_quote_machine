const url = 'https://gist.githubusercontent.com/camperbot/5a022b72e96c4c9585c32bf6a75f62d9/raw/e3c6895ce42069f0ee7e991229064f167fe8ccdc/quotes.json'

const colors = ['salmon', 'hotpink', 'coral', 'darkorange', 'gold', 'plum', 'mediumpurple',
  'limegreen', 'yellowgreen', 'mediumaquamarine', 'steelblue', 'deepskyblue', 'sandybrown',
  'tan', 'darkgrey', 'slategray'];

window.onload = () => {
  let body = document.getElementsByTagName("body")[0];
  let text = document.getElementById("text");
  let author = document.getElementById("author");
  let new_quote = document.getElementById("new-quote");
  let i = document.getElementsByTagName("i")[0];

  const change_colors = () => {
    let color = colors[Math.floor(Math.random() * colors.length)];
    body.style.backgroundColor = color;
    text.style.color = color;
    text.animate([{opacity: 0}, {opacity: 1}], 1000);
    author.style.color = color;
    author.animate([{opacity: 0}, {opacity: 1}], 1000);
    new_quote.style.backgroundColor = color;
    i.style.color = color;
  }

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      let quotes_collection = data.quotes;

      const pick_random_quote = () => {
        let random_quote = quotes_collection[Math.floor(Math.random() * quotes_collection.length)];
        text.innerHTML = random_quote.quote;
        author.innerHTML = random_quote.author;
        change_colors();
      }

      new_quote.addEventListener('click', pick_random_quote);

      pick_random_quote();
    });
}
