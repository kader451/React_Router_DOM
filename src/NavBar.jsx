export default function NavBar() {
    return (
        <nav >
            <ul className="navbarre">
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/service">Service</Link>
                </li>
                  <li>
                    <Link to="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    );
}