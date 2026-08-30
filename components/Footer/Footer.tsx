import css from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.wrap}>
        <p>&copy; {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <p>Developer: Ivan Hlieb</p>
        <p>
          Contact us:{' '}
          <a href="mailto:student@notehub.app">student@notehub.app</a>
        </p>
      </div>
    </footer>
  )
}
