export type Category = 
  | 'Politics' 
  | 'Sports' 
  | 'Technology' 
  | 'Finance' 
  | 'Business' 
  | 'Entertainment' 
  | 'Health' 
  | 'Science';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: Category;
  source: string;
  timestamp: string;
  url: string;
  imageUrl?: string;
  trending?: boolean;
}

export const mockNewsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'New Climate Agreement Reached at Global Summit',
    summary: 'World leaders finalized a landmark climate agreement committing to reduce carbon emissions by 50% by 2030. The accord includes binding commitments from major economies and establishes a $200B fund for renewable energy development.',
    category: 'Politics',
    source: 'Reuters',
    timestamp: '2 hours ago',
    url: 'https://www.reuters.com/world/',
    trending: true,
  },
  {
    id: '2',
    title: 'Tech Giant Unveils Revolutionary AI Chip',
    summary: 'Leading semiconductor company announced a breakthrough AI processor that delivers 10x performance improvement while consuming 40% less power. The chip uses novel architecture optimized for large language models and could transform data center operations.',
    category: 'Technology',
    source: 'TechCrunch',
    timestamp: '4 hours ago',
    url: 'https://techcrunch.com/',
    trending: true,
  },
  {
    id: '3',
    title: 'Stock Markets Hit Record Highs Amid Economic Optimism',
    summary: 'Major stock indices reached all-time highs following positive economic data and strong corporate earnings. The S&P 500 gained 2.3% while tech-heavy Nasdaq surged 3.1%, driven by investor confidence in sustained growth.',
    category: 'Finance',
    source: 'Bloomberg',
    timestamp: '1 hour ago',
    url: 'https://www.bloomberg.com/markets',
  },
  {
    id: '4',
    title: 'Championship Team Secures Victory in Overtime Thriller',
    summary: 'The defending champions clinched a dramatic 112-110 victory in double overtime, with their star player scoring 45 points. The win extends their winning streak to 12 games and solidifies their playoff position.',
    category: 'Sports',
    source: 'ESPN',
    timestamp: '3 hours ago',
    url: 'https://www.espn.com/',
  },
  {
    id: '5',
    title: 'Breakthrough Cancer Treatment Shows Promise in Clinical Trials',
    summary: 'A novel immunotherapy treatment demonstrated 78% success rate in phase 3 trials for aggressive melanoma. Researchers report minimal side effects and potential applications for other cancer types, marking significant progress in oncology.',
    category: 'Health',
    source: 'Medical News Today',
    timestamp: '5 hours ago',
    url: 'https://www.medicalnewstoday.com/',
    trending: true,
  },
  {
    id: '6',
    title: 'Scientists Discover Earth-Like Planet in Habitable Zone',
    summary: 'Astronomers identified a potentially habitable exoplanet orbiting a nearby star just 40 light-years away. The planet, similar in size to Earth, lies within the habitable zone and shows signs of water vapor in its atmosphere.',
    category: 'Science',
    source: 'Nature',
    timestamp: '7 hours ago',
    url: 'https://www.nature.com/',
  },
  {
    id: '7',
    title: 'Major Studio Announces Billion-Dollar Film Franchise',
    summary: 'Entertainment giant revealed plans for a new cinematic universe spanning 10 films over the next decade. The project secured top-tier talent and aims to rival existing superhero franchises with an estimated $2B total budget.',
    category: 'Entertainment',
    source: 'Variety',
    timestamp: '6 hours ago',
    url: 'https://variety.com/',
  },
  {
    id: '8',
    title: 'E-Commerce Leader Expands into Healthcare Services',
    summary: 'The retail giant announced acquisition of telehealth platform and plans to offer prescription delivery services nationwide. The $3.9B deal represents major expansion beyond traditional e-commerce into healthcare sector.',
    category: 'Business',
    source: 'Wall Street Journal',
    timestamp: '8 hours ago',
    url: 'https://www.wsj.com/',
  },
  {
    id: '9',
    title: 'Election Results Show Shift in Political Landscape',
    summary: 'Recent midterm elections resulted in significant changes to congressional composition. Key battleground states flipped, reflecting voter priorities on economic policy and climate action, potentially reshaping legislative agenda.',
    category: 'Politics',
    source: 'Associated Press',
    timestamp: '9 hours ago',
    url: 'https://apnews.com/',
  },
  {
    id: '10',
    title: 'Quantum Computing Milestone Achieved by Research Team',
    summary: 'Scientists demonstrated quantum advantage with 1000-qubit processor solving complex optimization problems in minutes versus years for classical computers. The achievement brings practical quantum computing applications closer to reality.',
    category: 'Technology',
    source: 'MIT Technology Review',
    timestamp: '5 hours ago',
    url: 'https://www.technologyreview.com/',
  },
  {
    id: '11',
    title: 'Cryptocurrency Market Surges Following Regulatory Clarity',
    summary: 'Digital assets rallied sharply after regulators announced comprehensive framework for crypto oversight. Bitcoin rose 15% while major altcoins gained 20-30%, signaling renewed investor confidence in regulated crypto markets.',
    category: 'Finance',
    source: 'CoinDesk',
    timestamp: '4 hours ago',
    url: 'https://www.coindesk.com/',
  },
  {
    id: '12',
    title: 'Olympic Athlete Breaks World Record in Historic Performance',
    summary: 'Track star shattered 20-year-old world record in 100m sprint with time of 9.52 seconds. The performance came at international championships and establishes new benchmark ahead of upcoming Olympic Games.',
    category: 'Sports',
    timestamp: '10 hours ago',
    source: 'Olympic Channel',
    url: 'https://olympics.com/',
  },
];

export const categoryColors: Record<Category, string> = {
  Politics: 'category-politics',
  Sports: 'category-sports',
  Technology: 'category-technology',
  Finance: 'category-finance',
  Business: 'category-business',
  Entertainment: 'category-entertainment',
  Health: 'category-health',
  Science: 'category-science',
};
