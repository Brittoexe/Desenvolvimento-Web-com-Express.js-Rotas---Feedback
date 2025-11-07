const express = require('express');
const app = express();
const PORT = 3000;

let feedbacks = [];

app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Coleta de Feedback</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f4f4f4; }
        h1 { color: #333; }
        form { background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        div { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input[type="text"], textarea {
          width: 100%;
          padding: 8px;
          box-sizing: border-box; /* Garante que o padding não afete a largura total */
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        textarea { min-height: 100px; resize: vertical; }
        button {
          background-color: #007BFF;
          color: white;
          padding: 10px 15px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
        }
        button:hover { background-color: #0056b3; }
        nav { margin-bottom: 20px; }
        nav a { text-decoration: none; color: #007BFF; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>Deixe seu Feedback</h1>
      <nav>
        <a href="/feedbacks/lista">Ver Feedbacks Enviados</a>
      </nav>
      
      <form action="/feedbacks/enviar" method="POST">
        <div>
          <label for="nome">Seu Nome:</label>
          <input type="text" id="nome" name="nome" required>
        </div>
        <div>
          <label for="comentario">Seu Comentário:</label>
          <textarea id="comentario" name="comentario" required></textarea>
        </div>
        <button type="submit">Enviar Feedback</button>
      </form>
    </body>
    </html>
  `);
});

app.post('/feedbacks/enviar', (req, res) => {
  const { nome, comentario } = req.body;
  if (nome && comentario) {
    feedbacks.push({ nome, comentario });
  }
  res.redirect('/feedbacks/lista');
});

app.get('/feedbacks/lista', (req, res) => {
  let html = `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Lista de Feedbacks</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f4f4f4; }
        h1 { color: #333; }
        nav { margin-bottom: 20px; }
        nav a { text-decoration: none; color: #007BFF; font-weight: bold; }
        .feedback-item {
          background-color: #fff;
          border: 1px solid #ddd;
          padding: 15px;
          margin-bottom: 10px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .feedback-item p { margin: 0; }
        .feedback-item strong { color: #0056b3; }
        .feedback-item form { margin-left: 15px; }
        .feedback-item button {
          background-color: #DC3545;
          color: white;
          border: none;
          padding: 5px 10px;
          border-radius: 4px;
          cursor: pointer;
        }
        .feedback-item button:hover { background-color: #c82333; }
        .no-feedback { color: #777; }
      </style>
    </head>
    <body>
      <h1>Feedbacks Recebidos</h1>
      <nav>
        <a href="/">Enviar Novo Feedback</a>
      </nav>
      
      <div id="lista-feedbacks">
  `;

  if (feedbacks.length === 0) {
    html += '<p class="no-feedback">Nenhum feedback recebido ainda.</p>';
  } else {
    feedbacks.forEach((feedback, index) => {
      html += `
        <div class="feedback-item">
          <div>
            <p><strong>${feedback.nome}:</strong></p>
            <p>${feedback.comentario}</p>
          </div>
          
          <!-- 
            Cada botão de remoção é um pequeno formulário
            que envia o 'index' do item a ser removido.
          -->
          <form action="/feedbacks/remover" method="POST">
            <input type="hidden" name="index" value="${index}">
            <button type="submit">Remover</button>
          </form>
        </div>
      `;
    });
  }

  html += `
      </div>
    </body>
    </html>
  `;

  res.send(html);
});

app.post('/feedbacks/remover', (req, res) => {
  const { index } = req.body;

  if (index !== undefined && feedbacks[index]) {
    feedbacks.splice(index, 1);
  }
  res.redirect('/feedbacks/lista');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});