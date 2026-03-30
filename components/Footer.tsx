import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border/40 bg-background py-12">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold tracking-tight text-primary">MUSKAN ZEHRA</p>
            <p className="text-sm text-muted-foreground">
              Software Systems Engineering Student
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Muskan-zehra12"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/muskanzehra12/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:muskanaleem14@gmail.com"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Muskan Zehra. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
