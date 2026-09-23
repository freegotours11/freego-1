import {defineField, defineType} from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  groups: [
    {name: 'english', title: 'English', default: true},
    {name: 'arabic', title: 'Arabic (عربي)'},
  ],
  fields: [
    defineField({name: 'description', title: 'Description', type: 'string', group: 'english', validation: (Rule) => Rule.required(), description: "Partner name (e.g., 'JATA', 'NTA')"}),
    defineField({name: 'description_ar', title: 'Description (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}, validation: (Rule) => Rule.required(), description: 'Recommended: 200x80px, logo format, PNG with transparency preferred'}),
    defineField({name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first'}),
  ],
  orderings: [{name: 'orderAsc', title: 'Display Order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'description', media: 'image'}},
})