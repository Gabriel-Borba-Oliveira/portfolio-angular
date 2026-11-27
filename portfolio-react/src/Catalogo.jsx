import { useEffect, useState } from 'react';
import API from './api.js';

function Catalogo() {
    const [tecnologias, setTecnologias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        async function buscarTecnologias() {
            try {
                const resposta = await fetch(API + '/api/tecnologias');
                if (!resposta.ok) {
                    throw new Error('a API respondeu ' + resposta.status);
                }
                const dados = await resposta.json();
                setTecnologias(dados);
            } catch (falha) {
                setErro('Não deu para carregar o catálogo: ' + falha.message);
            }
            setCarregando(false);
        }
        buscarTecnologias();
    }, []);

    return (
        <section className="catalogo">
            <h2>Catálogo de tecnologias</h2>
            {carregando && <p>Carregando catálogo...</p>}
            {erro && <p className="erro">{erro}</p>}
            <ul>
                {tecnologias.map((t) => (
                    <li key={t.id}>
                        {t.nome} · {t.categoria}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Catalogo;