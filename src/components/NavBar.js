import { Link } from "react-router-dom";

function NavBar({ account }) {
  return (
    <nav>
      <Link to="/">Home</Link>{" | "}
      <Link to="/create">Create NFT</Link>{" | "}
      <Link to="/my-listed-items">My Listed Items</Link>{" | "}
      <Link to="/my-purchases">My Purchases</Link>
    </nav>
  );
}

export default NavBar;
