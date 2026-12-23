import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';
import { routes } from './app.routes';

describe('App', () => {
  let canonical: HTMLLinkElement;

  beforeEach(() => {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);
    TestBed.configureTestingModule({ imports: [App], providers: appConfig.providers });
  });

  afterEach(() => canonical.remove());

  for (const route of routes.filter((r) => r.component)) {
    it(`renders /${route.path} with its own title and canonical`, async () => {
      const fixture = TestBed.createComponent(App);
      await TestBed.inject(Router).navigateByUrl(`/${route.path}?utm=x#top`);
      fixture.detectChanges();

      expect(document.title).toBe(route.title as string);
      expect(canonical.getAttribute('href')).toBe(
        `https://bachblyten-festival.com/${route.path}`,
      );
      expect(fixture.nativeElement.querySelector('main section')).toBeTruthy();
      expect(
        fixture.nativeElement.querySelector('footer a[href="https://alphaevents.tech/de"]')?.rel,
      ).toBe('noopener');
    });
  }
});
