export class TranslationUtils {
  private static cache: Map<string, string> = new Map();

  static async translateText(text: string, targetLang: string): Promise<string> {
    if (targetLang === 'en') return text;
    
    const cacheKey = `${text}-${targetLang}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    try {
      // In a real implementation, you would use Google Translate API
      // For demo purposes, we'll use a simple mock translation
      const translations: Record<string, Record<string, string>> = {
        'hi': {
          'I want a Job': 'मुझे नौकरी चाहिए',
          'I want to Hire': 'मैं किराया देना चाहता हूं',
          'Employee': 'कर्मचारी',
          'Employer': 'नियोक्ता',
          'Name': 'नाम',
          'Phone': 'फोन',
          'Email': 'ईमेल',
          'Address': 'पता',
          'Register': 'पंजीकरण',
          'Skills': 'कौशल',
          'Apply': 'आवेदन करें',
          'Jobs Available': 'उपलब्ध नौकरियां',
          'Dashboard': 'डैशबोर्ड',
          'Profile': 'प्रोफाइल',
          'Logout': 'लॉग आउट'
        }
      };

      const translated = translations[targetLang]?.[text] || text;
      this.cache.set(cacheKey, translated);
      return translated;
    } catch (error) {
      console.error('Translation error:', error);
      return text;
    }
  }

  static async translateElement(element: HTMLElement, targetLang: string): Promise<void> {
    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    const textNodes: Text[] = [];
    let node;
    while (node = walker.nextNode()) {
      if (node.textContent?.trim()) {
        textNodes.push(node as Text);
      }
    }

    for (const textNode of textNodes) {
      if (textNode.textContent) {
        const translated = await this.translateText(textNode.textContent.trim(), targetLang);
        textNode.textContent = translated;
      }
    }
  }
}