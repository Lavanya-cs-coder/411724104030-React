import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <ul>
            <li>
                <Link to="/counter">Counter</Link>
            </li>

            <li>
                <Link to="/first">First</Link>
            </li>
        </ul>
    );
}