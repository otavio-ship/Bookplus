import { Link } from "react-router-dom";

const livros = [
    {
        id: 1,
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        categoria: "Romance"
    },
    {
        id: 2,
        titulo: "O Pequeno Príncipe",
        autor: "Antoine de Saint-Exupéry",
        categoria: "Infantil"
    }
];

function Catalogo() {
    return (
        <div>
            <h2>Catálogo de Livros</h2>

            <input type="text" placeholder="Buscar livro..." />

            <br /><br />

            <select>
                <option>Filtrar por Autor</option>
            </select>

            <select>
                <option>Filtrar por Categoria</option>
            </select>

            <ul>
                {livros.map((livro) => (
                    <li key={livro.id}>
                        <Link to={`/livro/${livro.id}`}>
                            {livro.titulo}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Catalogo;