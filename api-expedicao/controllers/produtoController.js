import {Produto} from '../models/Produto.js';

export async function listarProdutos(req, res) {
    try {
        const produtos = await Produto.findAll({ order: [['id', 'ASC']] });
        return res.status(200).json(produtos);

    }catch (erro) {
        return res.status(500)
        .json({mensagem: 'Error ao listar produtos.'});
    }
}

export async function buscarPorId(req, res) {
    const id = Number(req.params.id);

    try {
        const produto = await Produto.findByPk(id);

        if (!produto) {
            return req.status(404)
            .json({mensagem: 'Produto não encontrado.'});
        }
        return res.status(200).json(produto);
    } catch (erro) {
        return res.status(500)
        .json({mensagrm: 'Erro ao buscar produto'});
    }
}


    export async function cadastrarProduto(req, res) {
        const produto = {
            nome: req.body.nome,
            codigo: req.body.codigo,
            descricao: req.body.descricao,
            estoque: req.body.estoque,
            estoqueMinimo: req.body.estoqueMinimo
        };

        try {
            const produtoCadastrado = await Produto.create(produto);

            return res.status(201).json(produtoCadastrado);

        }catch (erro) {
            return res.status(500)
            .json({ mensagem: 'Erro ao cadastrar produto.'});
        }
    }

    export async function atualizarProduto(req, res) {
        const id = Number(req.params.id);

        const produto = {
            nome: req.body.nome,
            codigo: req.body.codigo,
            descricao: req.body.descricao,
            estoqueMinimo: req.body.estoqueMinimo
        };

        try {
            const produtoEncontrado = await Produto.findByPk(id);

            if (!produtoEncontrado) {
                return res.status(404)
                    .json({ mensagem: 'Produto não encontrado.'});
            }
            await produtoEncontrado.update(produto);

            return res.status(200).json(produtoEncontrado);
        }catch (erro) {
            return res.status(500)
            .json({ mensagem: 'Erro ao atualizar prduto.'});

        }
    }

    export async function excluirProdutos(req, res) {
        const id = Number(req.params.id);
        
        try {
            const registrosExcluidos = await Produto.destroy({
                where: {
                    id: id
                }
            });

            if ( registrosExcluidos == 0 ) {
                return res.status(404)
                .json({mensagem : 'Produto não encontrado.'});

            }
            return res.status(204).end();
        } catch (erro) {
            return res.status(500)
        .json({mensagem: 'Erro ao excluir produto.'});
        }
    }