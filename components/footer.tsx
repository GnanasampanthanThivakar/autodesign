import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4">
          <span className="font-heading font-bold text-2xl tracking-tight">
            AutoDesign<span className="text-brand-primary">AI</span>
          </span>
          <p className="font-body text-sm text-gray-500 max-w-xs">
            The first Generative UI platform that turns ideas into production-ready designs.
          </p>
        </div>
        
        <div>
          <h4 className="font-heading font-bold mb-4 text-gray-900">Product</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Features</Link></li>
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Pricing</Link></li>
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Showcase</Link></li>
          </ul>
        </div>

        <div>
           <h4 className="font-heading font-bold mb-4 text-gray-900">Company</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link href="#" className="hover:text-brand-primary transition-colors">About</Link></li>
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Blog</Link></li>
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Careers</Link></li>
          </ul>
        </div>

        <div>
           <h4 className="font-heading font-bold mb-4 text-gray-900">Legal</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-brand-primary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} AutoDesign AI. All rights reserved.
      </div>
    </footer>
  );
}
