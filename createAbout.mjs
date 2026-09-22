import { createClient } from '@sanity/client';

const client = createClient({
  projectId: 'a21213jm',  // هتلاقيه في sanity.config.ts أو manage.sanity.io
  dataset: 'production',         // اسم الـ dataset
  token: 'skjeuWczVCsxkMkFUDjeDQWF90tBRXOZcRrzAjYo8chuSiIEpTFaxC7ohD2ZYyWnE0JUTmkx8ye2LZ4aFnJPhxGVWGX7ScEsigRIAHU2kMIJj6p3aDegwW2vRiEa7l7IPRsSlWGeYMXkvWn69WAX5hpRbGcfnoTYU1r1DiJkKOGRyp3LpWWV',       // الـ Token اللي خدته من manage.sanity.io
  apiVersion: '2023-01-01',
  useCdn: false,
});

async function createAbout() {
  try {
    const res = await client.createIfNotExists({
      _id: 'aboutUs',
      _type: 'aboutUs',
      title: 'About Us',
    });
    console.log('✅ تم إنشاء المستند بنجاح! ID:', res._id);
  } catch (err) {
    console.error('❌ حدث خطأ في Sanity:', err);
  }
}

createAbout();