import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CustomElementLoaderService {
  private loadedScripts = new Map<string, Promise<void>>();

  loadCustomElement(scriptUrl: string): Promise<void> {
    if (this.loadedScripts.has(scriptUrl)) {
      return this.loadedScripts.get(scriptUrl)!;
    }

    const promise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = scriptUrl;
      script.type = 'text/javascript';
      script.onload = () => {
        console.log(`Custom element loaded from: ${scriptUrl}`);
        resolve();
      };
      script.onerror = (error) => {
        console.error(`Error loading script: ${scriptUrl}`, error);
        reject(error);
      };
      document.body.appendChild(script);
    });

    this.loadedScripts.set(scriptUrl, promise);
    return promise;
  }

  async loadMultipleCustomElements(scriptUrls: string[]): Promise<void> {
    await Promise.all(scriptUrls.map(url => this.loadCustomElement(url)));
  }
}

