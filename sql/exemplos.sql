-- Top 5 clientes que mais compraram
SELECT c.nome, SUM(f.valor_total) AS total_gasto
FROM fato_venda f
JOIN dim_cliente c ON f.sk_cliente = c.sk_cliente
GROUP BY c.nome
ORDER BY total_gasto DESC
LIMIT 5;

-- Produtos mais vendidos
SELECT p.nome_produto, SUM(f.quantidade) AS total_vendido
FROM fato_venda f
JOIN dim_produto p ON f.sk_produto = p.sk_produto
GROUP BY p.nome_produto
ORDER BY total_vendido DESC;

-- Vendas por estado
SELECT c.estado, SUM(f.valor_total) AS total_estado
FROM fato_venda f
JOIN dim_cliente c ON f.sk_cliente = c.sk_cliente
GROUP BY c.estado;
