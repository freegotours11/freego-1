import type {StructureResolver} from 'sanity/structure'

// المستندات المفردة (singletons) اللي ليها مستند واحد بس
const SINGLETONS = [
  {id: 'siteSettings', title: 'Site Settings'},
  {id: 'heroSection', title: 'Hero Section'},
  {id: 'aboutUs', title: 'About Us'},
]

const SINGLETON_IDS = SINGLETONS.map((s) => s.id)

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...SINGLETONS.map((s) =>
        S.listItem()
          .title(s.title)
          .id(s.id)
          .child(
            S.document()
              .schemaType(s.id)
              .documentId(s.id)
              .title(s.title),
          ),
      ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !SINGLETON_IDS.includes(item.getId() as string),
      ),
    ])