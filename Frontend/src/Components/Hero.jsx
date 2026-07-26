import "./CSS/Hero.css"
import profile from "../assets/Images/MaheshG.jpg"

function Hero() {
    return (
        <section className="hero">
            <div className="hero-Left">
                <h3>Hi! I am</h3>
                <h1>Mahesh</h1>
                <p>MERN stack developer. I enjoy building responsive websites and learning new technologies.</p>
                <div className="hero-buttons">
                    <button className="btn-primary">Hire Me !</button>
                    <button className="btn-secondary"> Download Resume</button>
                </div>
                <div className="hero-Social">
                    <a href="#">LinkedIn</a>
                    <a href="#">Github</a>
                </div>
            </div>
            <div className="hero-Right">
                <img src={profile} alt="Profile Photo" />
            </div>

        </section>
    );
}

export default Hero;