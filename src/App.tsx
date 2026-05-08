/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { Bakeboard } from './components/Bakeboard';
import { BrandStory } from './components/BrandStory';
import { SignatureProducts } from './components/SignatureProducts';
import { Craftsmanship } from './components/Craftsmanship';
import { Categories } from './components/Categories';
import { BestSellers } from './components/BestSellers';
import { Testimonials } from './components/Testimonials';
import { ChefSection } from './components/ChefSection';
import { Values } from './components/Values';
import { Gallery } from './components/Gallery';
import { Faq } from './components/Faq';
import { OrderCta } from './components/OrderCta';
import { Location } from './components/Location';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased text-bakery-body bg-bakery-bg selection:bg-bakery-warm selection:text-white">
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Bakeboard />
        <BrandStory />
        <SignatureProducts />
        <Craftsmanship />
        <Categories />
        <BestSellers />
        <Testimonials />
        <ChefSection />
        <Values />
        <Gallery />
        <Faq />
        <OrderCta />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
