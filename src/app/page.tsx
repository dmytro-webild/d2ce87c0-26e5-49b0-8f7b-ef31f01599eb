"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Products", id: "products" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="StyleVogue"
      button={{ text: "Shop Now", href: "#products" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{ variant: "canvas-reveal" }}
      logoText="StyleVogue"
      description="Experience refined sophistication with our premium collection of hand-tailored shirts and versatile trousers, designed for a tranquil aesthetic."
      buttons={[
        { text: "Shop Our Collection", href: "#products" },
        { text: "Learn More", href: "#about" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/blonde-girl-with-short-blonde-hair-poses-white-suit-by-ladder_8353-5468.jpg"
      mediaAnimation="blur-reveal"
      imageAlt="elegant clothing fashion model studio"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Crafted for Excellence"
      description={[
        "At StyleVogue, we believe in the harmony of character and cloth. Our designs are inspired by the calm precision of modern architecture, utilizing natural materials that breathe and move with you.",        "Our process focuses on subtle silhouettes that provide timeless elegance, ensuring your wardrobe remains a source of effortless confidence in every season."]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="blur-reveal"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",          title: "Organic Textiles",          author: "Natural Source",          description: "Sourced for longevity and soft touch, our materials provide a calm, breathable experience throughout your day.",          tags: ["Cotton", "Sustainable"],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-white-texture-baby-blanket_169016-36180.jpg",          imageAlt: "premium fabric texture detail"},
        {
          id: "f2",          title: "Tailored Precision",          author: "Expert Fit",          description: "Precise cuts meet modern aesthetics, ensuring a fit that feels personalized and intentional.",          tags: ["Tailoring", "Modern"],
          imageSrc: "http://img.b2bpic.net/free-photo/hands-creating-clothes-close-up_23-2149007421.jpg",          imageAlt: "modern clothing manufacturing process"},
        {
          id: "f3",          title: "Quiet Sustainability",          author: "Responsible",          description: "We prioritize ethical production cycles, minimizing impact while delivering high-quality garments.",          tags: ["Ethical", "Clean"],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-economy-concept_23-2148547914.jpg",          imageAlt: "sustainable fashion branding eco"},
      ]}
      title="Why Choose StyleVogue?"
      description="Discover the balanced qualities that set our collection apart, from refined material sourcing to meticulous finishing touches."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="blur-reveal"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",          name: "Classic White Shirt",          price: "$89.00",          imageSrc: "http://img.b2bpic.net/free-photo/bearded-hipster-unbuttoning-rolling-up-second-sleeve-his-casual-faded-blue-denim-shirt-with-white-walls_346278-938.jpg",          imageAlt: "white cotton classic dress shirt"},
        {
          id: "p2",          name: "Navy Tailored Trouser",          price: "$129.00",          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-leaning-metal-pole_23-2148289229.jpg",          imageAlt: "dark blue tailored trousers formal"},
        {
          id: "p3",          name: "Slim Fit Linen Shirt",          price: "$95.00",          imageSrc: "http://img.b2bpic.net/free-photo/two-young-beautiful-smiling-hipster-female-trendy-summer-clothessexy-carefree-women-posing-street-near-white-wall-hat-positive-pure-models-having-fun-sunset_158538-24235.jpg",          imageAlt: "slim fit linen dress shirt"},
      ]}
      title="Latest Collection"
      description="A curation of timeless pieces for the minimalist wardrobe."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",          name: "Ahmed Hassan",          role: "Architect",          company: "UrbanDesign",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-having-happy-excited-smile-while-standing-fashionable-summer-clothes-enjoying-sale-prices-shopping-city-mall-style-fashion-consumerism-purchase-concept_273609-820.jpg"},
        {
          id: "t2",          name: "Sarah Khalil",          role: "Manager",          company: "GrowthFirm",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-standing-office-by-window_1303-26998.jpg"},
        {
          id: "t3",          name: "Youssef Ali",          role: "Designer",          company: "CreativeLab",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081913.jpg"},
      ]}
      kpiItems={[
        { value: "10k+", label: "Orders Fulfilled" },
        { value: "4.9/5", label: "Average Rating" },
        { value: "95%", label: "Returning Clients" },
      ]}
      title="Customer Perspectives"
      description="Hear from our community about why they choose StyleVogue for their refined needs."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={["FashionDaily", "UrbanWear", "StyleTrends", "ModernLuxe", "CityChic"]}
      title="Global Community"
      description="Trusted by fashion-forward professionals worldwide."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",          title: "Return Policy",          content: "We provide a seamless 30-day return process for all items in original condition."},
        {
          id: "q2",          title: "Sizing Guide",          content: "Explore our detailed measurements online to ensure a perfect, comfortable fit."},
      ]}
      title="Common Inquiries"
      description="Questions addressed with care and clarity."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{ variant: "sparkles-gradient" }}
      tag="Contact Us"
      title="Stay Connected"
      description="We are here to support your journey. Get in touch for guidance, feedback, or any inquiries."
      buttons={[
        { text: "Contact Support", href: "mailto:support@stylevogue.com" },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/unfocused-background-with-woman-clothing-store_1258-4.jpg"
      logoText="StyleVogue"
      columns={[
        { title: "Company", items: [{ label: "About", href: "#about" }] },
        { title: "Support", items: [{ label: "Help", href: "#faq" }] },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
