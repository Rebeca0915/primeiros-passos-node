
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as usuariosModel from "../models/usuariosModel.js";

export async function cadastrarUsuario(req, res) {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                message: "Preencha todos os campos."
            });
        }

        if (senha.length < 8) {
            return res.status(400).json({
                message: "A senha deve ter pelo menos 8 caracteres."
            });
        }

        const usuarioExistente = await usuariosModel.buscarPorEmail({ email });

        if (usuarioExistente) {
            return res.status(409).json({
                message: "Este e-mail já está cadastrado."
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        const novoUsuario = await usuariosModel.cadastrarUsuario({
            nome,
            email,
            senhaHash
        });

        return res.status(201).json({
            message: "Usuário cadastrado com sucesso!",
            usuario: novoUsuario
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            message: "Erro ao cadastrar usuário."
        });
    }
}

export async function fazerLogin(req, res) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                message: "Informe o e-mail e a senha."
            });
        }

        const usuario = await usuariosModel.buscarPorEmail({ email });

        if (!usuario) {
            return res.status(401).json({
                message: "E-mail ou senha inválidos."
            });
        }

        const senhaCorreta = await bcrypt.compare(senha, usuario.senhaHash);

        if (!senhaCorreta) {
            return res.status(401).json({
                message: "E-mail ou senha inválidos."
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                nome: usuario.nome
            },
            process.env.TOKEN_SECRET,
            { expiresIn: "2h" }
        );

        return res.status(200).json({
            message: "Login realizado com sucesso!",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });

    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            message: "Erro ao realizar login."
        });
    }
}
