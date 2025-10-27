import { RichTextEditor } from '@/components/rich-text-editor';
import { ThemeToggle } from '@/components/theme-toggle';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 w-full bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="LinkedIn Post Formatter Logo" 
              width={40} 
              height={40}
              className="rounded-lg"
            />
            <span className="text-2xl font-semibold font-headline">LinkedIn Post Formatter</span>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 sm:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <RichTextEditor />
        </div>
      </main>
    </div>
  );
}
