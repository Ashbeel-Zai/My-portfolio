"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// Social media icons as SVG components
const GithubIcon = ({ className = "" }) => (
  <svg
    className={cn("h-5 w-5", className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = ({ className = "" }) => (
  <svg
    className={cn("h-5 w-5", className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ className = "" }) => (
  <svg
    className={cn("h-5 w-5", className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = ({ className = "" }) => (
  <svg
    className={cn("h-5 w-5", className)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

type SocialLink = {
  name: string;
  href: string;
  icon: React.ReactNode;
  isExternal?: boolean;
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialLinks: SocialLink[] = [
    {
      name: 'GitHub',
      href: 'https://github.com/yourusername',
      icon: <GithubIcon className="group-hover:scale-110 transition-transform" />,
      isExternal: true,
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/yourusername',
      icon: <TwitterIcon className="group-hover:scale-110 transition-transform" />,
      isExternal: true,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/yourusername',
      icon: <LinkedinIcon className="group-hover:scale-110 transition-transform" />,
      isExternal: true,
    },
    {
      name: 'Email',
      href: 'mailto:your.email@example.com',
      icon: <MailIcon className="group-hover:scale-110 transition-transform" />,
      isExternal: false,
    },
  ];

  return (
    <motion.footer 
      className="border-t border-border/40 bg-background/95 py-8 sm:py-10 relative overflow-hidden"
      role="contentinfo"
      aria-label="Footer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start md:gap-0">
          {/* Left section - Branding */}
          <motion.div 
            className="text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/" className="inline-block">
              <h2 className="text-lg font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent sm:text-xl">
                Portfolio
              </h2>
            </Link>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Creating beautiful and functional web experiences with modern technologies.
            </p>
            <p className="mt-3 text-xs text-muted-foreground/80">
              &copy; {currentYear} All rights reserved.
            </p>
          </motion.div>

          {/* Right section - Social Links */}
          <motion.div 
            className="flex flex-col items-center md:items-end space-y-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-sm font-medium text-foreground">Connect with me</h3>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {socialLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (index * 0.05) }}
                  whileHover={{ y: -3 }}
                >
                  <Link
                    href={link.href}
                    target={link.isExternal ? "_blank" : "_self"}
                    rel={link.isExternal ? "noopener noreferrer" : undefined}
                    className={cn(
                      "group inline-flex items-center justify-center",
                      "h-10 w-10 sm:h-11 sm:w-11 rounded-full",
                      "bg-accent/10 text-foreground/70 hover:bg-accent/20 hover:text-foreground",
                      "transition-all duration-200 ease-out",
                      "shadow-sm hover:shadow-md"
                    )}
                    aria-label={`${link.name} (opens in ${link.isExternal ? 'new tab' : 'same tab'})`}
                  >
                    {link.icon}
                    <span className="sr-only">{link.name}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-10 pt-6 border-t border-border/20 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-xs text-muted-foreground">
            Built with <span className="text-foreground/80">Next.js</span>, <span className="text-foreground/80">TypeScript</span>, and <span className="text-foreground/80">Tailwind CSS</span>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}