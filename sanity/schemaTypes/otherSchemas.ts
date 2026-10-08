export const authorType = {
  name: 'author',
  title: 'Author / Contributor',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'role', title: 'Role / Bio', type: 'string' },
    { name: 'avatar', title: 'Avatar Image', type: 'image', options: { hotspot: true } },
  ],
};

export const diningType = {
  name: 'diningExperience',
  title: 'Dining & Culinary',
  type: 'document',
  fields: [
    { name: 'title', title: 'Dining Venue / Experience Name', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'tagline', title: 'Tagline', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'cuisineType', title: 'Cuisine Type', type: 'string' },
    { name: 'hours', title: 'Operating Hours', type: 'string' },
    { name: 'atmosphere', title: 'Atmosphere / Setting', type: 'string' },
    { name: 'mainImage', title: 'Main Image', type: 'image', options: { hotspot: true } },
    { name: 'highlights', title: 'Signature Dishes / Highlights', type: 'array', of: [{ type: 'string' }] },
  ],
};

export const experienceType = {
  name: 'experience',
  title: 'Experiences & Activities',
  type: 'document',
  fields: [
    { name: 'title', title: 'Experience Title', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'duration', title: 'Duration (e.g. 3-4 Hours, Full Day)', type: 'string' },
    { name: 'suitableFor', title: 'Suitable For (Couples, Families, Solo)', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'mainImage', title: 'Main Image', type: 'image', options: { hotspot: true } },
    { name: 'highlights', title: 'Key Highlights', type: 'array', of: [{ type: 'string' }] },
  ],
};

export const facilityType = {
  name: 'facility',
  title: 'Facilities & Amenities',
  type: 'document',
  fields: [
    { name: 'name', title: 'Facility Name', type: 'string' },
    { name: 'description', title: 'Description', type: 'string' },
    { name: 'iconName', title: 'Lucide Icon Name', type: 'string' },
  ],
};

export const galleryType = {
  name: 'galleryImage',
  title: 'Gallery Image',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title / Caption', type: 'string' },
    { name: 'category', title: 'Category', type: 'string', options: {
      list: ['Rooms', 'Dining', 'Pool', 'Garden', 'Architecture', 'Experiences']
    }},
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    { name: 'alt', title: 'Alt Text', type: 'string' },
    { name: 'aspectRatio', title: 'Aspect Ratio', type: 'string', initialValue: 'landscape' },
  ],
};

export const faqType = {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    { name: 'question', title: 'Question', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'answer', title: 'Answer', type: 'text', validation: (Rule: any) => Rule.required() },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
};

export const testimonialType = {
  name: 'testimonial',
  title: 'Guest Reflections / Note',
  type: 'document',
  fields: [
    { name: 'quote', title: 'Guest Note', type: 'text' },
    { name: 'guestLocation', title: 'Guest Origin (e.g. Melbourne, Australia / Colombo)', type: 'string' },
    { name: 'guestType', title: 'Traveller Type (e.g. Couple, Solo Adventurer)', type: 'string' },
    { name: 'stayDuration', title: 'Length of Stay', type: 'string' },
  ],
};

export const hotelSettingsType = {
  name: 'hotelSettings',
  title: 'Hotel Brand Settings',
  type: 'document',
  fields: [
    { name: 'brandName', title: 'Hotel Name (Demo/Generic)', type: 'string' },
    { name: 'tagline', title: 'Brand Tagline', type: 'string' },
    { name: 'region', title: 'General Region (e.g. Southern Coast & Tropical Highlands, Sri Lanka)', type: 'string' },
    { name: 'contactEmail', title: 'Contact Email (Demo)', type: 'string' },
    { name: 'contactPhone', title: 'Contact Phone (Demo)', type: 'string' },
    { name: 'checkInTime', title: 'Check-In Time', type: 'string', initialValue: '14:00' },
    { name: 'checkOutTime', title: 'Check-Out Time', type: 'string', initialValue: '11:00' },
    { name: 'socialInstagram', title: 'Instagram Handle', type: 'string' },
    { name: 'socialFacebook', title: 'Facebook Handle', type: 'string' },
  ],
};

export const siteSettingsType = {
  name: 'siteSettings',
  title: 'Site Settings & SEO',
  type: 'document',
  fields: [
    { name: 'siteTitle', title: 'Global Site Title', type: 'string' },
    { name: 'siteDescription', title: 'Global Meta Description', type: 'text' },
    { name: 'canonicalDomain', title: 'Canonical Domain', type: 'url' },
    { name: 'ogImage', title: 'Default OG Share Image', type: 'image' },
  ],
};

export const navigationType = {
  name: 'navigation',
  title: 'Navigation Menu',
  type: 'document',
  fields: [
    {
      name: 'items',
      title: 'Navigation Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Label' },
            { name: 'href', type: 'string', title: 'Link Destination' },
          ],
        },
      ],
    },
  ],
};
