function App() {
  const name = "Ivan";

  const imageUrl = "https://picsum.photos/300/200";
  const imageAlt = "Random picture";

  const site = {
    title: "Google",
    url: "https://www.google.com/",
  };

  const a = 5;
  const b = 7;
  const sum = a + b;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div>
      <h1>Hello, {name}!</h1>

      <p>Ласкаво просимо до нашого сайту!</p>

      <img src={imageUrl} alt={imageAlt} />

      <p>
        <a href={site.url}>{site.title}</a>
      </p>

      <p>
        {a} + {b} = {sum}
      </p>

      <ul>
        {colors.map((color) => (
          <li key={color}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;