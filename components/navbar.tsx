import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
           <span className="font-heading font-medium text-2xl tracking-tighter text-gray-700">
            AutoDesign
            <span className="text-brand-primary text-4xl leading-3 relative top-1">.</span> 
          </span>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {["Features", "How it Works", "Pricing"].map((item) => (
            <Link 
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 px-2 hidden sm:block">
            Sign in
          </Link>
          <Button variant="primary" size="md" className="rounded-full px-6 h-10 font-medium">
            Get Started
          </Button>
        </div>

      </div>
    </nav>
  );
}
