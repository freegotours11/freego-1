import {defineField, defineType} from 'sanity'
import {i18nGroups} from './groups'

export const aboutUs = defineType({
  name: 'aboutUs',
  title: 'About Us',
  type: 'document',
  groups: i18nGroups,
  fields: [
    defineField({name: 'benefits', title: 'Benefits', type: 'array', group: 'english', of: [{type: 'text'}], validation: (Rule) => Rule.required()}),
    defineField({name: 'benefits_ar', title: 'Benefits (Arabic)', type: 'array', group: 'arabic', of: [{type: 'text'}]}),
    defineField({name: 'insiderImages', title: 'Insider Images', type: 'array', group: 'general', of: [{type: 'image', options: {hotspot: true}}], validation: (Rule) => Rule.required(), description: 'Recommended: 600x600px, square format (1:1 ratio)'}),
    defineField({name: 'contactPhone', title: 'Contact Phone', type: 'string', group: 'general', validation: (Rule) => Rule.required()}),
  ],
  preview: {select: {title: 'contactPhone'}, prepare: () => ({title: 'About Us'})},
})