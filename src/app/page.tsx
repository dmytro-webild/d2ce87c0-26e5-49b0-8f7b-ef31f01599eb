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
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="StyleVogue"
      button={{
        text: "Shop Now",
        href: "#products",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="StyleVogue"
      description="Experience unparalleled comfort and style with our premium collection of hand-tailored shirts and versatile trousers."
      buttons={[
        {
          text: "Shop Our Collection",
          href: "#products",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/blonde-girl-with-short-blonde-hair-poses-white-suit-by-ladder_8353-5468.jpg"
      mediaAnimation="slide-up"
      imageAlt="elegant clothing fashion model studio"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Crafted for Excellence"
      description={[
        "At StyleVogue, we believe that clothing is an extension of character. We use the finest materials to ensure durability, comfort, and unmatched elegance in every stitch.",
        "Our design process focuses on modern silhouettes that never go out of style, providing you with a wardrobe that is both versatile and sophisticated for any occasion.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Premium Fabrics",
          author: "Selection",
          description: "We source only 100% natural cotton and premium blends for maximum comfort and longevity.",
          tags: [
            "Cotton",
            "Durability",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-white-texture-baby-blanket_169016-36180.jpg",
          imageAlt: "premium fabric texture detail",
        },
        {
          id: "f2",
          title: "Tailored Precision",
          author: "Fit",
          description: "Every garment is cut and stitched to meet rigorous quality standards for a perfect modern fit.",
          tags: [
            "Tailoring",
            "Quality",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/hands-creating-clothes-close-up_23-2149007421.jpg",
          imageAlt: "modern clothing manufacturing process",
        },
        {
          id: "f3",
          title: "Sustainable Practices",
          author: "Process",
          description: "We are committed to ethical production, minimizing waste while ensuring fair treatment for all.",
          tags: [
            "Ethical",
            "Sustainable",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-economy-concept_23-2148547914.jpg",
          imageAlt: "sustainable fashion branding eco",
        },
      ]}
      title="Why Choose StyleVogue?"
      description="Discover the qualities that set our clothing store apart from the rest, from material sourcing to final fit."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic White Shirt",
          price: "$89.00",
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-hipster-unbuttoning-rolling-up-second-sleeve-his-casual-faded-blue-denim-shirt-with-white-walls_346278-938.jpg",
          imageAlt: "white cotton classic dress shirt",
        },
        {
          id: "p2",
          name: "Navy Tailored Trouser",
          price: "$129.00",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-leaning-metal-pole_23-2148289229.jpg",
          imageAlt: "dark blue tailored trousers formal",
        },
        {
          id: "p3",
          name: "Slim Fit Linen Shirt",
          price: "$95.00",
          imageSrc: "http://img.b2bpic.net/free-photo/two-young-beautiful-smiling-hipster-female-trendy-summer-clothessexy-carefree-women-posing-street-near-white-wall-hat-positive-pure-models-having-fun-sunset_158538-24235.jpg",
          imageAlt: "slim fit linen dress shirt",
        },
        {
          id: "p4",
          name: "Grey Chino Pants",
          price: "$110.00",
          imageSrc: "http://img.b2bpic.net/free-photo/man-grey-coat-beige-trousers-sits-stone-footsteps_8353-1157.jpg",
          imageAlt: "light grey chinos slim fit",
        },
        {
          id: "p5",
          name: "Black Formal Shirt",
          price: "$99.00",
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-sexy-handsome-model-man-casual-cloth-lifestyle-street-glasses_158538-14657.jpg",
          imageAlt: "premium black long sleeve shirt",
        },
        {
          id: "p6",
          name: "Classic Chino Trousers",
          price: "$105.00",
          imageSrc: "http://img.b2bpic.net/free-photo/view-beige-tone-colored-pants_23-2150773385.jpg",
          imageAlt: "navy classic chino trousers",
        },
      ]}
      title="Our Latest Collection"
      description="Browse our curated selection of formal and casual wear designed for the modern individual."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Ahmed Hassan",
          role: "Architect",
          company: "UrbanDesign",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-having-happy-excited-smile-while-standing-fashionable-summer-clothes-enjoying-sale-prices-shopping-city-mall-style-fashion-consumerism-purchase-concept_273609-820.jpg",
          imageAlt: "happy customer wearing shirt",
        },
        {
          id: "t2",
          name: "Sarah Khalil",
          role: "Manager",
          company: "GrowthFirm",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-standing-office-by-window_1303-26998.jpg",
          imageAlt: "confident man stylish pants",
        },
        {
          id: "t3",
          name: "Youssef Ali",
          role: "Designer",
          company: "CreativeLab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081913.jpg",
          imageAlt: "elegant customer fashion shoot",
        },
        {
          id: "t4",
          name: "Maha Saeed",
          role: "Entrepreneur",
          company: "StartupsHub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-having-online-meeting_23-2149116356.jpg",
          imageAlt: "cheerful guy trendy clothing",
        },
        {
          id: "t5",
          name: "Khaled Omar",
          role: "Consultant",
          company: "BizSolution",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-woman-casual-summer-clothes_158538-10412.jpg",
          imageAlt: "satisfied customer looking great",
        },
      ]}
      kpiItems={[
        {
          value: "10k+",
          label: "Orders Fulfilled",
        },
        {
          value: "4.9/5",
          label: "Average Rating",
        },
        {
          value: "95%",
          label: "Returning Clients",
        },
      ]}
      title="Customer Success"
      description="See why our customers trust us for their formal and daily wear needs."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "FashionDaily",
        "UrbanWear",
        "StyleTrends",
        "ModernLuxe",
        "CityChic",
        "EliteApparel",
        "TrendSetters",
      ]}
      title="Trusted by Industry Leaders"
      description="Our clothing is worn by professionals and fashion-forward individuals across the globe."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is your return policy?",
          content: "We offer a 30-day return policy for all items in original condition.",
        },
        {
          id: "q2",
          title: "How do I find my size?",
          content: "Our website features a detailed size guide to help you choose the perfect fit.",
        },
        {
          id: "q3",
          title: "Do you ship internationally?",
          content: "Yes, we ship our premium collection to over 50 countries worldwide.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Need more information? Here are some answers to commonly asked questions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Have Questions?"
      description="Our team is here to assist you with any inquiries about our products or your order."
      buttons={[
        {
          text: "Contact Support",
          href: "mailto:support@stylevogue.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/unfocused-background-with-woman-clothing-store_1258-4.jpg"
      logoText="StyleVogue"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Mission",
              href: "#about",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Returns",
              href: "#faq",
            },
          ],
        },
      ]}
      imageAlt="elegant clothing store interior"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
