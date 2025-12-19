import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-secondary border-t py-2">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Brand / Logo */}
        <Logo />

        {/* Links */}
        {/* <div className="flex flex-wrap gap-4 text-sm"></div> */}

        {/* Copyright */}
        <div className="text-xs text-center">
          © {new Date().getFullYear()} Yantun Khaijan.
        </div>
      </div>
    </footer>
  );
}
