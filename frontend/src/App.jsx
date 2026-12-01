
import { useState } from 'react';
import CadastrarUsuario from './pages/CadastrarUsuario';
import LoginUsuario from './pages/LoginUsuario';

function App() {
    const [pagina, setPagina] = useState('cadastro');
    const [mensagem, setMensagem] = useState('');

    function cadastroConcluido(mensagem) {
        setMensagem(mensagem);
        setPagina('login');
    }

    return (
        <>
            {pagina === 'cadastro' ? (
                <CadastrarUsuario
                    onCadastroSucesso={cadastroConcluido}
                    onIrLogin={() => setPagina('login')}
                />
            ) : (
                <LoginUsuario
                    mensagemInicial={mensagem}
                    onIrCadastro={() => {
                        setMensagem('');
                        setPagina('cadastro');
                    }}
                />
            )}
        </>
    );
}

export default App;
