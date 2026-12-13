import { navbar } from '../components/navbar.js';
import { footer } from '../components/footer.js';

export function renderAbout() {
    const app = document.querySelector('#app');
    app.innerHTML = `
    ${navbar({ active: 'about' })}
    <main>
        <section class="view about">
            <div class="intro">
                <p class="kicker">SOBRE EL PROYECTO</p>
                <h2>Un poco más<br>sobre la misión.</h2>
                <p class="lead">Un espacio para la curiosidad, la conversación y alguna que otra taza de Earl Grey.</p>
                <blockquote>«Las cosas solo son imposibles hasta que dejan de serlo».</blockquote>
                <cite>— JEAN-LUC PICARD</cite>
            </div>
            <div class="card">
                <article>
                    <span class="num">01</span>
                    <h3>LA IDEA</h3>
                    <p>Una sencilla experiencia de chat inspirada en el espíritu reflexivo y curioso de Star Trek: La
                        nueva generación.</p>
                </article>
                <article>
                    <span class="num">02</span>
                    <h3>LA EXPERIENCIA</h3>
                    <p>Haz una pregunta, explora una gran idea o simplemente disfruta de una charla con una IA inspirada
                        en Picard.</p>
                </article>
                <article>
                    <span class="num">03</span>
                    <h3>UNA NOTA DE NUESTRA PARTE</h3>
                    <p>Este es un proyecto no oficial de fans, creado para explorar y disfrutar. No está afiliado a Star
                        Trek.</p>
                </article>
            </div>
        </section>
    </main>
    ${footer()}`;
}