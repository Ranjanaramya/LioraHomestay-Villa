export const blogPostType = {
  name: 'blogPost',
  title: 'Blog / Journal Post',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Article Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'excerpt',
      title: 'Short Excerpt',
      type: 'text',
      rows: 3,
      validation: (Rule: any) => Rule.max(200),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Travel', value: 'Travel' },
          { title: 'Food & Spices', value: 'Food' },
          { title: 'Culture & Heritage', value: 'Culture' },
          { title: 'Wellness', value: 'Wellness' },
          { title: 'Local Experiences', value: 'Experiences' },
          { title: 'Slow Living & Architecture', value: 'Living' },
        ],
      },
    },
    {
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Descriptive Alt Text',
          description: 'Required for SEO and accessibility (avoid generic names like "photo").',
        },
      ],
    },
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
    },
    {
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'readingTime',
      title: 'Reading Time (e.g. 5 min read)',
      type: 'string',
    },
    {
      name: 'seoTitle',
      title: 'SEO Meta Title (50-60 chars)',
      type: 'string',
      validation: (Rule: any) => Rule.max(65),
    },
    {
      name: 'seoDescription',
      title: 'SEO Meta Description (150-160 chars)',
      type: 'text',
      rows: 2,
      validation: (Rule: any) => Rule.max(165),
    },
    {
      name: 'content',
      title: 'Article Content (Portable Text)',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'URL Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
            },
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
          ],
        },
      ],
    },
    {
      name: 'relatedPosts',
      title: 'Related Posts',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'blogPost' }] }],
    },
    {
      name: 'externalLinks',
      title: 'Authoritative External Links (e.g. Sri Lanka Tourism, UNESCO)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Link Title' },
            { name: 'url', type: 'url', title: 'Target URL' },
          ],
        },
      ],
    },
  ],
};
