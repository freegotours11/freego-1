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

export const packageType = defineType({
  name: 'package',
  title: 'Package',
  type: 'document',
  groups: i18nGroups,
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'english', validation: (Rule) => Rule.required()}),
    defineField({name: 'title_ar', title: 'Title (Arabic)', type: 'string', group: 'arabic'}),
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}, validation: (Rule) => Rule.required()}),
    defineField({name: 'excerpt', title: 'Excerpt', type: 'text', group: 'english', description: 'Short description for cards and previews (1-2 sentences)'}),
    defineField({name: 'excerpt_ar', title: 'Excerpt (Arabic)', type: 'text', group: 'arabic'}),
    defineField({name: 'description', title: 'Full Description', type: 'array', group: 'english', of: richText, description: 'Rich text description shown on the package detail page'}),
    defineField({name: 'description_ar', title: 'Full Description (Arabic)', type: 'array', group: 'arabic', of: richText}),
    defineField({name: 'image', title: 'Image', type: 'image', group: 'general', options: {hotspot: true}, validation: (Rule) => Rule.required(), description: 'Recommended: 800x600px, landscape orientation (4:3 ratio)'}),
    defineField({name: 'price', title: 'Price', type: 'string', group: 'general', description: 'e.g. "From $299"'}),
    defineField({name: 'duration', title: 'Duration', type: 'string', group: 'general', description: 'e.g. "1 Day", "Evening", "7 Days"'}),
    defineField({name: 'departure', title: 'Departure', type: 'string', group: 'general', description: 'e.g. "From Cairo"'}),
    defineField({name: 'priceFrom', title: 'Price From (number)', type: 'number', group: 'general', description: 'Numeric starting price in USD. Used for price filtering & sorting.'}),
    defineField({name: 'durationDays', title: 'Duration (days, number)', type: 'number', group: 'general', description: 'Whole number of days. Used for the duration filter buckets & sorting.'}),
    defineField({
      name: 'tourType',
      title: 'Tour Type',
      type: 'string',
      group: 'general',
      options: {
        layout: 'radio',
        list: [
          {title: 'Travel Package', value: 'package'},
          {title: 'Multi-Day Tour', value: 'multiDay'},
          {title: 'Day Trip', value: 'dayTrip'},
          {title: 'Shore Excursion', value: 'shoreExcursion'},
        ],
      },
      description: 'Used for the Trip Type filter on listing pages.',
    }),
    defineField({
      name: 'groupSize',
      title: 'Group Size',
      type: 'string',
      group: 'general',
      options: {
        layout: 'radio',
        list: [
          {title: 'Private', value: 'private'},
          {title: 'Small Group', value: 'smallGroup'},
        ],
      },
      description: 'Used for the Group Size filter on listing pages.',
    }),
    defineField({name: 'citiesCount', title: 'Number of Cities', type: 'number', group: 'general', description: 'Optional. Shows as "N Cities" in the facts bar.'}),
    defineField({name: 'rating', title: 'Rating (0–5)', type: 'number', group: 'general', validation: (Rule) => Rule.min(0).max(5)}),
    defineField({name: 'reviewsCount', title: 'Reviews Count', type: 'number', group: 'general'}),
    defineField({name: 'gallery', title: 'Gallery', type: 'array', group: 'general', of: [{type: 'image', options: {hotspot: true}}], description: 'Additional photos shown in the detail-page gallery.'}),
    defineField({name: 'highlights', title: 'Highlights', type: 'array', group: 'english', of: [{type: 'string'}], description: 'Short bullet highlights shown in the Overview section.'}),
    defineField({name: 'highlights_ar', title: 'Highlights (Arabic)', type: 'array', group: 'arabic', of: [{type: 'string'}]}),
    defineField({name: 'included', title: "What's Included", type: 'array', group: 'english', of: [{type: 'string'}]}),
    defineField({name: 'included_ar', title: "What's Included (Arabic)", type: 'array', group: 'arabic', of: [{type: 'string'}]}),
    defineField({name: 'excluded', title: "What's Excluded", type: 'array', group: 'english', of: [{type: 'string'}]}),
    defineField({name: 'excluded_ar', title: "What's Excluded (Arabic)", type: 'array', group: 'arabic', of: [{type: 'string'}]}),
    defineField({
      name: 'itinerary',
      title: 'Itinerary (day by day)',
      type: 'array',
      group: 'english',
      of: [
        defineArrayMember({
          name: 'itineraryDay',
          title: 'Itinerary Day',
          type: 'object',
          fields: [
            {name: 'day', title: 'Day', type: 'number'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'overnight', title: 'Overnight', type: 'string'},
            {name: 'meals', title: 'Meals', type: 'string'},
          ],
        }),
      ],
    }),
    defineField({
      name: 'itinerary_ar',
      title: 'Itinerary (Arabic)',
      type: 'array',
      group: 'arabic',
      of: [
        defineArrayMember({
          name: 'itineraryDayAr',
          title: 'Itinerary Day Ar',
          type: 'object',
          fields: [
            {name: 'day', title: 'Day', type: 'number'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'overnight', title: 'Overnight', type: 'string'},
            {name: 'meals', title: 'Meals', type: 'string'},
          ],
        }),
      ],
    }),
    defineField({name: 'destination', title: 'Destination', type: 'reference', group: 'general', to: [{type: 'destination'}]}),
    defineField({name: 'category', title: 'Category', type: 'reference', group: 'general', to: [{type: 'category'}]}),
    defineField({name: 'isBestSeller', title: 'Best Seller', type: 'boolean', group: 'general', initialValue: false}),
    defineField({name: 'isInsiderPick', title: 'Insider Pick', type: 'boolean', group: 'general', initialValue: false}),
    defineField({name: 'order', title: 'Display Order', type: 'number', group: 'general', description: 'Lower numbers appear first'}),
  ],
  orderings: [{name: 'orderAsc', title: 'Display Order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'price', media: 'image'}},
})