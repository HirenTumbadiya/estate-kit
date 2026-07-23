import React from 'react';
import { Hero } from '@/features/home/components/Hero';
import { ModernSpaces } from '@/features/home/components/ModernSpaces';
import { DiscoverStats } from '@/features/home/components/DiscoverStats';
import { ApartmentList } from '@/features/apartments/components/ApartmentList';
import { ValuesSection } from '@/features/home/components/ValuesSection';
import { AvailabilityTable } from '@/features/apartments/components/AvailabilityTable';
import { TeamSection } from '@/features/team/components/TeamSection';
import { BlogSection } from '@/features/blog/components/BlogSection';
import { Testimonials } from '@/features/home/components/Testimonials';
import { RequestVisit } from '@/features/visit/components/RequestVisit';
import { Footer } from '@/features/home/components/Footer';

export default function Home() {
  return (
    <>
      {/* Target for accessibility skip-link */}
      <main id="main-content">
        <Hero />
        <ModernSpaces />
        <DiscoverStats />
        <ApartmentList />
        <ValuesSection />
        <AvailabilityTable />
        <TeamSection />
        <BlogSection />
        <Testimonials />
        <RequestVisit />
      </main>
      <Footer />
    </>
  );
}
