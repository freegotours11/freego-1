# OTA readiness

Working notes for connecting FreeGo to Tripadvisor, Viator, GetYourGuide and Civitatis. Company papers, insurance, bank details, contract terms and commission rates are handled by Youssef, not by the developer.

## Review request message (WhatsApp)

Send to every guest within 48 hours of the tour, not only the happy ones. Never offer a reward, discount or gift for a review.

**English**

> Hi {name}, thank you for travelling with FreeGo Tours. If you have a minute, we would value an honest review of your {tour}. It helps other travellers choose and helps our guides improve.
> Tripadvisor: {tripadvisor_review_link}
> Google: https://search.google.com/local/writereview?placeid=ChIJnaUjayVlNhQR6SI4GTYux_8

**العربية**

> أهلاً {name}، شكراً لسفرك مع فري جو تورز. لو عندك دقيقة، نقدّر تقييمك الصادق لرحلة {tour}. تقييمك بيساعد مسافرين تانيين وبيساعد مرشدينا يتحسنوا.
> Tripadvisor: {tripadvisor_review_link}
> Google: https://search.google.com/local/writereview?placeid=ChIJnaUjayVlNhQR6SI4GTYux_8

Fill `{tripadvisor_review_link}` from the Tripadvisor Management Center once the listing is claimed.

## Five best products: information sheet

Copy this block once per product. Reuse the same answers on every platform and on the website.

| Field | Answer |
|---|---|
| Product name | |
| Destination | |
| Duration | |
| Start time | |
| Meeting point | |
| Stops with times | |
| Included | |
| Excluded (state entry fees as included or excluded) | |
| Group size (min / max) | |
| Languages | |
| Cancellation policy (free up to 24 hours before start) | |
| Price: Shared | |
| Price: Private | |
| Price: Private + extras | |
| Net cost to FreeGo (guide, vehicle, tickets) | |
| Lowest price we accept after commission (plan on 25 to 30%) | |
| Photos (6 or more, 1600 px wide, no text or logos) | |
| Days and times it runs | |
| Booking cut-off | |

Currency rule: one base currency (USD on the website), with a dated EGP rate wherever EGP is shown.

## Already done on the website (checked in code, not changed)

- Pages per tour at `/{locale}/packages/{slug}`; titles carry "Aswan".
- TravelAgency schema with address, geo, opening hours, contact point and `sameAs`.
- Tour pages mark up `TouristTrip` with price and availability.
- WhatsApp button, `contact_click` and `generate_lead` events, tagged links in `docs/utm-links.md`.
- Footer links only to the Google and Tripadvisor review profiles.

## Changed in this branch

- A one-line note that tours are guided, fixed-price and paid, not free walking tours (home hero and every tour page, in all five languages).
- Removed the self-collected `aggregateRating` and `Review` markup from `/reviews`. Google does not give stars for reviews of a business that the business collects itself, and it can treat the markup as a policy problem.
- Added the Google Business Profile to the schema `sameAs`.

## Do not add

- Footer links to Viator or GetYourGuide (they send direct customers to commissioned channels).
- A site-wide rating that mixes Google and Tripadvisor scores.
- UTM tags on links inside OTA listings (most OTAs do not allow outbound links).
