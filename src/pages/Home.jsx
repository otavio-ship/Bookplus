import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Book Plus</h1>

            <p>Bem-vindo ao sistema de catálogo de livros.</p>

            <nav>
                <ul>
                    <li>
                        <Link to="/catalogo">Ver Catálogo</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Home;