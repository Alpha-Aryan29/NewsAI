import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Newspaper, Home, Bookmark, Settings, User, RefreshCw, Languages, Moon, Sun, Grid2X2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTheme } from '@/context/ThemeContext';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

const Header = ({ onSearch }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  type Lang = 'en' | 'hi' | 'mr';
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('newsai-lang') as Lang) || 'en');
  useEffect(() => { 
    localStorage.setItem('newsai-lang', lang);
    window.dispatchEvent(new CustomEvent('newsai-lang-change', { detail: lang }));
  }, [lang]);

  const t = useMemo(() => {
    const dict: Record<Lang, Record<string, string>> = {
      en: { home: 'Home', about: 'About', how: 'How It Works', feed: 'My Feed', personalize: 'Personalize', searchPh: 'Search news...', trending: 'Trending Now', latest: 'Latest News', results: 'Search Results', articles: 'articles' },
      hi: { home: 'होम', about: 'परिचय', how: 'कैसे काम करता है', feed: 'मेरा फ़ीड', personalize: 'पर्सनलाइज़', searchPh: 'समाचार खोजें...', trending: 'ट्रेंडिंग', latest: 'ताज़ा समाचार', results: 'खोज परिणाम', articles: 'लेख' },
      mr: { home: 'मुख्यपृष्ठ', about: 'माहिती', how: 'कसे कार्य करते', feed: 'माझी फीड', personalize: 'वैयक्तिकृत', searchPh: 'बातम्या शोधा...', trending: 'ट्रेंडिंग', latest: 'ताज्या बातम्या', results: 'शोध निकाल', articles: 'लेख' },
    };
    return dict[lang];
  }, [lang]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Newspaper className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              NewsAI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="icon" aria-label="Home" onClick={() => navigate('/') }>
              <Home className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Bookmarks" onClick={() => navigate('/personalize') }>
              <Bookmark className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Categories" onClick={() => {
              const el = document.getElementById('news-feed');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <Grid2X2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Settings" onClick={() => navigate('/about')}>
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Profile" onClick={() => navigate('/personalize')}>
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Refresh" onClick={() => window.location.reload()}>
              <RefreshCw className="h-5 w-5" />
            </Button>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center max-w-sm flex-1 mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t.searchPh}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-2">
            <Select value={lang} onValueChange={(v: Lang) => setLang(v)}>
              <SelectTrigger aria-label="Language" className="w-[120px]">
                <Languages className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी</SelectItem>
                <SelectItem value="mr">मराठी</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/personalize">{t.personalize}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder={t.searchPh}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </form>
            <nav className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.home}
              </Link>
              <Link 
                to="/about" 
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.about}
              </Link>
              <Link 
                to="/how-it-works" 
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.how}
              </Link>
              <Link 
                to="/personalize" 
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.feed}
              </Link>
            </nav>
            <div className="flex items-center gap-2">
              <Select value={lang} onValueChange={(v: Lang) => setLang(v)}>
                <SelectTrigger aria-label="Language" className="w-full">
                  <Languages className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिन्दी</SelectItem>
                  <SelectItem value="mr">मराठी</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="w-12">
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
            <Button className="w-full mt-2" asChild>
              <Link to="/personalize">{t.personalize}</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
