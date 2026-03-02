"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { CheckCircle, Heart, Sparkles, Star, UtensilsCrossed } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="largeSmall"
      background="none"
      cardStyle="gradient-mesh"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="AJB Polish Deli"
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Visit Us", id: "contact" },
          ]}
          button={{
            text: "Call Now",            href: "tel:(630)213-8313"}}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Authentic Polish Flavor in the Heart of Bartlett"
          description="Discover homemade soups, hand-rolled pierogis, fresh deli meats, and imported Polish treasures. A neighborhood gem serving traditional European cuisine with genuine warmth and premium ingredients."
          tag="Heritage Polish Deli"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Call (630) 213-8313", href: "tel:(630)213-8313" },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/delicious-ravioli-with-tomato-sauce-dill_2829-16648.jpg?_wi=1",              imageAlt: "Fresh homemade pierogis"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-adult-traveling-city_23-2149063316.jpg?_wi=1",              imageAlt: "Warm deli interior"},
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="Rated 4.7★ by 288 customers"
          ariaLabel="Hero section for AJB Polish Deli"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Our Story"
          tagIcon={Heart}
          tagAnimation="slide-up"
          title="A Neighborhood Gem with European Roots"
          description="AJB Polish Deli is a family-owned treasure bringing authentic Polish culinary traditions to Bartlett. We craft everything with care—from our rich, warming homemade soups to delicate hand-rolled pierogis. Every product reflects our commitment to quality ingredients, traditional recipes, and genuine community connection."
          metrics={[
            { value: "4.7★", title: "Customer Rated" },
            { value: "20+ Years", title: "Serving the Community" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-young-adult-traveling-city_23-2149063316.jpg?_wi=2"
          imageAlt="Warm and welcoming deli interior"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardTwentyThree
          tag="Menu Highlights"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="Culinary Treasures Worth Tasting"
          description="From comforting soups to gourmet deli selections, each item represents our passion for authentic Polish cuisine and imported European delicacies."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: "1",              title: "Homemade Soups",              tags: ["Daily Special", "Comfort Food"],
              imageSrc: "http://img.b2bpic.net/free-photo/green-pea-soup-bowl-rustic-wooden-table_123827-21432.jpg?_wi=1",              imageAlt: "Steaming bowl of homemade Polish soup"},
            {
              id: "2",              title: "Fresh Pierogis",              tags: ["Hand-Rolled", "Signature Item"],
              imageSrc: "http://img.b2bpic.net/free-photo/delicious-ravioli-with-tomato-sauce-dill_2829-16648.jpg?_wi=2",              imageAlt: "Freshly made pierogis with traditional fillings"},
            {
              id: "3",              title: "Kielbasa & Sausages",              tags: ["Premium Quality", "Imported"],
              imageSrc: "http://img.b2bpic.net/free-photo/juicy-fruit-lozenge-own-production-with-dried-fruits_7502-9294.jpg",              imageAlt: "Selection of authentic Polish kielbasa"},
            {
              id: "4",              title: "Deli Meats & Cheeses",              tags: ["European Selection", "Artisan"],
              imageSrc: "http://img.b2bpic.net/free-photo/different-products-table-cheese-bread_169016-2007.jpg?_wi=1",              imageAlt: "Fine selection of imported deli cheeses"},
          ]}
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardTwo
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          title="Loved by the Community"
          description="Real customers sharing their authentic experiences at AJB Polish Deli."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "Maria K.",              role: "Regular Customer",              testimonial: "The best pierogis in town! Homemade quality you can really taste. Staff is incredibly friendly and helpful.",              imageSrc: "http://img.b2bpic.net/free-photo/woman-films-vlog-praising-bio-local-shop_482257-81629.jpg",              imageAlt: "Happy customer at AJB Polish Deli"},
            {
              id: "2",              name: "John D.",              role: "Food Enthusiast",              testimonial: "Great little deli with an excellent selection of quality sausages and imported goods. Takes me back to Europe every time.",              imageSrc: "http://img.b2bpic.net/free-photo/young-happy-people-enjoying-while-preparing-dining-table-lunch-home-focus-is-african-american-woman_637285-3537.jpg",              imageAlt: "Family enjoying authentic Polish food"},
            {
              id: "3",              name: "Sofia M.",              role: "Local Resident",              testimonial: "Homemade soups and pierogis are hard to find these days. This is authentic, family-owned Polish cooking at its finest.",              imageSrc: "http://img.b2bpic.net/free-photo/cheese-different-vegetables_23-2147694279.jpg",              imageAlt: "Fresh, quality Polish ingredients"},
            {
              id: "4",              name: "Robert T.",              role: "Community Member",              testimonial: "Very nice and helpful staff. They know their products inside and out. This is exactly what a neighborhood deli should be.",              imageSrc: "http://img.b2bpic.net/free-photo/your-drink-please_1098-15707.jpg",              imageAlt: "Friendly deli staff providing excellent service"},
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          tag="Why Choose Us"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          title="Polish Tradition Meets Modern Quality"
          description="Every detail reflects our commitment to authenticity, quality, and community."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            {
              id: "1",              value: "100%",              title: "Homemade",              description: "All soups and pierogis made fresh daily with traditional recipes",              imageSrc: "http://img.b2bpic.net/free-photo/green-pea-soup-bowl-rustic-wooden-table_123827-21432.jpg?_wi=2",              imageAlt: "Homemade soups prepared fresh daily"},
            {
              id: "2",              value: "Premium",              title: "Imported Goods",              description: "Authentic European groceries and specialty items sourced directly",              imageSrc: "http://img.b2bpic.net/free-photo/different-products-table-cheese-bread_169016-2007.jpg?_wi=2",              imageAlt: "Premium imported European products"},
          ]}
        />
      </div>

      <div id="cta" data-section="cta">
        <FeatureCardTwentyThree
          title="Stop In Today and Taste the Tradition"
          description="Visit AJB Polish Deli and experience authentic Polish flavors in a warm, family-friendly atmosphere. We're open daily until 7 PM."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          buttons={[
            { text: "Call (630) 213-8313", href: "tel:(630)213-8313" },
            { text: "Get Directions", href: "https://maps.google.com/?q=879+Illinois+Route+59+Bartlett+IL+60103" },
          ]}
          buttonAnimation="slide-up"
          features={[]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Visit Us"
          description="Located in the heart of Bartlett at Brewster Creek Center. We're open daily and ready to serve you authentic Polish cuisine and groceries."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
          ]}
          textarea={{
            name: "message",            placeholder: "Questions about our menu or services?",            rows: 4,
            required: false,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/asian-couple-shopping-flowers-barcelona_657883-571.jpg"
          imageAlt="AJB Polish Deli storefront in Bartlett"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="AJB Polish Deli"
          copyrightText="© 2025 AJB Polish Deli. All rights reserved."
          columns={[
            {
              title: "Location & Hours",              items: [
                {
                  label: "879 Illinois Route 59, Bartlett, IL 60103",                  href: "https://maps.google.com/?q=879+Illinois+Route+59+Bartlett+IL+60103"},
                {
                  label: "Open Daily • Closes at 7 PM",                  href: "#"},
                {
                  label: "Call: (630) 213-8313",                  href: "tel:(630)213-8313"},
              ],
            },
            {
              title: "Quick Links",              items: [
                { label: "Menu", href: "#menu" },
                { label: "About Us", href: "#about" },
                { label: "Reviews", href: "#reviews" },
                { label: "Contact", href: "#contact" },
              ],
            },
            {
              title: "Services",              items: [
                { label: "Takeout Available", href: "#" },
                { label: "Deli Meats & Cheeses", href: "#menu" },
                { label: "Imported Groceries", href: "#menu" },
                { label: "Fresh Pierogis", href: "#menu" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
