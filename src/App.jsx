import { useState } from 'react'
import './App.css'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'goals', label: 'Goals' },
  { id: 'why-vote', label: 'Why Vote' },
  { id: 'suggestions', label: 'Suggestions' },
]

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  const [suggestionSent, setSuggestionSent] = useState(false)

  function handleSuggestionSubmit(e) {
    e.preventDefault()
    setSuggestionSent(true)
    e.target.reset()
  }

  return (
    <div className="site">
      <header className="top-nav">
        <div className="top-nav__inner">
          <a href="#hero" className="brand">
            <span className="brand__name">Ryder Mathews</span>
            <span className="brand__tag">Class of 2028 · SGA President</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {navLinks.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="nav-links__a"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(id)
                }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <div className="hero__bg" aria-hidden="true">
            <div className="hero__angle hero__angle--1" />
            <div className="hero__angle hero__angle--2" />
            <div className="hero__angle hero__angle--3" />
          </div>
          <span className="star star--1" aria-hidden="true">
            ★
          </span>
          <span className="star star--2" aria-hidden="true">
            ★
          </span>
          <span className="star star--3" aria-hidden="true">
            ★
          </span>

          <div className="hero__content">
            <p className="hero__eyebrow">Class of 2028 SGA President</p>
            <h1 className="hero__title">Ryder Mathews</h1>
            <p className="hero__headline">Vote Ryder for Class of 2028 SGA President</p>
            <p className="hero__slogan">
              Leadership. Dedication. A Voice for Everyone.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToId('about')}
            >
              About Ryder
            </button>
          </div>
        </section>

        <section id="about" className="section section--muted">
          <div className="section__inner">
            <h2 className="section__title">About Me</h2>
            <div className="section__bar" aria-hidden="true" />
            <div className="prose">
              <p>
                My name is Ryder Mathews, and I am running for Class of 2028 SGA President
                because I want to become more involved in our school and make a stronger
                impact.
              </p>
              <p>
                I previously served as president of the Class of 2028 during freshman year.
                I learned a lot from that experience, and I believe I can bring more focus,
                contribution, and energy to the role this time.
              </p>
              <p>
                I stay active through groups like NAHS and the Architecture and Engineering
                Club. I have also helped with school events such as the Festival of Lights,
                including working on props and helping lead a project.
              </p>
              <p>
                I want students to feel like they have someone they can talk to. Being a
                leader is not just about making decisions; it is also about listening,
                solving problems, and representing the people around you.
              </p>
            </div>
          </div>
        </section>

        <section id="goals" className="section section--dark">
          <div className="section__inner">
            <h2 className="section__title section__title--on-dark">My Goals</h2>
            <div className="section__bar section__bar--gold" aria-hidden="true" />
            <ul className="goal-grid">
              {[
                'Improve communication between students and SGA',
                'Make school events more exciting and organized',
                'Listen to student ideas and concerns',
                'Increase student involvement',
                'Bring responsibility, effort, and dedication to the role',
              ].map((text) => (
                <li key={text} className="goal-card">
                  <span className="goal-card__star" aria-hidden="true">
                    ★
                  </span>
                  <p className="goal-card__text">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why-vote" className="section section--muted">
          <div className="section__inner section__inner--narrow">
            <h2 className="section__title">Why Vote Ryder</h2>
            <div className="section__bar" aria-hidden="true" />
            <p className="why-text">
              I care about doing the job well, not just having the title. If you vote for
              me, you get someone who will show up, follow through on ideas, and actually
              listen when you reach out. I have already been involved in our class and school
              events, and I want to use that experience to make SGA more useful for
              everyone—not just a few people. I am asking for your vote so we can work
              together and make this year a good one for our grade.
            </p>
          </div>
        </section>

        <section id="suggestions" className="section section--form">
          <div className="section__inner section__inner--narrow">
            <h2 className="section__title">Suggestions</h2>
            <div className="section__bar" aria-hidden="true" />
            <p className="form-intro">
              Have an idea for a spirit week, a fundraiser, or something we could bring to
              SGA? Share it here.
            </p>

            {suggestionSent ? (
              <p className="form-thanks" role="status">
                Thank you for your suggestion!
              </p>
            ) : (
              <form className="suggestion-form" onSubmit={handleSuggestionSubmit}>
                <label className="field">
                  <span className="field__label">Name</span>
                  <input
                    className="field__input"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="field">
                  <span className="field__label">Grade</span>
                  <input
                    className="field__input"
                    name="grade"
                    type="text"
                    placeholder="e.g. 10"
                    required
                  />
                </label>
                <label className="field">
                  <span className="field__label">Suggestion</span>
                  <textarea
                    className="field__input field__input--textarea"
                    name="suggestion"
                    rows={4}
                    required
                  />
                </label>
                <button type="submit" className="btn btn--primary btn--block">
                  Submit
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Ryder Mathews · Class of 2028 SGA President Campaign</p>
      </footer>
    </div>
  )
}
