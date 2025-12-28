import { Header } from "../components/header";
import { StarIcon } from "../components/star-icon";
import "../css/home.css";

export function Home() {
  return (
    <div className="home">
      <Header></Header>
      <section className="home-main">
        <main>
          <div className="main-title">
            <StarIcon></StarIcon>
            <h2>
              <span className="pixelify-font">Arthur Couto.</span> Developer &
              Infrastructural<br></br> Engineer, focused in entrepreneurship.
            </h2>
          </div>

          <div className="home-main-text">
            <p>
              Hey there! I'm Arthur
              <span className="pixelify-font"> Couto</span>, a self-taught
              polyglot developer from Brazil. You might know me as someone
              who builds web application or maybe backend infra or maybe mobile
              application or maybe desktop application or maybe some cli
              application or maybe...
            </p>
            <p>
              Heck, maybe you don't even know me. I've been a web programmer
              since the pre-npm days. This taught me some... powerful lessons on
              what it takes to build scalable software. It's a lot more than
              JQuery and a dream.
            </p>
          </div>
        </main>
      </section>
    </div>
  );
}
