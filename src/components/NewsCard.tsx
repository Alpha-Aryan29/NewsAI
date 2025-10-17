import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Bookmark, BookmarkCheck, TrendingUp, Volume2, Square, Pause, Play, Gauge, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { NewsArticle, Category } from '@/data/newsData';
import { toast } from 'sonner';

interface NewsCardProps {
  article: NewsArticle;
  onSave?: (id: string) => void;
  isSaved?: boolean;
}

const categoryStyles: Record<Category, string> = {
  Politics: 'bg-category-politics/10 text-category-politics border-category-politics/20',
  Sports: 'bg-category-sports/10 text-category-sports border-category-sports/20',
  Technology: 'bg-category-technology/10 text-category-technology border-category-technology/20',
  Finance: 'bg-category-finance/10 text-category-finance border-category-finance/20',
  Business: 'bg-category-business/10 text-category-business border-category-business/20',
  Entertainment: 'bg-category-entertainment/10 text-category-entertainment border-category-entertainment/20',
  Health: 'bg-category-health/10 text-category-health border-category-health/20',
  Science: 'bg-category-science/10 text-category-science border-category-science/20',
};

const NewsCard = ({ article, onSave, isSaved = false }: NewsCardProps) => {
  const [saved, setSaved] = useState(isSaved);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState<number>(() => Number(localStorage.getItem('tts-rate')) || 1);
  const [volume, setVolume] = useState<number>(() => Number(localStorage.getItem('tts-volume')) || 1);
  const [voiceUri, setVoiceUri] = useState<string | undefined>(() => localStorage.getItem('tts-voice') || undefined);
  const [progress, setProgress] = useState(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(article.id);
    toast.success(saved ? 'Removed from saved articles' : 'Article saved for later!');
  };

  useEffect(() => {
    const loadVoices = () => {
      const vs = window.speechSynthesis.getVoices();
      setVoices(vs);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  useEffect(() => { localStorage.setItem('tts-rate', String(rate)); }, [rate]);
  useEffect(() => { localStorage.setItem('tts-volume', String(volume)); }, [volume]);
  useEffect(() => { if (voiceUri) localStorage.setItem('tts-voice', voiceUri); }, [voiceUri]);

  const selectedVoice = useMemo(() => voices.find(v => v.voiceURI === voiceUri) || voices.find(v => v.default), [voices, voiceUri]);

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    setProgress(0);
    utteranceRef.current = null;
  };

  const speak = (resumeFromIndex?: number) => {
    if (!('speechSynthesis' in window)) {
      toast.error('Text-to-Speech not supported in this browser.');
      return;
    }
    stopSpeaking();
    const text = article.summary;
    const startIndex = Math.max(0, Math.min(resumeFromIndex ?? 0, text.length - 1));
    const utter = new SpeechSynthesisUtterance(startIndex ? text.slice(startIndex) : text);
    utter.rate = rate;
    utter.volume = volume;
    if (selectedVoice) utter.voice = selectedVoice;
    utter.onstart = () => { setIsSpeaking(true); setIsPaused(false); };
    utter.onend = () => { setIsSpeaking(false); setIsPaused(false); setProgress(100); };
    utter.onboundary = (ev: SpeechSynthesisEvent) => {
      const charIndexLocal = (ev as any).charIndex ?? 0;
      const charIndex = startIndex + charIndexLocal;
      const total = text.length || 1;
      setProgress(Math.min(100, Math.round((charIndex / total) * 100)));
      (utteranceRef as any).currentCharIndex = charIndex; // track globally
    };
    utteranceRef.current = utter;
    window.speechSynthesis.speak(utter);
  };

  const togglePause = () => {
    if (!isSpeaking) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  // Apply live changes by restarting from approximate current index
  useEffect(() => {
    if (isSpeaking && !isPaused && utteranceRef.current) {
      const currentIndex = (utteranceRef as any).currentCharIndex as number | undefined;
      stopSpeaking();
      speak(currentIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate, volume, voiceUri]);

  return (
    <Card className={`group overflow-hidden transition-all duration-300 hover:shadow-card-hover animate-fade-in bg-gradient-card ${isSpeaking ? 'ring-2 ring-primary' : ''}`}>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={categoryStyles[article.category]}>
              {article.category}
            </Badge>
            {article.trending && (
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSave}
            className="shrink-0"
          >
            {saved ? (
              <BookmarkCheck className="h-4 w-4 fill-primary text-primary" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        <h3 className="text-xl font-semibold leading-tight group-hover:text-primary transition-colors">
          {article.title}
        </h3>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-muted-foreground leading-relaxed">
          {article.summary}
        </p>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-medium text-foreground">{article.source}</span>
            <span>•</span>
            <span>{article.timestamp}</span>
          </div>
        </div>

        <div className="mt-2 space-y-3">
          <div className="flex items-center gap-2">
            {!isSpeaking ? (
              <Button variant="secondary" size="sm" onClick={speak} aria-label="Listen">
                <Volume2 className="h-4 w-4 mr-2" /> Listen
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="destructive" size="sm" onClick={stopSpeaking} aria-label="Stop">
                  <Square className="h-4 w-4 mr-2" /> Stop
                </Button>
                <Button variant="outline" size="sm" onClick={togglePause} aria-label={isPaused ? 'Resume' : 'Pause'}>
                  {isPaused ? <Play className="h-4 w-4 mr-2" /> : <Pause className="h-4 w-4 mr-2" />} {isPaused ? 'Resume' : 'Pause'}
                </Button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Gauge className="h-4 w-4" />
            <span className="w-20">Speed</span>
            <input aria-label="Playback speed" type="range" min={0.5} max={2} step={0.25} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="flex-1" />
            <span className="w-10 text-right">{rate.toFixed(2)}x</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Volume2 className="h-4 w-4" />
            <span className="w-20">Volume</span>
            <input aria-label="Volume" type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="flex-1" />
            <span className="w-10 text-right">{Math.round(volume * 100)}%</span>
          </div>
          {voices.length > 0 && (
            <div className="flex items-center gap-3 text-sm">
              <Settings2 className="h-4 w-4" />
              <span className="w-20">Voice</span>
              <select aria-label="Voice selection" className="flex-1 bg-background border rounded px-2 py-1" value={voiceUri || ''} onChange={(e) => setVoiceUri(e.target.value || undefined)}>
                {voices.map(v => (
                  <option key={v.voiceURI} value={v.voiceURI}>{v.name} {v.lang ? `(${v.lang})` : ''}</option>
                ))}
              </select>
            </div>
          )}
          <div className="h-2 w-full bg-muted rounded overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          variant="outline" 
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          onClick={() => {
            const url = article.url;
            if (!url || typeof url !== 'string') {
              toast.error('Article link is unavailable.');
              return;
            }
            try {
              const opened = window.open(url, '_blank', 'noopener,noreferrer');
              if (!opened) {
                // Popup blocked, show user-friendly message
                toast.error('Please allow popups for this site to open articles in new tabs.');
              }
            } catch (error) {
              toast.error('Unable to open article. Please try again.');
            }
          }}
          aria-disabled={!article.url}
          title={article.url ? article.url : 'No link available'}
        >
          Read Full Article
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default NewsCard;
