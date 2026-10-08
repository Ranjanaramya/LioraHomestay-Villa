export const roomType = {
  name: 'room',
  title: 'Rooms & Suites',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Room Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'tagline',
      title: 'Short Tagline',
      type: 'string',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Ocean Pavilion', value: 'ocean-pavilion' },
          { title: 'Garden Suite', value: 'garden-suite' },
          { title: 'Forest Villa', value: 'forest-villa' },
          { title: 'Penthouse', value: 'penthouse' },
        ],
      },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Descriptive alt text for SEO and accessibility.',
        },
      ],
    },
    {
      name: 'gallery',
      title: 'Room Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
        },
      ],
    },
    {
      name: 'roomSize',
      title: 'Room Size (sqm / sqft)',
      type: 'string',
    },
    {
      name: 'guestCapacity',
      title: 'Guest Capacity',
      type: 'number',
    },
    {
      name: 'bedConfiguration',
      title: 'Bed Configuration',
      type: 'string',
    },
    {
      name: 'viewType',
      title: 'View Type',
      type: 'string',
    },
    {
      name: 'basePriceNight',
      title: 'Base Price per Night (USD)',
      type: 'number',
    },
    {
      name: 'amenities',
      title: 'Amenities',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'features',
      title: 'Key Architectural Highlights',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'isAvailable',
      title: 'Is Available for Booking',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
    },
  ],
};
