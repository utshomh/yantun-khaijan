import Logo from "./Logo";
import NavLink from "./NavLink";
import Cart from "./cart/Cart";

export default function Header() {
  return (
    <header className="px-6 py-3 flex items-center justify-between gap-4 bg-base-200 text-primary border-b">
      <Logo />

      <nav className="flex items-center gap-2">
        <NavLink href="/foods">Foods</NavLink>
        <NavLink href="/reviews">Reviews</NavLink>
        <Cart />
      </nav>
    </header>
  );
}
