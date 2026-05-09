import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">Habesha <span className="text-primary">Kitchen</span></div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Authentic Ethiopian cuisine, slow-roasted coffee, and warm hospitality — served the way it has been for generations.
          </p>
        </div>
        <div className="text-sm space-y-2">
          <div className="font-medium mb-2">Visit</div>
          <p className="flex items-start gap-2 text-muted-foreground"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> Bole Road, Addis Ababa</p>
          <p className="flex items-start gap-2 text-muted-foreground"><Phone className="h-4 w-4 mt-0.5 text-primary" /> +251 911 234 567</p>
          <p className="flex items-start gap-2 text-muted-foreground"><Mail className="h-4 w-4 mt-0.5 text-primary" /> hello@habeshakitchen.et</p>
        </div>
        <div className="text-sm space-y-2">
          <div className="font-medium mb-2">Explore</div>
          <Link to="/menu" className="block text-muted-foreground hover:text-foreground">Menu</Link>
          <Link to="/reservations" className="block text-muted-foreground hover:text-foreground">Reservations</Link>
          <Link to="/events" className="block text-muted-foreground hover:text-foreground">Private Events</Link>
          <Link to="/contact" className="block text-muted-foreground hover:text-foreground">Contact</Link>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Habesha Kitchen. All rights reserved.</span>
          <div className="flex gap-3">
            <Instagram className="h-4 w-4" />
            <Facebook className="h-4 w-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
