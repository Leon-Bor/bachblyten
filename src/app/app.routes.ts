import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { Festival2026Component } from './pages/festival-2026/festival-2026.component';
import { LineUpComponent } from './pages/line-up/line-up.component';
import { FaqComponent } from './pages/faq/faq.component';
import { AnfahrtComponent } from './pages/anfahrt/anfahrt.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { AboutComponent } from './pages/about/about.component';
import { MitMachenComponent } from './pages/mit-machen/mit-machen.component';
import { ImpressumComponent } from './pages/impressum/impressum.component';
import { KontaktComponent } from './pages/kontakt/kontakt.component';
import { DatenschutzComponent } from './pages/datenschutz/datenschutz.component';
import { SubscribedComponent } from './pages/subscribed/subscribed.component';
import { ConfirmEmailComponent } from './pages/confirm-email/confirm-email.component';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
    title: 'BACHBLYTEN® | Events & Partys in Norddeutschland',
    data: { background: 'sunrise' },
  },
  {
    path: '2026',
    component: Festival2026Component,
    title: 'Bachblyten Festival 2026 – Rückblick',
    data: { background: 'sunrise' },
  },
  // ponytail: Festival-Ticketshop 2026 ist zu, TicketsComponent bleibt für ein mögliches 2028 liegen
  { path: 'tickets', redirectTo: '', pathMatch: 'full' },
  {
    path: 'line-up',
    component: LineUpComponent,
    title: 'Line-up 2026 | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'faq',
    component: FaqComponent,
    title: 'FAQ 2026 | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'anfahrt',
    component: AnfahrtComponent,
    title: 'Anfahrt 2026 | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'gallery',
    component: GalleryComponent,
    title: 'Gallery | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About Us | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'mit-machen',
    component: MitMachenComponent,
    title: 'Mitmachen | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'impressum',
    component: ImpressumComponent,
    title: 'Impressum | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'kontakt',
    component: KontaktComponent,
    title: 'Kontakt | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'datenschutz',
    component: DatenschutzComponent,
    title: 'Datenschutz | Bachblyten Festival',
    data: { background: 'static' },
  },
  {
    path: 'subscribed',
    component: SubscribedComponent,
    title: 'Anmeldung bestätigt | Bachblyten Festival',
    data: { background: 'static', noindex: true },
  },
  {
    path: 'confirm-email',
    component: ConfirmEmailComponent,
    title: 'E-Mail bestätigen | Bachblyten Festival',
    data: { background: 'static', noindex: true },
  },
  // Legacy slugs from alten Google-Listings → auf neue Seiten leiten
  { path: 'ueber-das-festival', redirectTo: 'about', pathMatch: 'full' },
  { path: 'uber-das-festival', redirectTo: 'about', pathMatch: 'full' },
  { path: 'infos-und-hinweise', redirectTo: 'faq', pathMatch: 'full' },
  { path: 'programm', redirectTo: 'line-up', pathMatch: 'full' },
  { path: 'Programm', redirectTo: 'line-up', pathMatch: 'full' },
  { path: 'bachblyten-line-up-2025', redirectTo: 'line-up', pathMatch: 'full' },
  { path: 'anreise', redirectTo: 'anfahrt', pathMatch: 'full' },
  { path: 'imprint', redirectTo: 'impressum', pathMatch: 'full' },
  { path: 'projekte', redirectTo: 'about', pathMatch: 'full' },
  { path: 'Projekte', redirectTo: 'about', pathMatch: 'full' },
  { path: 'ein-letztes-mal-bachblyten', redirectTo: '', pathMatch: 'full' },
  { path: 'ein-letztes-mal-bachbl', redirectTo: '', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
