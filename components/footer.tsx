import Link from "next/link"
import { Mail, Instagram, Twitter, Linkedin, Facebook, Send } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-6">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded-lg p-2 w-12 h-12 flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">LB</span>
              </div>
              <span className="font-semibold text-lg">Langeek</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              LanGeek is a language learning platform that makes your learning process faster and easier.
            </p>
            <Link
              href="mailto:info@langeek.co"
              className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>info@langeek.co</span>
            </Link>
          </div>

          {/* Quick Access */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Quick access</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-foreground hover:text-primary transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Vocabulary */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Vocabulary</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/vocabulary/level-based" className="text-foreground hover:text-primary transition-colors">
                  Level-based
                </Link>
              </li>
              <li>
                <Link href="/vocabulary/slangs" className="text-foreground hover:text-primary transition-colors">
                  slangs
                </Link>
              </li>
              <li>
                <Link href="/vocabulary/topic-based" className="text-foreground hover:text-primary transition-colors">
                  Topic-based
                </Link>
              </li>
              <li>
                <Link href="/vocabulary/tests" className="text-foreground hover:text-primary transition-colors">
                  Proficiency Tests
                </Link>
              </li>
              <li>
                <Link href="/vocabulary" className="text-foreground hover:text-primary transition-colors">
                  See more ...
                </Link>
              </li>
            </ul>
          </div>

          {/* Expressions */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Expressions</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/expressions/collocations" className="text-foreground hover:text-primary transition-colors">
                  collocations
                </Link>
              </li>
              <li>
                <Link
                  href="/expressions/phrasal-verbs"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Phrasal Verbs
                </Link>
              </li>
              <li>
                <Link href="/expressions/proverbs" className="text-foreground hover:text-primary transition-colors">
                  proverbs
                </Link>
              </li>
              <li>
                <Link href="/expressions/idioms" className="text-foreground hover:text-primary transition-colors">
                  Idioms
                </Link>
              </li>
              <li>
                <Link href="/expressions" className="text-foreground hover:text-primary transition-colors">
                  See more ...
                </Link>
              </li>
            </ul>
          </div>

          {/* Grammar */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Grammar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/grammar/pronouns" className="text-foreground hover:text-primary transition-colors">
                  Pronouns
                </Link>
              </li>
              <li>
                <Link href="/grammar/tenses" className="text-foreground hover:text-primary transition-colors">
                  Tenses
                </Link>
              </li>
              <li>
                <Link href="/grammar/modals" className="text-foreground hover:text-primary transition-colors">
                  Modals and Se...
                </Link>
              </li>
              <li>
                <Link href="/grammar/verbs" className="text-foreground hover:text-primary transition-colors">
                  Verbs and Voic...
                </Link>
              </li>
              <li>
                <Link href="/grammar" className="text-foreground hover:text-primary transition-colors">
                  See more ...
                </Link>
              </li>
            </ul>
          </div>

          {/* Pronunciation */}
          <div>
            <h3 className="font-semibold text-primary mb-4">Pronunciation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/pronunciation/alphabet" className="text-foreground hover:text-primary transition-colors">
                  English Alphabet
                </Link>
              </li>
              <li>
                <Link href="/pronunciation/multigr" className="text-foreground hover:text-primary transition-colors">
                  English Multigr...
                </Link>
              </li>
              <li>
                <Link href="/pronunciation/vowels" className="text-foreground hover:text-primary transition-colors">
                  Vowels
                </Link>
              </li>
              <li>
                <Link href="/pronunciation/consonants" className="text-foreground hover:text-primary transition-colors">
                  Consonants
                </Link>
              </li>
              <li>
                <Link href="/pronunciation" className="text-foreground hover:text-primary transition-colors">
                  See more ...
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1 text-center md:text-left">
              <span>Copyright © 2020 Langeek Inc. | All Rights Reserved. |</span>
              <Link href="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
              <span>|</span>
              <Link href="/terms" className="hover:underline">
                Terms of Service
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              <Link
                href="https://instagram.com"
                target="_blank"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href="https://telegram.org"
                target="_blank"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Send className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
