import {defineField, defineType} from 'sanity'
import {i18nGroups} from './groups'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: i18nGroups,
  fields: [
    defineField({name: 'email', title: 'Email', type: 'string', group: 'general', description: 'Contact email address'}),
    defineField({name: 'phone', title: 'Phone', type: 'string', group: 'general', description: 'Contact phone number (e.g. +201066109968)'}),
    defineField({name: 'whatsappNumber', title: 'WhatsApp Number', type: 'string', group: 'general', description: 'WhatsApp number without + (e.g. 201066109968)'}),
    defineField({name: 'facebookUrl', title: 'Facebook URL', type: 'url', group: 'general'}),
    defineField({name: 'instagramUrl', title: 'Instagram URL', type: 'url', group: 'general'}),
    defineField({name: 'adImage', title: 'Ad Image', type: 'image', group: 'general', options: {hotspot: true}, description: 'Recommended: 380x240px. Image for the fixed side ad'}),
    defineField({name: 'adTitle', title: 'Ad Title', type: 'string', group: 'english', description: 'e.g. Aswan: Where History Flows'}),
    defineField({name: 'adTitle_ar', title: 'Ad Title (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'adDescription', title: 'Ad Description', type: 'text', group: 'english', description: 'Short promotional text for the ad'}),
    defineField({name: 'adDescription_ar', title: 'Ad Description (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'adCtaText', title: 'Ad Button Text', type: 'string', group: 'english', description: 'e.g. "Read More"'}),
    defineField({name: 'adCtaText_ar', title: 'Ad Button Text (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'adCtaLink', title: 'Ad Button Link', type: 'string', group: 'general', description: 'e.g. "/destinations/aswan" or a full URL'}),
    defineField({name: 'bannerImages', title: 'Banner Images', type: 'array', group: 'general', of: [{type: 'image', options: {hotspot: true}}], description: 'Recommended: 800x600px landscape. 5 images for the CTA banner grid'}),
    defineField({name: 'bannerHeading', title: 'Banner Heading', type: 'string', group: 'english', description: 'e.g. "Ready to Plan Your Egypt Trip?"'}),
    defineField({name: 'bannerHeading_ar', title: 'Banner Heading (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'bannerDescription', title: 'Banner Description', type: 'text', group: 'english', description: 'Short text below the banner heading'}),
    defineField({name: 'bannerDescription_ar', title: 'Banner Description (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'bannerCtaText', title: 'Banner Button Text', type: 'string', group: 'english', description: 'e.g. "Book Your Trip"'}),
    defineField({name: 'bannerCtaText_ar', title: 'Banner Button Text (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'bannerCtaLink', title: 'Banner Button Link', type: 'string', group: 'general', description: 'e.g. "https://wa.me/201066109968"'}),
  ],
  preview: {select: {title: 'email'}, prepare: () => ({title: 'Site Settings'})},
})