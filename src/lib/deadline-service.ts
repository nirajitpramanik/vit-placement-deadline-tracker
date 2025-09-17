export interface DeadlineData {
  company: string;
  deadline: string;
  unsure: boolean;
}

export interface ProcessedDeadline {
  company: string;
  deadline: Date;
  unsure: boolean;
  isPast: boolean;
  timeRemaining?: string;
}

const API_BASE_URL = 'https://script.google.com/macros/s/AKfycbwFi82k-996QK4vi94GRiS4ogEdpZ_jJUVpLVS9phMifEtk9hrmMXE8g1-vZbjjqKtNKw/exec';
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || 'Welcome123';
const API_URL = `${API_BASE_URL}?key=${API_KEY}`;

export class DeadlineService {
  private data: ProcessedDeadline[] = [];
  private lastFetch: Date | null = null;
  private fetchInterval: NodeJS.Timeout | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.startPeriodicFetch();
    }
  }

  async fetchDeadlines(): Promise<DeadlineData[]> {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: DeadlineData[] = await response.json();
      this.lastFetch = new Date();
      return data;
    } catch (error) {
      console.error('Error fetching deadlines:', error);
      throw error;
    }
  }

  extractCompanyName(fullText: string): string {
    // Remove common prefixes and suffixes, clean up the company name
    let cleaned = fullText
      .replace(/^(Update:|Urgent\s*:|​)+/gi, '')
      .replace(/Registration.*$/i, '')
      .replace(/Super Dream.*$/i, '')
      .replace(/Dream.*$/i, '')
      .replace(/Internship.*$/i, '')
      .replace(/Placement.*$/i, '')
      .replace(/- 2026 Batch.*$/i, '')
      .replace(/2026 Batch.*$/i, '')
      .replace(/\s*:\s*$/, '')
      .replace(/\s*-\s*$/, '')
      .replace(/^\s*​+/, '') // Remove invisible characters
      .trim();

    // Extract the main company name (usually the first part before any descriptive text)
    const parts = cleaned.split(/(?:\s*:\s*|\s*-\s*)/);
    return parts[0].trim() || cleaned;
  }

  processDeadlines(rawData: DeadlineData[]): {
    upcoming: ProcessedDeadline[];
    past: ProcessedDeadline[];
  } {
    const now = new Date();
    
    const processed: ProcessedDeadline[] = rawData.map(item => {
      const deadline = new Date(item.deadline);
      // Both sure and unsure deadlines are categorized by their actual date
      const isPast = deadline < now;
      
      return {
        company: this.extractCompanyName(item.company),
        deadline,
        unsure: item.unsure,
        isPast,
        timeRemaining: isPast || item.unsure ? undefined : this.getTimeRemaining(deadline)
      };
    });

    // Remove duplicates based on company name
    const unique = processed.filter((item, index, self) => 
      index === self.findIndex(t => t.company === item.company)
    );

    // Sort upcoming: by date, mixing sure and unsure deadlines chronologically
    const upcoming = unique
      .filter(item => !item.isPast)
      .sort((a, b) => a.deadline.getTime() - b.deadline.getTime());

    // Sort past: by date (most recent first), mixing sure and unsure deadlines chronologically
    const past = unique
      .filter(item => item.isPast)
      .sort((a, b) => b.deadline.getTime() - a.deadline.getTime());

    return { upcoming, past };
  }

  private getTimeRemaining(deadline: Date): string {
    const now = new Date();
    const diff = deadline.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  }

  startPeriodicFetch() {
    // Fetch immediately
    this.fetchAndProcess();
    
    // Then fetch every 10 minutes
    this.fetchInterval = setInterval(() => {
      this.fetchAndProcess();
    }, 10 * 60 * 1000);
  }

  private async fetchAndProcess() {
    try {
      const rawData = await this.fetchDeadlines();
      const processed = this.processDeadlines(rawData);
      this.data = [...processed.upcoming, ...processed.past];
      
      // Trigger a custom event to notify components of data update
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('deadlinesUpdated', { 
          detail: processed 
        }));
      }
    } catch (error) {
      console.error('Failed to fetch and process deadlines:', error);
    }
  }

  getProcessedData() {
    const upcoming = this.data.filter(item => !item.isPast);
    const past = this.data.filter(item => item.isPast);
    return { upcoming, past };
  }

  stopPeriodicFetch() {
    if (this.fetchInterval) {
      clearInterval(this.fetchInterval);
      this.fetchInterval = null;
    }
  }
}

export const deadlineService = new DeadlineService();