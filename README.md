
# ETL - Loja de Roupas

Um projeto de **ETL (Extract, Transform, Load)** para uma loja de roupas, utilizando **Node.js**, **MySQL/XAMPP**, **HTML/CSS/JS** e **CSV** como fonte de dados.  
O projeto permite carregar dados de clientes, produtos e vendas, transformar para dimensões e fatos, e visualizar os resultados em um dashboard moderno inspirado em ferramentas ETL como PowerCenter.

---

## 📁 Estrutura do Projeto

```

loja-ETL/
│
├─ backend/ # Backend Node.js
│ ├─ routes/
│ │ ├─ upload.js # Rotas para upload de CSV
│ │ ├─ etl.js # Rotas para executar ETL
│ │ └─ fetch.js # Rotas para buscar dados
│ ├─ tmp/ # Pasta para arquivos temporários do Multer
│ ├─ db.js # Conexão com MySQL/XAMPP
│ └─ index.js # Servidor Node.js principal
│
├─ frontend/ # Interface HTML/CSS/JS
│ ├─ index.html
│ ├─ styles.css
│ └─ app.js
│
├─ sql/ # Scripts SQL
│ ├─ criar_banco.sql # Criação do banco e tabelas
│ └─ procedures.sql # Procedures ETL
│
├─ csv/ # CSVs de exemplo
│ ├─ clientes.csv
│ ├─ produtos.csv
│ └─ vendas.csv
│
└─ README.md


````

---

## 🛠 Tecnologias Utilizadas

- Node.js + Express
- MySQL (via XAMPP)
- Multer (para upload de arquivos CSV)
- HTML, CSS e JavaScript (frontend)
- CSV como fonte de dados
- Procedures MySQL para carregar **dimensões** e **fato de vendas**

---

## ⚙️ Instalação e Configuração

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/loja-ETL.git
cd loja-ETL/backend
````

2. **Instale as dependências do Node.js**

```bash
npm install
```

3. **Configure a conexão com MySQL**

* Abra `backend/db.js` e ajuste:

```js
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",   
  database: "loja_roupas",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

4. **Crie o banco e tabelas**

* Abra o **phpMyAdmin** ou terminal MySQL e execute os scripts:

```sql
-- criar_banco.sql
-- procedures.sql
```

5. **Crie a pasta tmp**

```bash
cd backend
mkdir tmp
```

6. **Inicie o servidor Node.js**

```bash
node index.js
```

* O servidor estará em: `http://localhost:3000`

---

## 🚀 Uso

1. Abra `frontend/index.html` no navegador.
2. Faça upload dos CSVs:

   * Clientes
   * Produtos
   * Vendas
3. Execute o ETL:

   * **Carregar Dimensões**
   * **Carregar Fato**
4. Visualize os dados carregados no dashboard.

---

## ✅ Testes

* Cheque as tabelas via **phpMyAdmin**:

```sql
SELECT * FROM stg_clientes;
SELECT * FROM dim_cliente;
SELECT * FROM fato_venda;
```

* Verifique que os dados do CSV foram carregados corretamente.

---

## 📌 Observações

* A pasta `tmp/` armazena arquivos temporários enviados via CSV. Ela deve existir antes de rodar o backend.
* A interface foi inspirada no **PowerCenter**, com cards, sidebar e tabela scrollável.
* É possível estender o projeto com gráficos, filtros e autenticação.

---

