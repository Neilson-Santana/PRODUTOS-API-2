const express = require('express'); 
const app = express(); 

app.use(express.json()); 


let Produtos = [ 
    { id: 1, name: 'Gabinete', preco: 500, estoque: 10, categoria: 'Hardware', local: 'Prateleira A1'}, 
    { id: 2, name: 'Monitor', preco: 700, estoque: 5, categoria: 'Hardware', local: 'Prateleira A2' }, 
    { id: 3, name: 'Headset', preco: 800, estoque: 8, categoria: 'Hardware', local: 'Prateleira A3' },
    { id: 4, name: 'Mouse', preco: 100, estoque: 15, categoria: 'Periféricos', local: 'Prateleira B2' },
    { id: 5, name: 'Teclado', preco: 150, estoque: 20, categoria: 'Periféricos', local: 'Prateleira B1' },
]; 

app.get('/produtos', (req, res) => { 
    res.json(Produtos); 
}); 

app.get('/produtos/:id', (req, res) => { 
const Produto = Produtos.find(u => u.id === parseInt(req.params.id));
if (!Produto) return res.status(404).send('produto não encontrado'); 
    res.json(Produto);
})  

app.post('/produtos', (req, res) => { 
const newProduto = { id: Produtos.length + 1, name: req.body.name };
    Produtos.push(newProduto); 
    res.status(201).json(newProduto);  
}); 

app.put('/produtos/:id', (req, res) => { 
    const Produto = Produtos.find(u => u.id === parseInt(req.params.id)); 
    if (!Produto) return res.status(404).send('produto não encontrado'); 
    Produto.name = req.body.name; 
    res.json(Produto);});

app.delete('/produtos/:id', (req, res) => { 
    const produtoIndex = Produtos.findIndex(u => u.id === parseInt(req.params.id)); 
    if (produtoIndex === -1) return res.status(404).send('produto não encontrado'); 
    const deletedProduto = Produtos.splice(produtoIndex, 1);
    res.json(deletedProduto[0]);
});

app.listen(2000, () => { 
    console.log('Servidor rodando em http://localhost:2000/produtos'); 
});
