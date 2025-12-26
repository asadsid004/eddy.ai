import { Navbar } from "@/components/navbar";
import { SignInForm } from "@/components/signin-form";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <Navbar />
      <div className="flex h-full flex-1 flex-col items-center justify-center px-4">
        <div className="border-primary/10 bg-primary/5 text-primary mb-8 inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium backdrop-blur-sm">
          <span className="mr-2">🚀</span> Understand and learn more effectively
        </div>
        <h1 className="text-center text-6xl tracking-tight">
          Your personal <br /> AI learning companion.
        </h1>
        <p className="my-8 text-center text-lg">
          An AI-powered learning platform offering intelligent features to
          enhance your learning experience.
        </p>
        <SignInForm />
      </div>
    </main>
  );
}
