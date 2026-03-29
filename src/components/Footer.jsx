export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed &amp; Built by <span className="accent">John Doe</span>
        &nbsp;|&nbsp; &copy; {new Date().getFullYear()}
      </p>
    </footer>
  )
}
