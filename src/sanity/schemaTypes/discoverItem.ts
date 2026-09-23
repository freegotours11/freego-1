import {defineField, defineType} from 'sanity'

export const discoverItem = defineType({
  name: 'discoverItem',
  title: 'Discover Item',
  type: 'document',
  groups: [
    {name: 'english', title: 'English', default: true},
    {name: 'arabic', title: 'Arabic (عربي)'},
  ],
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'title_ar', title: 'Title (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'description', title: 'Description', type: 'text', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'description_ar', title: 'Description (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}, validation: (Rule) => Rule.required(), description: 'Recommended: 800x600px, landscape orientation (4:3 ratio)'}),
    defineField({name: 'href', title: 'Link', type: 'string', description: "URL or route (e.g., '#', '/destination')"}),
    defineField({name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first'}),
  ],
  orderings: [{name: 'orderAsc', title: 'Display Order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', media: 'image'}},
})