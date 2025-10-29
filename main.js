    const form = document.getElementById('form-busca');
    const resultados = document.getElementById('resultados');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const termo = document.getElementById('busca').value.trim();
      if (!termo) return;

      resultados.innerHTML = "<p>🔎 Buscando...</p>";

      try {
        const resposta = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(termo)}`);
        const dados = await resposta.json();

        if (dados.docs.length === 0) {
          resultados.innerHTML = "<p>Nenhum livro encontrado 😢</p>";
          return;
        }

        resultados.innerHTML = dados.docs.slice(0, 20).map(livro => {
          const capa = livro.cover_i
            ? `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`
            : "https://openlibrary.org/images/icons/avatar_book-sm.png";
          const autor = livro.author_name ? livro.author_name.join(', ') : "Autor desconhecido";
          const ano = livro.first_publish_year || "—";

          return `
            <div class="livro">
              <img src="${capa}" alt="Capa de ${livro.title}">
              <p class="titulo">${livro.title}</p>
              <p class="autor">${autor}</p>
              <p class="ano">📅 ${ano}</p>
              <a href="https://openlibrary.org${livro.key}" target="_blank">Ver mais</a>
            </div>
          `;
        }).join('');
      } catch (erro) {
        resultados.innerHTML = `<p>Erro ao buscar: ${erro.message}</p>`;
      }
    });
