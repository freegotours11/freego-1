import {defineArrayMember, defineField, defineType} from 'sanity'
import {i18nGroups} from './groups'

const richText = [
  defineArrayMember({
    type: 'block',
    marks: {
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [{name: 'href', type: 'url', title: 'Link'}],
        },
      ],
    },
  }),
]

export const post = defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  groups: i18nGroups,
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'title_ar', title: 'Title (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3, group: 'english', description: 'Short summary shown on the blog listing and cards'}),
    defineField({name: 'excerpt_ar', title: 'Excerpt (Arabic)', type: 'text', rows: 3, group: 'arabic'}),
    defineField({name: 'body', title: 'Body', type: 'array', group: 'english', of: richText}),
    defineField({name: 'body_ar', title: 'Body (Arabic)', type: 'array', group: 'arabic', of: richText}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', group: 'general', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'coverImage', title: 'Cover Image', type: 'image', group: 'general', options: {hotspot: true}, description: 'Recommended: 1200x800px, landscape orientation (3:2 ratio)'}),
    defineField({name: 'author', title: 'Author', type: 'string', group: 'general', initialValue: 'FreeGo Team'}),
    defineField({name: 'publishedAt', title: 'Published At', type: 'datetime', group: 'general'}),
    defineField({name: 'tags', title: 'Tags', type: 'array', group: 'general', of: [{type: 'string'}], options: {layout: 'tags'}, description: 'Topics used to filter the blog (e.g. Aswan, Travel Tips, Culture)'}),
    defineField({name: 'relatedDestination', title: 'Related Destination', type: 'reference', group: 'general', to: [{type: 'destination'}], description: 'Optional — links the article to a destination page'}),
    defineField({name: 'featured', title: 'Featured', type: 'boolean', group: 'general', description: 'Highlight this article'}),
    defineField({name: 'order', title: 'Display Order', type: 'number', group: 'general', description: 'Lower numbers appear first (within the same date)'}),
  ],
  orderings: [{name: 'publishedAtDesc', title: 'Published Date, New', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', media: 'coverImage'}},
})