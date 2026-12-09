import { Router } from 'express';
import {
    listarProdutos,
    buscarPorId,
    cadastrarProduto,
    atualizarProduto,
    excluirProdutos
} from '../controllers/produtoController.js';

export const produtoRoutes = Router();

produtoRoutes.get('/', listarProdutos);
produtoRoutes.get('/:id', buscarPorId);
produtoRoutes.post('/', cadastrarProduto);
produtoRoutes.put('/:id', atualizarProduto);
produtoRoutes.delete('/:id', excluirProdutos);