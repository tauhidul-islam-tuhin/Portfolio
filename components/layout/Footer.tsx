'use client';
import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-card py-12 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2">
            <a href="/" className="text-xl font-bold font-heading text-white tracking-tight flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">ST</span>
              </div>
              Tauhid.M
            </a>
            <p className="text-muted-foreground text-sm max-w-sm">
              High-converting Google & Meta Ads strategies for international businesses. 
              We transform advertising budgets into measurable revenue.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="/#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="/#results" className="hover:text-primary transition-colors">Case Studies</a></li>
              <li><a href="/blog" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/services/google-ads-management" className="hover:text-primary transition-colors">Google Ads Management</a></li>
              <li><a href="/services/meta-ads-campaigns" className="hover:text-primary transition-colors">Meta Ads Campaigns</a></li>
              <li><a href="/services/tracking-analytics" className="hover:text-primary transition-colors">Tracking &amp; Analytics</a></li>
              <li><a href="/services/conversion-rate-optimization" className="hover:text-primary transition-colors">Conversion Rate Optimization</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-primary transition-colors">Terms &amp; Conditions</a></li>
              <li><a href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Tauhid.M. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <a href="mailto:tauhidadexpert@gmail.com" className="hover:text-white transition-colors">tauhidadexpert@gmail.com</a>
            <a href="https://wa.me/8801791997966" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
            <a href="https://www.facebook.com/mdtauhidulislamtuhinn" target="_blank" rel="me noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
            <a href="https://www.linkedin.com/in/mdtauhidulislamtuhin/" target="_blank" rel="me noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://maps.app.goo.gl/zSZntDwCBsDPUmBFA" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Maps</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
