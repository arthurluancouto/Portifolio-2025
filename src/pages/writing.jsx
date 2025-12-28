import "../css/writing.css";
import { Header } from "../components/header";

export function Writing() {
  return (
    <main className="writing-conteiner">
      <Header></Header>
      <div>
        <section className="writing-hero-section">
          <div className="writing-title">
            <h1>Writing</h1>
            <p>By Arthur</p>
            <div className="writing-list">
              <p>Here's a list of my writing:</p>
              <ul className="writing-list-ul">
                <li>
                  <a href="">Nothing for now! in the future, maybe! </a>
                </li>
                <li>
                  <a href="">You don't have to keep reading this. </a>
                </li>
                <li>
                  <a href="">There is no reason, i guess</a>
                </li>
                <li>
                  <a href="">See you! </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
