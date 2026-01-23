import './About.css'
import Me from '../../assets/img/me.webp'

const AboutPhoto = () => {
  return (
        <div>
            <img src={Me} alt="Моё фото" />
        </div>
  )
}

const AboutText = () => {
  return (
        <div>
            <h2>Обо мне</h2>
            <p>Тут будет текст про тебя.</p>
            <p>Ещё один абзац.</p>
        </div>
  )
}

const About = () => {
  return (
    <section className="about">
        <div className="container">
            <div className="about-container">
                <AboutPhoto />
                <AboutText />
            </div>
        </div>
    </section>
  )
}

export default About