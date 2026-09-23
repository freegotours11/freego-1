import {type SchemaTypeDefinition} from 'sanity'

import {siteSettings} from './siteSettings'
import {heroSection} from './heroSection'
import {aboutUs} from './aboutUs'
import {packageType} from './packageType'
import {destination} from './destination'
import {category} from './category'
import {post} from './post'
import {partner} from './partner'
import {testimonial} from './testimonial'
import {insiderPick} from './insiderPick'
import {discoverItem} from './discoverItem'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [
    siteSettings,
    heroSection,
    aboutUs,
    packageType,
    destination,
    category,
    post,
    partner,
    testimonial,
    insiderPick,
    discoverItem,
  ],
}