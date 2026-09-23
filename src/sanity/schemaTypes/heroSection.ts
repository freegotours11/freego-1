import {defineField, defineType} from 'sanity'
import {i18nGroups} from './groups'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  groups: i18nGroups,
  fields: [
    defineField({name: 'images', title: 'Hero Images', type: 'array', group: 'general', of: [{type: 'image', options: {hotspot: true}}], description: 'Recommended: 1920x1080px, landscape orientation (16:9 ratio)'}),
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'english', description: 'Small label above heading, e.g. "Your Journey Begins Here"'}),
    defineField({name: 'eyebrow_ar', title: 'Eyebrow (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'english', description: 'Main hero heading text'}),
    defineField({name: 'heading_ar', title: 'Heading (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'description', title: 'Description', type: 'text', group: 'english', description: 'Hero description paragraph'}),
    defineField({name: 'description_ar', title: 'Description (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'tagline', title: 'Tagline', type: 'string', group: 'english', description: 'Lower tagline below description'}),
    defineField({name: 'tagline_ar', title: 'Tagline (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'cta1Label', title: 'CTA Button 1 Label', type: 'string', group: 'english', description: 'e.g. "Discover Egypt"'}),
    defineField({name: 'cta1Label_ar', title: 'CTA Button 1 Label (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'cta1Link', title: 'CTA Button 1 Link', type: 'string', group: 'general', description: 'e.g. "#where-to-go" or a full URL'}),
    defineField({name: 'cta2Label', title: 'CTA Button 2 Label', type: 'string', group: 'english', description: 'e.g. "Plan Your Trip"'}),
    defineField({name: 'cta2Label_ar', title: 'CTA Button 2 Label (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'cta2Link', title: 'CTA Button 2 Link', type: 'string', group: 'general', description: 'e.g. "https://wa.me/201066109968"'}),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Hero Section'})},
})