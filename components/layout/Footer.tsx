import { owner, socialLinks } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-semibold">{owner.name}</p>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            AI Engineer and Software Developer focused on intelligent automation, computer vision, chatbots, and full-stack products.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="icon-button" aria-label={link.label}>
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {owner.name}. Built with Next.js, TypeScript, and Three.js.
      </div>
    </footer>
  );
}
