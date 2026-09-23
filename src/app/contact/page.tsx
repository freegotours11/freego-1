import {client} from '@/sanity/lib/client'

const QUERY = `*[_id == "siteSettings"][0]{
  email, phone, whatsappNumber, address, workingHours,
  facebookUrl, instagramUrl, tiktokUrl, mapEmbedUrl
}`
export const revalidate = 60
export const metadata = {
  title: 'Call Us | FreeGo Tours',
  description: 'Get in touch with FreeGo Tours. Phone, WhatsApp, email, and office address.',
}

export default async function ContactPage() {
  const s = await client.fetch(QUERY)

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold">Call Us</h1>
      <p className="mt-3 text-gray-600">
        We are here to help you plan your trip to Egypt.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {s?.phone && (
          <a href={`tel:${s.phone}`} className="rounded-xl border p-6 hover:bg-gray-50">
            <div className="text-sm text-gray-500">Phone</div>
            <div className="mt-1 text-lg font-medium">{s.phone}</div>
          </a>
        )}

        {s?.whatsappNumber && (
          <a
            href={`https://wa.me/${s.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border p-6 hover:bg-gray-50"
          >
            <div className="text-sm text-gray-500">WhatsApp</div>
            <div className="mt-1 text-lg font-medium">Chat with us</div>
          </a>
        )}

        {s?.email && (
          <a href={`mailto:${s.email}`} className="rounded-xl border p-6 hover:bg-gray-50">
            <div className="text-sm text-gray-500">Email</div>
            <div className="mt-1 text-lg font-medium">{s.email}</div>
          </a>
        )}

        {s?.workingHours && (
          <div className="rounded-xl border p-6">
            <div className="text-sm text-gray-500">Working Hours</div>
            <div className="mt-1 text-lg font-medium">{s.workingHours}</div>
          </div>
        )}
      </div>

      {s?.address && (
        <div className="mt-10">
          <h2 className="text-xl font-semibold">Our Office</h2>
          <p className="mt-2 whitespace-pre-line text-gray-700">{s.address}</p>
        </div>
      )}

      <div className="mt-10 flex gap-4">
        {s?.facebookUrl && <a href={s.facebookUrl} target="_blank" rel="noopener noreferrer" className="underline">Facebook</a>}
        {s?.instagramUrl && <a href={s.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline">Instagram</a>}
        {s?.tiktokUrl && <a href={s.tiktokUrl} target="_blank" rel="noopener noreferrer" className="underline">TikTok</a>}
      </div>

      {s?.mapEmbedUrl && (
        <iframe
          src={s.mapEmbedUrl}
          className="mt-10 h-96 w-full rounded-xl border"
          loading="lazy"
          allowFullScreen
        />
      )}
    </main>
  )
}