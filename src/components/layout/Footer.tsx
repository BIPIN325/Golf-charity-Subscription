import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-slate-950 py-12 text-slate-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
               <span className="text-xl font-bold tracking-tight text-white">Impact<span className="text-gold">Draw</span></span>
            </Link>
            <p className="text-sm max-w-sm">
              Automated monthly draws, performance tracking, and charitable giving rolled into one premium subscription. Play for yourself, give to others.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/charities" className="hover:text-white transition-colors">Charities</Link></li>
              <li><Link href="/draws" className="hover:text-white transition-colors">How it Works</Link></li>
              <li><Link href="/subscribe" className="hover:text-white transition-colors">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} ImpactDraw. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Sample project for Digital Heroes Selection Process.</p>
        </div>
      </div>
    </footer>
  );
}
