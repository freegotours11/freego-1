import {defineField, defineType} from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  groups: [
    {name: 'english', title: 'English', default: true},
    {name: 'arabic', title: 'Arabic (عربي)'},
  ],
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'name_ar', title: 'Name (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'content', title: 'Content', type: 'text', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'content_ar', title: 'Content (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'rating', title: 'Rating', type: 'number', validation: (Rule) => Rule.required().min(1).max(5), description: 'Rating from 1 to 5'}),
    defineField({name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first'}),
  ],
  orderings: [{name: 'orderAsc', title: 'Display Order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'content'}},
})