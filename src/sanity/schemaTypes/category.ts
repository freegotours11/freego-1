import {defineField, defineType} from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  groups: [
    {name: 'english', title: 'English', default: true},
    {name: 'arabic', title: 'Arabic (عربي)'},
  ],
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'title_ar', title: 'Title (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', group: 'english', description: 'Category description shown on the category page'}),
    defineField({name: 'description_ar', title: 'Description (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}, description: 'Recommended: 1200x800px landscape. Used as hero image on category page (optional)'}),
    defineField({name: 'showInHero', title: 'Show in Hero Carousel', type: 'boolean', description: 'Toggle to display this category in the hero carousel'}),
    defineField({name: 'heroOrder', title: 'Hero Order', type: 'number', description: 'Order for hero carousel display (lower appears first)'}),
    defineField({name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first'}),
  ],
  orderings: [{name: 'orderAsc', title: 'Display Order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', media: 'image'}},
})