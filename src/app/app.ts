import { Component, DOCUMENT, OnDestroy, inject, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { NavComponent } from './components/nav/nav.component';
import { FooterComponent } from './components/footer/footer.component';
import { BackgroundComponent } from './components/background/background.component';
import { NewsletterModalComponent } from './components/newsletter-modal/newsletter-modal.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    NavComponent,
    FooterComponent,
    BackgroundComponent,
    NewsletterModalComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnDestroy {
  protected readonly backgroundMode = signal<'sunrise' | 'static'>('static');
  protected readonly currentPath = signal<string>('/');
  protected readonly showCookieBanner = signal<boolean>(false);

  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly routerSub: Subscription;

  constructor(private readonly router: Router, private readonly route: ActivatedRoute) {
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.currentPath.set(this.router.url.split(/[?#]/)[0] || '/');
        const deepest = this.getDeepestChild(this.route);
        const mode = deepest?.snapshot.data['background'] === 'sunrise' ? 'sunrise' : 'static';
        this.backgroundMode.set(mode);
        this.updateSeoTags(deepest.snapshot);
      });

    // Beim Prerendern kein Banner ins statische HTML schreiben, sonst blitzt es trotz Zustimmung auf
    if (typeof window === 'undefined') return;

    // Minimal cookie notice: only show if no consent stored
    try {
      const consent = localStorage.getItem('bb-cookie-consent');
      this.showCookieBanner.set(!consent);
    } catch {
      // ignore access errors (e.g., privacy mode)
      this.showCookieBanner.set(true);
    }
  }

  ngOnDestroy(): void {
    this.routerSub.unsubscribe();
  }

  private getDeepestChild(route: ActivatedRoute): ActivatedRoute {
    let current = route;
    while (current.firstChild) {
      current = current.firstChild;
    }
    return current;
  }

  /** index.html beschreibt die Startseite – ohne eigene Canonical würde Google Unterseiten verwerfen. */
  private updateSeoTags(route: ActivatedRouteSnapshot): void {
    const url = `https://bachblyten-festival.com${this.currentPath()}`;
    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:title', content: route.title ?? '' });
    this.meta.updateTag({ name: 'robots', content: route.data['noindex'] ? 'noindex' : 'all' });
  }

  protected acceptCookies(): void {
    try {
      localStorage.setItem('bb-cookie-consent', 'accepted');
    } catch {
      /* ignore */
    }
    this.showCookieBanner.set(false);
  }
}
