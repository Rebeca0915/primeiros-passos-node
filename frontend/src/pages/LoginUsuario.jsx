
import { useState } from 'react';

export default function LoginUsuario({ mensagemInicial, onIrCadastro }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState(mensagemInicial || '');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function entrar(evento) {
        evento.preventDefault();
        setMensagem('');
        setErro('');
        setCarregando(true);

        try {
            const resposta = await fetch('http://localhost:3000/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, senha })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                throw new Error(dados.message || 'Não foi possível fazer login.');
            }

            sessionStorage.setItem('token', dados.token);
            setMensagem(`Bem-vindo(a), ${dados.usuario.nome}!`);
            setEmail('');
            setSenha('');

        } catch (erro) {
            setErro(erro.message || 'Não foi possível conectar ao servidor.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main style={estiloPagina}>
            <div style={estiloCard}>
                <h1 style={estiloTitulo}>Entrar no FazAí</h1>
                <p style={estiloDescricao}>Acesse sua conta para continuar.</p>

                <form onSubmit={entrar}>
                    <label>E-mail</label>
                    <input
                        style={estiloInput}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                        required
                    />

                    <label>Senha</label>
                    <input
                        style={estiloInput}
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                        required
                    />

                    <button type="submit" disabled={carregando} style={estiloBotao}>
                        {carregando ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                {mensagem && <p style={{ color: 'green', textAlign: 'center' }}>{mensagem}</p>}
                {erro && <p style={{ color: 'red', textAlign: 'center' }}>{erro}</p>}

                <p style={{ textAlign: 'center', marginTop: '20px' }}>
                    Ainda não tem uma conta?{' '}
                    <button type="button" onClick={onIrCadastro} style={estiloLink}>
                        Criar conta
                    </button>
                </p>
            </div>
        </main>
    );
}

const estiloPagina = {
    minHeight: '100vh',
    backgroundColor: '#f1f5f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: 'Arial'
};

const estiloCard = {
    backgroundColor: 'white',
    padding: '32px',
    borderRadius: '14px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '400px'
};

const estiloTitulo = {
    color: '#4f46e5',
    textAlign: 'center',
    fontSize: '30px'
};

const estiloDescricao = {
    color: '#64748b',
    textAlign: 'center',
    marginBottom: '28px'
};

const estiloInput = {
    display: 'block',
    width: '100%',
    padding: '12px',
    margin: '8px 0 20px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    boxSizing: 'border-box',
    fontSize: '16px'
};

const estiloBotao = {
    width: '100%',
    padding: '14px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold'
};

const estiloLink = {
    border: 'none',
    background: 'none',
    color: '#4f46e5',
    cursor: 'pointer',
    fontWeight: 'bold'
};
