import { Link } from "react-router-dom";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__copy">
        <p className="eyebrow">Erro 404</p>
        <h1 id="not-found-title" className="type-hero">
          Página não encontrada.
        </h1>
        <p className="not-found__text">
          O endereço que procura não existe ou foi movido. Volte ao início para
          continuar a navegar.
        </p>
        <Link className="button button--primary" to="/">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
