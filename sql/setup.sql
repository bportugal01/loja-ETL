CREATE DATABASE IF NOT EXISTS loja_roupas;
USE loja_roupas;

-- STAGING
CREATE TABLE stg_clientes (
  id_cliente INT,
  nome VARCHAR(100),
  email VARCHAR(100),
  nascimento DATE,
  cidade VARCHAR(50),
  estado CHAR(2)
);

CREATE TABLE stg_produtos (
  id_produto INT,
  nome_produto VARCHAR(100),
  categoria VARCHAR(50),
  preco DECIMAL(10,2),
  estoque INT
);

CREATE TABLE stg_vendas (
  id_venda INT,
  id_cliente INT,
  id_produto INT,
  quantidade INT,
  data_venda DATE
);

-- DIMENSIONS
CREATE TABLE dim_cliente (
  sk_cliente INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente INT,
  nome VARCHAR(100),
  email VARCHAR(100),
  idade INT,
  cidade VARCHAR(50),
  estado CHAR(2)
);

CREATE TABLE dim_produto (
  sk_produto INT AUTO_INCREMENT PRIMARY KEY,
  id_produto INT,
  nome_produto VARCHAR(100),
  categoria VARCHAR(50),
  preco DECIMAL(10,2)
);

-- FACT
CREATE TABLE fato_venda (
  sk_venda INT AUTO_INCREMENT PRIMARY KEY,
  sk_cliente INT,
  sk_produto INT,
  quantidade INT,
  valor_total DECIMAL(10,2),
  data_venda DATE
);

-- Procedures ETL
DELIMITER $$

CREATE PROCEDURE sp_load_dimensions()
BEGIN
  TRUNCATE dim_cliente;
  TRUNCATE dim_produto;

  INSERT INTO dim_cliente (id_cliente, nome, email, idade, cidade, estado)
  SELECT id_cliente, nome, email, TIMESTAMPDIFF(YEAR, nascimento, CURDATE()), cidade, estado
  FROM stg_clientes;

  INSERT INTO dim_produto (id_produto, nome_produto, categoria, preco)
  SELECT id_produto, nome_produto, categoria, preco
  FROM stg_produtos;
END $$

CREATE PROCEDURE sp_load_fact()
BEGIN
  TRUNCATE fato_venda;

  INSERT INTO fato_venda (sk_cliente, sk_produto, quantidade, valor_total, data_venda)
  SELECT 
    dc.sk_cliente,
    dp.sk_produto,
    v.quantidade,
    v.quantidade * dp.preco,
    v.data_venda
  FROM stg_vendas v
  JOIN dim_cliente dc ON v.id_cliente = dc.id_cliente
  JOIN dim_produto dp ON v.id_produto = dp.id_produto;
END $$

DELIMITER ;
