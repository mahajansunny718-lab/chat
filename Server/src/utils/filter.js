const badWords = ["badword", "abuse"];

function filter(msg) {
  let text = msg;

  for (let i = 0; i < badWords.length; i++) {
    text = text.replace(badWords[i], "****");
  }

  return text;
}

module.exports = filter;