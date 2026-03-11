/**
 * ============================================================
 *  SUDHA DRIVING SCHOOL - SITE CONFIGURATION
 * ============================================================
 *  Edit this file to update contact details, social links,
 *  business info, and other site-wide settings.
 *  After editing, just save the file and refresh / redeploy.
 * ============================================================
 */

const SITE_CONFIG = {
  /* ── Business Details ──────────────────────────────────── */
  businessName: "Sudha Driving School",
  tagline: "Best Driving School in Kumbakonam",
  description:
    "Learn driving from certified professionals at Sudha Driving School, Kumbakonam. LMV, HMV, Two Wheeler training with highest pass rate.",
  foundedYear: 2005,

  /* ── Contact Information ───────────────────────────────── */
  phone: "+91-9876543210", // Primary phone number
  phoneDisplay: "+91 98765 43210", // Display format
  whatsapp: "919876543210", // WhatsApp number (country code, no +)
  email: "info@sudhadrivingschool.com",

  /* ── Address ───────────────────────────────────────────── */
  address: {
    line1: "123, Main Road",
    line2: "Near Bus Stand",
    city: "Kumbakonam",
    state: "Tamil Nadu",
    pincode: "612001",
    country: "India",
  },

  /* ── Google Maps ───────────────────────────────────────── */
  // Replace with your actual Google Maps embed URL
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.123456!2d79.3881!3d10.9617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKumbakonam!5e0!3m2!1sen!2sin!4v1234567890",
  googleMapsLink: "https://maps.google.com/?q=Sudha+Driving+School+Kumbakonam",

  /* ── Social Media ──────────────────────────────────────── */
  social: {
    facebook: "https://facebook.com/sudhadrivingschool",
    instagram: "https://instagram.com/sudhadrivingschool",
    youtube: "https://youtube.com/@sudhadrivingschool",
    google: "https://g.page/sudhadrivingschool", // Google Business profile
  },

  /* ── Working Hours ─────────────────────────────────────── */
  hours: {
    weekdays: "6:00 AM – 8:00 PM",
    saturday: "6:00 AM – 6:00 PM",
    sunday: "Closed",
  },

  /* ── Stats (Student Success Counters) ──────────────────── */
  stats: {
    studentsTrainedTarget: 5000,
    yearsExperienceTarget: 20,
    passRateTarget: 98,
    vehiclesTarget: 15,
  },

  /* ── Google Reviews ────────────────────────────────────── */
  googleReviewsLink: "https://g.page/sudhadrivingschool/review",
  averageRating: 4.8,
  totalReviews: 320,

  /* ── Website URL (update after deployment) ─────────────── */
  siteUrl: "https://sudhadrivingschool.com",

  /* ── Image Folders ─────────────────────────────────────── */
  // Place your photos inside these folders:
  //   images/gallery/   → gallery page photos
  //   images/vehicles/  → vehicle photos
  //   images/training/  → training / classroom photos
  //   images/hero/      → hero banner images
};

/* ── Make config globally available ─────────────────────── */
if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
