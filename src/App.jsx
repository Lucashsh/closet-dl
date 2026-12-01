
import "./App.css";

const editorialPhoto =
  "https://images.unsplash.com/photo-1771072426459-1ab467cd80f0?auto=format&fit=crop&w=2000&q=90";

function App() {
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
      </section>

      <footer id="contato">
        <p>CLOSET DL — DANDA LIMA</p>
        <span>Moda, personalidade e estilo.</span>
      </footer>
    </main>
  );
}

export default App;
