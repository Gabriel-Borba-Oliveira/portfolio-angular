import { useState, useEffect } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';

function Gestao() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [token, setToken] = useState(localStorage.getItem('token') ?? '');
    const [erro, setErro] = useState('');
    
    const [projetos, setProjetos] = useState([]);
    const [erroProjetos, setErroProjetos] = useState('');

    async function entrar(e) {
        e.preventDefault();
        setErro('');
        try {
            const resposta = await fetch(API + '/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, senha: senha }),
            });
            const dados = await resposta.json();
            if (!resposta.ok) throw new Error(dados.erro);
            
            localStorage.setItem('token', dados.token);
            setToken(dados.token);
        } catch (falha) {
            setErro('Não deu para entrar: ' + falha.message);
        }
    }

    function sair() {
        localStorage.removeItem('token');
        setToken('');
        setProjetos([]); 
    }

    async function carregarProjetos() {
        try {
            const res = await fetch(API + '/api/projetos');
            const dados = await res.json();
            if (!res.ok) throw new Error(dados.erro);
            setProjetos(dados);
        } catch (falha) {
            setErroProjetos('Erro ao carregar projetos: ' + falha.message);
        }
    }

    useEffect(() => {
        if (!token) return;
        carregarProjetos();
    }, [token]);

    async function excluir(id) {
        if (!window.confirm('Tem certeza que deseja excluir?')) return;
        
        try {
            const res = await fetch(API + '/api/projetos/' + id, {
                method: 'DELETE',
                headers: { 'Authorization': 'Bearer ' + token }
            });
            
            if (!res.ok) {
                const dados = await res.json();
                throw new Error(dados.erro || 'Erro ao excluir');
            }
            
            setProjetos(projetos.filter(p => p.id !== id)); 
        } catch (falha) {
            setErroProjetos('A API recusou: ' + falha.message);
        }
    }

    if (!token) {
        return (
            <section className="gestao">
                <h2>Gestão</h2>
                <form onSubmit={entrar}>
                    <label>E-mail <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                    <label>Senha <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} /></label>
                    <button type="submit">Entrar</button>
                </form>
                {erro && <p className="erro">{erro}</p>}
            </section>
        );
    }

    return (
        <section className="gestao">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h2>Gestão</h2>
                <button onClick={sair}>Sair</button>
            </div>
            
            {/* Passando o carregarProjetos como onSalvar */}
            <NovoProjeto token={token} onSalvar={carregarProjetos} />

            <h3>Projetos Cadastrados</h3>
            {erroProjetos && <p className="erro">{erroProjetos}</p>}
            
            <ul>
                {projetos.map(p => (
                    <li key={p.id} style={{ marginBottom: '8px' }}>
                        {p.nome} 
                        <button onClick={() => excluir(p.id)} style={{ marginLeft: '10px' }}>
                            Excluir
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Gestao;