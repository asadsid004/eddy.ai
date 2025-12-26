import { SignInForm } from "./signin-form";
import { ThemeToggle } from "./theme-toggle";

export const Navbar = () => {
  return (
    <nav className="border-muted-foreground/30 border-b">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold">Eddy.ai</div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <SignInForm />
          </div>
        </div>
      </div>
    </nav>
  );
};
