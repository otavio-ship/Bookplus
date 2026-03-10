function Cadastro() {
    return (
        <div>
            <h2>Cadastro</h2>

            <form>
                <input type="text" placeholder="Nome" />
                <br />

                <input type="email" placeholder="Email" />
                <br />

                <input type="password" placeholder="Senha" />
                <br />

                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default Cadastro;