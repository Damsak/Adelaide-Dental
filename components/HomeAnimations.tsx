'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HomeAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero: staggered entrance on load
      gsap.fromTo(
        '.hero-title',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo(
        '.hero-thumbs-row',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.35 }
      );
      gsap.fromTo(
        '.thumb-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1, delay: 0.45 }
      );
      gsap.fromTo(
        '.hero-cta-card',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.6 }
      );
      gsap.fromTo(
        '.hero-portrait',
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 }
      );

      // Approach cards: scroll-triggered stagger
      gsap.fromTo(
        '.approach-card',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: '.approach-grid', start: 'top 80%' },
        }
      );

      // Approach headline
      gsap.fromTo(
        '.approach-head',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.approach-head', start: 'top 85%' } }
      );

      // Featured dark band
      gsap.fromTo(
        '.featured-copy',
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.featured-section', start: 'top 75%' } }
      );
      gsap.fromTo(
        '.stat-card',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.featured-stack', start: 'top 80%' },
        }
      );

      // Split section
      gsap.fromTo(
        '.split-image',
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.split-section', start: 'top 80%' } }
      );
      gsap.fromTo(
        '.split-copy',
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1, scrollTrigger: { trigger: '.split-section', start: 'top 80%' } }
      );

      // Reviews
      gsap.fromTo(
        '.review-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: '.reviews-grid', start: 'top 82%' },
        }
      );

      // Coral callout
      gsap.fromTo(
        '.coral-callout',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.coral-callout', start: 'top 85%' } }
      );
    });

    return () => ctx.revert();
  }, []);

  return null;
}
