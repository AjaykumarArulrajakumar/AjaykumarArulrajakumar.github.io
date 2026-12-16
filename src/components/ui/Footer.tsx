import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="sec bg-navy-deep text-cream/85">
      <div className="content wrap flex flex-wrap items-center justify-between gap-4 py-8 text-[13px]">
        <span>© 2026 {profile.full}</span>
        <a href="#top" className="hover:text-cream">
          Back to top
        </a>
        <span>Built with Next.js, React Three Fiber and GSAP | Hosted on GitHub Pages</span>
      </div>
    </footer>
  );
}
