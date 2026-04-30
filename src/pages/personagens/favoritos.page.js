import { listarFavoritos } from '../../storage/personagens/favoritos.storage.js';
import criarColuna from '../../components/shared/coluna-bootsrap.component.js';
import criarCardPersonagem from '../../components/personagem/card.component.js';

export async function personagensFavoritosPage() {
    const app = document.querySelector('#app');



    app.innerHTML = `
    <h1 class=" fw-bold text-primary"> Favoritos </h1>
    <div class="row mt-4" id="lista-personagens"></div>
    `;

    const row = document.querySelector("#lista-personagens");

    const favoritos = listarFavoritos();
    
    favoritos.forEach(
        favorito => {
            const coluna = criarColuna();

            const card = criarCardPersonagem(favorito);
            
            const button = card.querySelector('button');

            button.addEventListener('click', () => {
                coluna.remove();
            });

            coluna.appendChild(card);
            row.appendChild(coluna);
        }
    );
}