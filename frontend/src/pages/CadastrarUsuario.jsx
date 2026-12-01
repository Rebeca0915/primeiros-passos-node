
import { useState } from 'react';

export default function CadastrarUsuario({ onCadastroSucesso, onIrLogin }) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function cadastrar(evento) {
        evento.preventDefault();
        setMensagem('');
        setErro('');

        if (senha !== confirmarSenha) {
            setErro('As senhas não conferem.');
            return;
        }

        setCarregando(true);

        try {
            const resposta = await fetch('http://localhost:3000/usuarios/cadastro', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ nome, email, senha })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                throw new Error(dados.message || 'Erro ao realizar cadastro.');
            }

            onCadastroSucesso(dados.message);

            setNome('');
            setEmail('');
            setSenha('');
            setConfirmarSenha('');

        } catch (erro) {
            setErro(erro.message || 'Não foi possível conectar ao servidor.');
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main style={estiloPagina}>
            <div style={estiloCard}>
                <h1 style={estiloTitulo}>Criar uma conta</h1>

                <p style={estiloDescricao}>
                    Preencha os dados para se cadastrar.
                </p>

                <form onSubmit={cadastrar}>
                    <label>Nome completo</label>
                    <input
                        style={estiloInput}
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Digite seu nome"
                        required
                    />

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
                        minLength={8}
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite uma senha"
                        required
                    />

                    <label>Confirmar senha</label>
                    <input
                        style={estiloInput}
                        type="password"
                        value={confirmarSenha}
                        onChange={(e) => setConfirmarSenha(e.target.value)}
                        placeholder="Digite a senha novamente"
                        required
                    />

                    <button type="submit" disabled={carregando} style={estiloBotao}>
                        {carregando ? 'Cadastrando...' : 'Criar conta'}
                    </button>
                </form>

                <p style={estiloAlternativa}>
                    Já tem uma conta?{' '}
                    <button
                        type="button"
                        onClick={onIrLogin}
                        style={estiloLink}
                    >
                        Entrar
                    </button>
                </p>

                {mensagem && <p style={{ color: 'green', textAlign: 'center' }}>{mensagem}</p>}
                {erro && <p style={{ color: 'red', textAlign: 'center' }}>{erro}</p>}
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
    fontFamily: 'Arial, sans-serif',
    boxSizing: 'border-box'
};

const estiloCard = {
    backgroundColor: '#ffffff',
    padding: '32px',
    borderRadius: '14px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.10)',
    width: '100%',
    maxWidth: '448px',
    boxSizing: 'border-box'
};

const estiloTitulo = {
    fontSize: '30px',
    fontWeight: 'bold',
    color: '#4f46e5',
    textAlign: 'center',
    margin: '0 0 8px'
};

const estiloDescricao = {
    color: '#64748b',
    textAlign: 'center',
    marginBottom: '28px'
};

const estiloInput = {
    display: 'block',
    width: '100%',
    padding: '14px 12px',
    margin: '8px 0 18px',
    boxSizing: 'border-box',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '16px',
    outlineColor: '#4f46e5',
    backgroundColor: '#ffffff'
};

const estiloBotao = {
    width: '100%',
    padding: '14px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '4px'
};

const estiloAlternativa = {
    textAlign: 'center',
    color: '#64748b',
    marginTop: '22px',
    marginBottom: '0'
};

const estiloLink = {
    color: '#4f46e5',
    fontWeight: 'bold',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    fontSize: '15px'
};
