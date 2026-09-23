import type {StructureResolver} from 'sanity/structure'

const singletons = [
  {id: 'siteSettings', type: 'siteSettings', title: 'Site Settings', icon: '⚙️'},
  {id: 'heroSection', type: 'heroSection', title: 'Hero Section', icon: '🖼️'},
  {id: 'aboutUs', type: 'aboutUs', title: 'About Us', icon: 'ℹ️'},
]

const collections = [
  {type: 'package', title: 'Packages'},
  {type: 'destination', title: 'Destinations'},
  {type: 'category', title: 'Categories'},
  {type: 'post', title: 'Posts'},
  {type: 'partner', title: 'Partners'},
  {type: 'testimonial', title: 'Testimonials'},
  {type: 'insiderPick', title: 'Insider Picks'},
  {type: 'discoverItem', title: 'Discover Items'},
]

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...singletons.map((s) =>
        S.listItem()
          .title(s.title)
          .id(s.id)
          .child(S.document().schemaType(s.type).documentId(s.id).title(s.title)),
      ),
      S.divider(),
      ...collections.map((c) =>
        S.listItem()
          .title(c.title)
          .child(S.documentTypeList(c.type).title(c.title)),
      ),
    ])