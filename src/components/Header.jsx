import Logo from "./Logo";
import NavLink from "./NavLink";
import Cart from "./cart/Cart";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 px-6 py-3 bg-base-200 backdrop-blur border-b border-primary">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <Logo />
        </div>

        {/* Center: Nav */}
        <nav className="hidden md:flex items-center gap-2">
          <NavLink href="/foods">Foods</NavLink>
          <NavLink href="/reviews">Reviews</NavLink>
          <NavLink href="/feedbacks">Feedbacks</NavLink>
        </nav>

        {/* Right: Cart */}
        <Cart />
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex gap-2">
        <NavLink href="/foods">Foods</NavLink>
        <NavLink href="/reviews">Reviews</NavLink>
        <NavLink href="/feedbacks">Feedbacks</NavLink>
      </div>
    </header>
  );
}
