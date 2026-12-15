
import { useState } from "react";
import "./App.css";

const editorialPhoto =
  "https://images.unsplash.com/photo-1771072426459-1ab467cd80f0?auto=format&fit=crop&w=2000&q=90";

const whatsappLink =
  "https://wa.me/5581987000495?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Closet%20DL%20e%20gostaria%20de%20conhecer%20melhor%20as%20pe%C3%A7as%20dispon%C3%ADveis.";

const produtos = [
  {
    id: 1,
    nome: "Blusa Elegance",
    categoria: "Blusas",
    preco: 59.90,
    imagem: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    nome: "Blusa Casual",
    categoria: "Blusas",
    preco: 49.90,
   imagem: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    nome: "Calça Jeans Wide Leg",
    categoria: "Jeans",
    preco: 119.90,
    imagem: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    nome: "Jeans Skinny",
    categoria: "Jeans",
    preco: 99.90,
    imagem: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    nome: "Vestido Elegante",
    categoria: "Vestidos",
    preco: 139.90,
    imagem: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    nome: "Vestido Casual",
    categoria: "Vestidos",
    preco: 89.90,
    imagem: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    nome: "Conjunto Moderno",
    categoria: "Novidades",
    preco: 159.90,
    imagem: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    nome: "Look Primavera",
    categoria: "Novidades",
    preco: 129.90,
    imagem: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85",
  },
];

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim();
}

function simplificarPlural(palavra) {
  return palavra.length > 3 && palavra.endsWith("s")
    ? palavra.slice(0, -1)
    : palavra;
}

function distanciaEdicao(a, b) {
  const matriz = Array.from(
    { length: a.length + 1 },
    () => Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) {
    matriz[i][0] = i;
  }

  for (let j = 0; j <= b.length; j++) {
    matriz[0][j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const custo = a[i - 1] === b[j - 1] ? 0 : 1;

      matriz[i][j] = Math.min(
        matriz[i - 1][j] + 1,
        matriz[i][j - 1] + 1,
        matriz[i - 1][j - 1] + custo
      );

      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        matriz[i][j] = Math.min(
          matriz[i][j],
          matriz[i - 2][j - 2] + 1
        );
      }
    }
  }

  return matriz[a.length][b.length];
}

