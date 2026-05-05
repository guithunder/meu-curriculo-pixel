import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(new Audio('/sons/final-fantasy-prelude.mp3'));

  const toggleMusic = () => {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
      audioRef.current.loop = true;
    }
    setPlaying(!playing);
  };

  return (
    <div className="app">
      <div className="window">
        
        {/* Botão de som */}
        <button 
          onClick={toggleMusic} 
          className="pixel-link sound-btn"
        >
          {playing ? "[ Som: ON ]" : "[ Som: OFF ]"}
        </button>

        <header className="header-pixel">
          <img 
            src="/imagens/leon.jpeg" 
            alt="Hero" 
            className="perfil-img" 
          />
          <h1>PLAYER: Guilherme lopes </h1>
          <p className="subtitle">LVL 21 - Foco no back mais se chama pro front eu vou</p>
        </header>

        <section>
          <h2>// BIO</h2>
          <div className="speech-bubble">
           Olá sou Estudante de Sistemas de Informação no 5º semestre, com foco em desenvolvimento back-end. Possuo experiência com JavaScript, Node.js e bancos de dados, além de conhecimentos em front-end com React, o que me permite desenvolver aplicações completas. Busco constantemente evoluir minhas habilidades através de projetos práticos e desafios reais.
          </div>
        </section>

        <section>
          <h2>// INVENTÁRIO (SKILLS)</h2>
          <div className="skills-container">
            <div className="skill-item">REACT.JS</div>
            <div className="skill-item">JAVASCRIPT</div>
            <div className="skill-item">CSS_GRID</div>
            <div className="skill-item">PYTHON</div>
            <div className="skill-item">GIT</div>
            <div className="skill-item">PHP</div>
            <div className="skill-item">CLOUDFLARE</div>
            <div className="skill-item">MAIS EM BREVE</div>
          </div>
        </section>

        <footer>
          <h2>//(CONTATO)</h2>
          <div className="footer-links">
            <a href="#" className="pixel-link">INSTAGRAM</a>
            <a href="https://github.com/guithunder" className="pixel-link">GITHUB</a>
            <a href="#" className="pixel-link">LINKEDIN</a>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default App;