import { useSelector } from 'react-redux';

function Footer({ name }) {
  const messageCount = useSelector((state) => state.contact.messages.length);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        © {year} {name}. Built with React, Redux Toolkit &amp; Context.
      </p>
      <p className="mono small-note">{messageCount} contact message(s) this session</p>
    </footer>
  );
}

export default Footer;