function App() {
const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
const [busca, setBusca] = useState("");
const produtosFiltrados = produtos.filter((produto) => {
  const combinaCategoria =
    categoriaAtiva === "Todas" ||
    produto.categoria === categoriaAtiva;

  const textoProduto = normalizarTexto(
    produto.nome + " " + produto.categoria
  );

  const palavrasProduto = textoProduto
    .split(/\s+/)
    .map(simplificarPlural);

  const palavrasBusca = normalizarTexto(busca)
    .split(/\s+/)
    .filter(Boolean)
    .map(simplificarPlural);

  const combinaBusca = palavrasBusca.every((palavraBusca) =>
    palavrasProduto.some((palavraProduto) => {
      if (palavraProduto === palavraBusca) return true;

      if (
        palavraBusca.length >= 3 &&
        palavraProduto.startsWith(palavraBusca)
      ) {
        return true;
      }

      return (
        palavraBusca.length >= 5 &&
        palavraProduto.length >= 5 &&
        distanciaEdicao(palavraBusca, palavraProduto) <= 1
      );
    })
  );

  return combinaCategoria && combinaBusca;
});

const categorias = ["Todas", "Blusas", "Jeans", "Vestidos", "Novidades"];
return (
    <main>
      <header className="header">
        <a href="#inicio" className="logo">
          <span className="logo-name">DL</span>
          <span className="logo-subtitle">Danda Lima</span>
          <span className="logo-closet">CLOSET</span>
        </a>

        <nav className="navigation">
          <a href="#inicio">Início</a>
          <a href="#colecao">Coleção</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href="#colecao" className="header-button">
          Explorar
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="hero-label">CLOSET DANDA LIMA</p>

          <h1>
            Seu estilo.
            <br />
            Sua essência.
          </h1>

          <p className="hero-description">
            Descubra peças que traduzem sua personalidade
            e fazem você se sentir única.
          </p>

          <a href="#colecao" className="hero-button">
            CONHEÇA A COLEÇÃO
          </a>

          <span className="hero-note">
            MODA FEMININA · RECIFE
          </span>
        </div>

        <div className="hero-image">
          <img src={editorialPhoto} alt="Editorial de moda Closet DL" />
          <span className="image-caption">
            CLOSET DL — STYLE & PERSONALITY
          </span>
        </div>
      </section>

      <section className="collection" id="colecao">
        <p className="section-label">CLOSET DL</p>
        <h2>Explore nosso universo</h2>
        <p className="collection-description">
          Encontre seu próximo look favorito.
        </p>

        <div className="category-grid">
          <a href="#contato" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85"
              alt="Moda feminina e blusas"
            />
            <div className="category-overlay">
              <span>01 / COLEÇÃO</span>
              <h3>Blusas</h3>
              <p>Descubra mais ↗</p>
            </div>
          </a>

            

          <a href="#contato" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=85"
              alt="Moda jeans"
            />
            <div className="category-overlay">
              <span>02 / COLEÇÃO</span>
              <h3>Jeans</h3>
              <p>Descubra mais ↗</p>
            </div>
          </a>

          <a href="#contato" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85"
              alt="Vestidos femininos"
            />
            <div className="category-overlay">
              <span>03 / COLEÇÃO</span>
              <h3>Vestidos</h3>
              <p>Descubra mais ↗</p>
            </div>
          </a>

          <a href="#contato" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85"
              alt="Novidades de moda feminina"
            />
            <div className="category-overlay">
              <span>04 / CLOSET DL</span>
              <h3>Novidades</h3>
              <p>Descubra mais ↗</p>
            </div>
          </a>
        </div>

              <div className="product-section">
            <h2>Nossas peças</h2>
            <p className="collection-description">
              Escolha sua categoria favorita.
            </p>

            <div className="product-search">
            <input
              type="text"
              placeholder="O que você está procurando?"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

            <div className="filter-buttons">
              {categorias.map((categoria) => (
                <button
                  key={categoria}
                  className={
                    categoriaAtiva === categoria ? "filter-button active" : "filter-button"
                  }
                  onClick={() => setCategoriaAtiva(categoria)}
                >
                  {categoria}
                </button>
                ))}
              </div>

            <div className="product-grid">
              {produtosFiltrados.map((produto) => (
                <article className="product-card" key={produto.id}>
                  <img src={produto.imagem} alt={produto.nome} />

                  <div className="product-info">
                    <span>{produto.categoria}</span>
                    <h3>{produto.nome}</h3>
                    <p>
                      {produto.preco.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                      
                      <a
                      href={`https://wa.me/5581987000495?text=${encodeURIComponent(
                        "Olá! Tenho interesse na peça " + produto.nome + ". Ela está disponível?"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="product-whatsapp-button"
                    >
                      Comprar pelo WhatsApp ↗

                    </a>
                  </div>
                </article>
                    ))}
                    </div>
                </div>

      </section>

      <section className="about" id="sobre">
        <div className="about-content">
          <p className="section-label">NOSSA ESSÊNCIA</p>
          <h2>Mais que vestir.<br />É expressar quem você é.</h2>

          <p>
            A Closet DL acredita que a moda é uma forma de expressão.
            Cada escolha revela um pouco da nossa personalidade,
            do nosso estilo e da maneira como queremos nos sentir.
          </p>

          <p>
            Nosso espaço reúne peças para diferentes momentos,
            estilos e ocasiões. Queremos fazer parte da sua
            maneira única de se expressar.
          </p>

          <a href="#colecao" className="about-button">
            EXPLORE A CLOSET DL
          </a>
        </div>

        <div className="about-decoration">
          <span>DL</span>
          <p>DANDA LIMA</p>
          <small>STYLE & PERSONALITY</small>
        </div>
      </section>

      <section className="contact" id="contato">
        <p className="section-label">CLOSET DL</p>
        <h2>Vamos encontrar seu próximo look?</h2>
        <p>
          Explore nossas categorias e descubra peças
          que combinam com você.
        </p>
        <a
            href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-button"
  >
  FALE CONOSCO PELO WHATSAPP ↗
</a>
      </section>

      <footer>
        <p>CLOSET DL — DANDA LIMA</p>
        <span>Moda, personalidade e estilo.</span>
        <a href="#inicio">VOLTAR AO TOPO ↑</a>
      </footer>

            <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Fale com a Closet DL pelo WhatsApp"
      >
        <svg
  className="whatsapp-icon"
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.1Z"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinejoin="round"
  />
  <path
    d="M8.5 7.8c.3-.5.6-.5.9-.5h.4c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .3-.1 1.1-.7 1.6-.5.5-1.2.7-1.8.6-1-.1-2.3-.7-3.7-1.9-1.3-1.2-2.2-2.6-2.5-3.6-.3-1 .1-1.9.6-2.6Z"
    fill="currentColor"
  />
</svg>
        <span>WhatsApp</span>
      </a>
      </main>
  );
}

export default App;
