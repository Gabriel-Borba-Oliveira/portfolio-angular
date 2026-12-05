import { useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Catalogo from './Catalogo.jsx';
import Contato from './Contato.jsx';

function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [avisoReserva, setAvisoReserva] = useState('');

  async function buscarProjetos() {
    try {
      const resposta = await fetch(API + '/api/projetos');
      if (!resposta.ok) {
        throw new Error('a API respondeu ' + resposta.status);
      }
      const dados = await resposta.json();
      setProjetos(dados);
    } catch (falha) {
      try {
        const respostaReserva = await fetch(import.meta.env.BASE_URL + 'projetos-reserva.json');
        const dadosReserva = await respostaReserva.json();
        setProjetos(dadosReserva);
        setAvisoReserva('⚠️ A API do portfólio está fora do ar. Exibindo uma cópia de reserva dos projetos.');
      } catch (erroReserva) {
        setErro('Não deu para carregar os projetos: ' + falha.message);
      }
    }
    setCarregando(false);
  }

  useEffect(() => {
    buscarProjetos();
  }, []);

  return (
    <>
      <h2>Projetos</h2>
      {carregando && <p>Carregando projetos...</p>}
      {erro && <p className="erro">{erro}</p>}
      
      {avisoReserva && (
        <p style={{ backgroundColor: '#fff3cd', color: '#856404', padding: '10px', borderRadius: '5px', border: '1px solid #ffeeba' }}>
          {avisoReserva}
        </p>
      )}

      <div className="cards">
        {projetos.map((p) => (
          <CardProjeto
            key={p.id}
            nome={p.nome}
            descricao={p.descricao}
            tecnologias={p.tecnologias}
            link_github={p.link_github}
            ano={p.ano}
          />
        ))}
      </div>
      <Catalogo />
      <Contato />
    </>
  );
}

export default Inicio;