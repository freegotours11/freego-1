import {defineField, defineType} from 'sanity'

export const destination = defineType({
  name: 'destination',
  title: 'Destination',
  type: 'document',
  groups: [
    {name: 'english', title: 'English', default: true},
    {name: 'arabic', title: 'Arabic (عربي)'},
  ],
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'title_ar', title: 'Title (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'description_ar', title: 'Description (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}, validation: (Rule) => Rule.required(), description: 'Recommended: 1200x800px, landscape orientation (3:2 ratio)'}),
    defineField({name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first'}),
    defineField({name: 'showInHero', title: 'Show in Hero Carousel', type: 'boolean', description: 'Toggle to display this destination in the hero carousel'}),
    defineField({name: 'heroOrder', title: 'Hero Order', type: 'number', description: 'Order for hero carousel display (lower appears first)'}),
  ],
  orderings: [{name: 'orderAsc', title: 'Display Order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', media: 'image'}},
})