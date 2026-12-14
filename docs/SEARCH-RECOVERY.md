# Adazo search and shopping checks

Use Google Search Console Web (text) over 28 complete days. Keep Google generative features separate from overall results. Compare branded and nonbranded queries separately.

## Release checks

1. Verify that the production Worker exposes EVENTS for adazo_events. The development binding uses adazo_events_dev. Confirm page_view, view_item, quiz_start, quiz_complete and amazon_click arrive from a consenting browser. Neither search terms nor user identifiers belong in the dataset. Compare counts, not individual sessions or purchases.
2. Confirm the published sitemap, inspect the updated URLs below using Search Console live tests, and request indexing for successful pages. Recheck after 7 and 28 days. Investigate excluded pages individually before requesting further crawls.
   - /gifts/christmas-beauty-gifts
   - /gifts/gifts-under-50
   - /guides/lip-treatment-not-sticky
   - /guides/travel-skincare-311
   - /compare
   - /answers
3. Test the published Laneige page in Google Rich Results Test. Verify the visible verdict, positives, caveats and organization match the review markup. Check eligibility separately from indexing. Validate the product issue in Search Console after Google confirms the correction. Never substitute a price hint for an offer.
4. The Cloudflare Worker checks US offers at minute 17 every two hours UTC. Set Worker secrets `AMAZON_CREATORS_CREDENTIAL_ID` and `AMAZON_CREATORS_CREDENTIAL_SECRET` for Creators API 3.1. Confirm the existing US partner tag or override via `AMAZON_CREATORS_PARTNER_TAG`. Verify requested, availableRecords and priced counts in the scheduled event logs and check `/api/offer/laneige-lip-sleeping-mask`. Null means no current offer. The storefront links directly to Amazon when data is missing or four hours old. Removing either secret pauses the job and hides offers. The manual GitHub library sync is independent.
5. Compare 28-day click totals to Amazon Associates reports by tracking ID. Outbound events are directional and can include repeats. They cannot prove a sale. Review the new pages before expanding content.

## Cloudflare Analytics Engine SQL

```sql
SELECT blob1 AS event_name, blob2 AS page_path, blob3 AS product_slug,
       SUM(_sample_interval * double1) AS events
FROM adazo_events
WHERE timestamp >= NOW() - INTERVAL '28' DAY
GROUP BY blob1, blob2, blob3
ORDER BY events DESC
LIMIT 500
```

## Source reporting

The Adazo site uses its own US Associates tracking ID in the existing store. Keep the application, Worker, offer defaults and catalog importers aligned with src/lib/associateTag.ts. Compare Amazon direct and indirect orders separately. Exclude days before the dedicated tag went live when measuring conversion.

The source is a coarse category of the initial browser referrer for the current document, retained during client-side navigation. No stored attribution cookie is used. Missing referrers remain unknown. A referral is evidence of a visit. It cannot measure how often a service cited Adazo. Do not add the Google AI report to Web totals.

```sql
SELECT blob1 AS event_name, blob2 AS page_path, blob3 AS product_slug,
       blob4 AS referring_source, blob5 AS button_placement,
       SUM(_sample_interval) AS events
FROM adazo_events
WHERE timestamp > NOW() - INTERVAL '7' DAY
GROUP BY blob1, blob2, blob3, blob4, blob5
ORDER BY events DESC
```
