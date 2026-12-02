# Naver Maps setup

The code is ready. Each part turns on when its keys are in the environment:

| Feature | Needs |
|---|---|
| Map in the sell form, map preview on listings, "Use my current location" | `NEXT_PUBLIC_NAVER_MAP_CLIENT_ID` + `NAVER_MAP_CLIENT_SECRET` |
| "Search a station or neighborhood" (meet-up place search) | `NAVER_SEARCH_CLIENT_ID` + `NAVER_SEARCH_CLIENT_SECRET` |

Without them, the meet-up spot is a plain text field, as before.

Both come from **NAVER Cloud Platform** (ncloud.com). It needs an account with a payment method registered.
The Maps APIs have a free monthly quota; check the current numbers on the Maps pricing page before launch.

## 1. Maps Application (map, static map, reverse geocoding)

1. ncloud.com → Console → **Services → Application Services → Maps** → **Application** → **Register**
   (in the new console the menu may be called **AI·Application Service → Maps**).
2. Application name: anything (e.g. `kiwi`).
3. APIs: tick **Dynamic Map**, **Static Map**, **Reverse Geocoding** (Geocoding is not used).
4. **Web service URL**: add both
   - `http://localhost:3000`
   - `https://test.oaziz.cc`
   The browser map and the static images only work on these URLs.
5. Save, then open the application's **Authentication information**:
   - **Client ID** → `NEXT_PUBLIC_NAVER_MAP_CLIENT_ID`
   - **Client Secret** → `NAVER_MAP_CLIENT_SECRET`

The Client ID is public by design: it's in the map script URL. The Client Secret stays on the server.
If calls fail with `429 Quota Exceeded`, the API isn't ticked on the application: edit it and tick it.

## 2. NAVER API HUB: local search (meet-up place search)

1. Console → **NAVER API HUB** (Search) → subscribe to **Search → Local (지역 검색)**.
2. Create an API key for it:
   - **API key ID** → `NAVER_SEARCH_CLIENT_ID`
   - **API key** → `NAVER_SEARCH_CLIENT_SECRET`
3. Limit: 25,000 searches per day, 5 results per search. Only logged-in sellers can search.

If the console gives one key pair that works for both (same account key), put the same values in both pairs.

## 3. Then

- Local: put the 4 values in `.env`, restart `npm run dev`.
- Vercel: Settings → Environment Variables (Production), redeploy.
- Test:
  1. `/listings/new` → Meet-up spot: type `Hapjeong Station`, pick a result. A map with a pin appears and the
     city / district fill in.
  2. Post it. The listing page shows a small map. Tap it for a bigger map and **Open in Naver Map**.
  3. **Use my current location** (sell form, and the area picker on Home) → allow location → city / district fill in.
     It only works from Korea.

## How it behaves

- **Only public places get a position:** coordinates are saved only for a place picked from the search results.
  Typing your own text saves no position. Clicking the map does nothing, so nobody pins their home by accident.
- **GPS is never stored:** "Use my current location" asks the browser once, our server asks Naver for the city and
  district, and the coordinates are dropped. Nothing is logged.
- **Legal:** the Location Information Act (위치정보법) may apply to using device location. Check it before
  launch, or remove the button (todo-task.md, legal follow-ups).
