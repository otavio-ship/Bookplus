import { useParams } from "react-router-dom";

function Livro() {
    const { id } = useParams();

    return (
        <div>
            <h2>Detalhes do Livro</h2>

            <p>ID do livro: {id}</p>

            <h3>Título do Livro</h3>

            <img src="https://via.placeholder.com/150" alt="Livro" />

            <p>Autor: Exemplo</p>
            <p>Categoria: Exemplo</p>
            <p>Faixa Etária: 12+</p>

            <p>Descrição do livro...</p>
        </div>
    );
}

export default Livro;