# Figma spec: 01 Foundations
Exported from "Bozor — C2C Marketplace UI (v1)". Read with docs/design-tokens.css and docs/design-map.md.

Legend:
- Frame line: Name [row|col gapN padTop,Right,Bottom,Left align x-crossAlign] W×H bg:token border:token rN
- W×H: number = fixed px, fill = fill parent, hug = fit content
- "text" TextStyle colorToken
- <Component Prop=Value> W×H "texts inside" = instance of a component from 01 Foundations
- icon:name = icon component; img = photo; colours are variable names from design-tokens.css (hex if unbound)

## photo/chair
photo/chair 232×288 bg:image

## photo/laptop
photo/laptop 232×288 bg:image

## photo/ricecooker
photo/ricecooker 232×288 bg:image

## photo/bicycle
photo/bicycle 232×288 bg:image

## photo/jacket
photo/jacket 232×288 bg:image

## photo/lamp
photo/lamp 232×288 bg:image

## Icons
Icons [row gap24 pad24,24,24,24] hug×hug bg:card
  icon/search 24×24
  icon/heart 24×24
  icon/home 24×24
  icon/chat 24×24
  icon/plus 24×24
  icon/user 24×24
  icon/pin 24×24
  icon/chevron-left 24×24
  icon/chevron-right 24×24
  icon/chevron-down 24×24
  icon/sliders 24×24
  icon/bell 24×24
  icon/globe 24×24
  icon/share 24×24
  icon/camera 24×24
  icon/send 24×24
  icon/shield 24×24
  icon/truck 24×24
  icon/x 24×24
  icon/more 24×24
  icon/image 24×24
  icon/translate 24×24
  icon/tag 24×24
  icon/clock 24×24
  icon/bag 24×24
  icon/shield-check 24×24
  icon/verified 24×24
  icon/star 24×24
  icon/shield-filled 24×24
  icon/pencil 24×24
  icon/copy 24×24
  icon/trash 24×24
  icon/check 24×24
  icon/eye 24×24
  icon/flag 24×24

## Foundations sheet
Foundations sheet [col gap64 pad96,120,96,120] 1440×hug bg:bg
  Frame [col gap16 pad0,0,0,0] fill×hug bg:#ffffff
    "Bozor · design foundations v1" Meta muted
    "One type scale, one spacing scale, one teal" Display/XL ink-strong
    "Funnel Display for headlines and prices, Funne…" Body/L muted
  Frame [row gap48 pad0,0,0,0] fill×hug bg:#ffffff
    Type scale [col gap24 pad0,0,0,0] fill×hug bg:#ffffff
      "Type scale" Heading/H2 ink-strong
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Display XL · 56/60 · −4%" Meta muted
        "Find it. Sell it. Here." Display/XL ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Display L · 40/44 · −3%" Meta muted
        "Second-hand, first class" Display/L ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "H1 · 32/36 · −3%" Meta muted
        "Electronics near you" Heading/H1 ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "H2 · 24/30 · −2%" Meta muted
        "Recently added" Heading/H2 ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "H3 · 20/26 · −1%" Meta muted
        "Seller details" Heading/H3 ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Price L · 32/36" Meta muted
        "₩180,000"   32 ink-strong
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Price M · 18/22" Meta muted
        "₩45,000"   18 ink-strong
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Body L · 17/26" Meta muted
        "Used for six months. Small scratch on the lid,…" Body/L ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Body M · 15/22" Meta muted
        "Pickup near Hongdae station, or I can ship wit…" Body/M ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Body S · 13/18" Meta muted
        "Helper text, field hints, timestamps in chat." Body/S ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Label M · 15/20 · Medium" Meta muted
        "Message seller" Label/M ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Label S · 13/16 · Medium" Meta muted
        "Furniture" Label/S ink
      Frame [row gap24 pad0,0,16,0 x-baseline] fill×hug bg:#ffffff border:line
        "Meta · DM Mono 12/16 · +2% · caps" Meta muted
        "Mapo-gu · 2h · 14 saves" Meta ink
    Frame [col gap48 pad0,0,0,0] 440×hug bg:#ffffff
      Color [col gap16 pad0,0,0,0] fill×hug bg:#ffffff
        "Color" Heading/H2 ink-strong
        Frame [row gap12 pad0,0,0,0] fill×hug bg:#ffffff
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 bg
            "bg" Label/S ink
            "#F7F9F8" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 surface
            "surface" Label/S ink
            "#EBF0EE" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 card
            "card" Label/S ink
            "#FFFFFF" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 line
            "line" Label/S ink
            "#D3DFDC" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 muted
            "muted" Label/S ink
            "#2F737D" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 ink
            "ink" Label/S ink
            "#06525C" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 ink-strong
            "ink-strong" Label/S ink
            "#03363D" Meta muted
          Frame [col gap8 pad0,0,0,0] hug×hug bg:#ffffff
            rect 98×72 r12 inv-surface
            "inv-surface" Label/S ink
            "#205D66" Meta muted
      Spacing [col gap12 pad0,0,0,0] fill×hug bg:#ffffff
        "Spacing scale" Heading/H2 ink-strong
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "4" Meta muted
          rect 12×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "8" Meta muted
          rect 24×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "12" Meta muted
          rect 36×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "16" Meta muted
          rect 48×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "24" Meta muted
          rect 72×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "32" Meta muted
          rect 96×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "48" Meta muted
          rect 144×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "64" Meta muted
          rect 192×12 r2 ink
        Frame [row gap16 pad0,0,0,0 x-center] hug×hug bg:#ffffff
          "96" Meta muted
          rect 288×12 r2 ink
      Layout rules [col gap12 pad24,24,24,24] fill×hug bg:surface r20
        "Layout rules" Heading/H3 ink-strong
        "— Mobile 390: 16 side margins, 2-up grid, 12 gap" Body/M ink
        "— Tablet 768: 24 margins, 3-up grid, 16 gap" Body/M ink
        "— Desktop 1440: 1200 container, 4-up grid + 24…" Body/M ink
        "— Heading → content: 24 mobile, 32 desktop" Body/M ink
        "— Section → section: 32 mobile, 64 desktop" Body/M ink
        "— Tap targets ≥ 44 px; text never under 12 px" Body/M ink
        "— Radius: 8 inputs · 12 photos · 20 sheets · p…" Body/M ink

## logo/kakao-symbol
logo/kakao-symbol 13×13

## logo/google-g
logo/google-g 18×18 bg:image

## Components — v1
Components — v1 [col gap48 pad64,64,64,64] 1600×hug bg:card r24
  header [col gap8 pad0,0,0,0] fill×hug
    "Bozor components · v1" Display/XL ink-strong
    "Every reusable piece of the UI. Layer names = …" Body/L muted
  section/Existing core components [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Existing core components" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<Button> <Chip> <ListingCard> <Condition>" Inter Regular 13 ink-strong
    "Already used across all screens. Button: type …" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      example [col gap8 pad0,0,0,0] hug×hug
        "Button" Meta muted
        Button [row gap16 pad24,24,24,24] 560×hug r5
          Type=Primary, Size=L [row gap8 pad0,24,0,24 center x-center] 120×48 bg:action r12
            "Button" Label/M action-ink
          Type=Primary, Size=M [row gap8 pad0,16,0,16 center x-center] 120×40 bg:action r12
            "Button" Label/M action-ink
          Type=Secondary, Size=L [row gap8 pad0,24,0,24 center x-center] 120×48 bg:card border:line r12
            "Button" Label/M ink
          Type=Secondary, Size=M [row gap8 pad0,16,0,16 center x-center] 120×40 bg:card border:line r12
            "Button" Label/M ink
          Type=Tonal, Size=L [row gap8 pad0,24,0,24 center x-center] 120×48 bg:surface r12
            "Button" Label/M ink
          Type=Tonal, Size=M [row gap8 pad0,16,0,16 center x-center] 120×40 bg:surface r12
            "Button" Label/M ink
      example [col gap8 pad0,0,0,0] hug×hug
        "Chip" Meta muted
        Chip [row gap12 pad24,24,24,24] hug×hug r5
          State=Default [row gap0 pad0,16,0,16 center x-center] 80×36 bg:surface r999
            "Chip" Label/S ink
          State=Selected [row gap0 pad0,16,0,16 center x-center] 80×36 bg:brand r999
            "Chip" Label/S action-ink
      example [col gap8 pad0,0,0,0] hug×hug
        "ListingCard" Meta muted
        ListingCard [row gap24 pad24,24,24,24] hug×hug r5
          Size=Mobile, Status=Available [col gap12 pad0,0,0,0] 173×hug
            photo 173×216 bg:image r12
            info [col gap4 pad0,0,0,0] fill×hug bg:#ffffff
              "Wooden desk chair, solid and comfy" Label/M ink-strong
              price row [row gap8 pad0,0,0,0 x-center] fill×hug
                "₩45,000"   18 ink-strong
                like [row gap4 pad2,0,2,4 x-center] hug×hug
                  icon:heart
                  "12" Meta muted
              <Condition Level=Good> hug×hug "Good"
              "Mapo-gu · 2h" Meta muted
          Size=Mobile, Status=Reserved [col gap12 pad0,0,0,0] 173×hug
            photo 173×216 bg:image r12
              badge [row gap0 pad5,10,5,10] hug×hug bg:brand r999
                "Reserved" Funnel Sans SemiBold 13 #f7f9f8
            info [col gap4 pad0,0,0,0] fill×hug bg:#ffffff
              "Wooden desk chair, solid and comfy" Label/M ink-strong
              price row [row gap8 pad0,0,0,0 x-center] fill×hug
                "₩45,000"   18 muted
                like [row gap4 pad2,0,2,4 x-center] hug×hug
                  icon:heart
                  "12" Meta muted
              <Condition Level=Good> hug×hug "Good"
              "Mapo-gu · 2h" Meta muted
          Size=Desktop, Status=Available [col gap12 pad0,0,0,0] 210×hug
            photo 210×262 bg:image r12
            info [col gap4 pad0,0,0,0] fill×hug bg:#ffffff
              "Wooden desk chair, solid and comfy" Label/M ink-strong
              price row [row gap8 pad0,0,0,0 x-center] fill×hug
                "₩45,000"   18 ink-strong
                like [row gap4 pad2,0,2,4 x-center] hug×hug
                  icon:heart
                  "12" Meta muted
              <Condition Level=Good> hug×hug "Good"
              "Mapo-gu · 2h" Meta muted
          Size=Desktop, Status=Reserved [col gap12 pad0,0,0,0] 210×hug
            photo 210×262 bg:image r12
              badge [row gap0 pad5,10,5,10] hug×hug bg:brand r999
                "Reserved" Funnel Sans SemiBold 13 #f7f9f8
            info [col gap4 pad0,0,0,0] fill×hug bg:#ffffff
              "Wooden desk chair, solid and comfy" Label/M ink-strong
              price row [row gap8 pad0,0,0,0 x-center] fill×hug
                "₩45,000"   18 muted
                like [row gap4 pad2,0,2,4 x-center] hug×hug
                  icon:heart
                  "12" Meta muted
              <Condition Level=Good> hug×hug "Good"
              "Mapo-gu · 2h" Meta muted
      example [col gap8 pad0,0,0,0] hug×hug
        "Condition" Meta muted
        Condition [row gap24 pad16,16,16,16] hug×hug r5
          Level=New [row gap6 pad0,0,0,0 x-center] hug×hug
            meter [row gap3 pad0,0,0,0] hug×hug
            "New" Label/S ink-strong
          Level=Good [row gap6 pad0,0,0,0 x-center] hug×hug
            meter [row gap3 pad0,0,0,0] hug×hug
            "Good" Label/S ink-strong
          Level=Fair [row gap6 pad0,0,0,0 x-center] hug×hug
            meter [row gap3 pad0,0,0,0] hug×hug
            "Fair" Label/S ink-strong
          Level=For parts [row gap6 pad0,0,0,0 x-center] hug×hug
            meter [row gap3 pad0,0,0,0] hug×hug
            "For parts" Label/S ink-strong
  section/Input [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Input" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<Input label placeholder state helper />" Inter Regular 13 ink-strong
    "state = default | focused | error. Height 52, …" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      Input [row gap24 pad20,20,20,20] hug×hug border:line r12
        State=default [col gap8 pad0,0,0,0] 320×hug
          "Email" Label/S ink-strong
          field [row gap0 pad0,16,0,16 x-center] 320×52 bg:card border:line r12
            "you@example.com" Body/M muted
        State=focused [col gap8 pad0,0,0,0] 320×hug
          "Email" Label/S ink-strong
          field [row gap0 pad0,16,0,16 x-center] 320×52 bg:card border:ink-strong r12
            "cookie@gmail.com" Body/M ink-strong
        State=error [col gap8 pad0,0,0,0] 320×hug
          "Email" Label/S ink-strong
          field [row gap0 pad0,16,0,16 x-center] 320×52 bg:card border:danger r12
            "cookie@" Body/M ink-strong
          "Enter a valid email address" Body/S danger
  section/Form controls [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Form controls" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<Select> <Checkbox checked> <Switch on> <Radio…" Inter Regular 13 ink-strong
    "Used in filters, finish-profile, report forms …" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      Select [row gap10 pad0,16,0,16 x-center] 260×52 bg:card border:line r12
        "Busan · Haeundae-gu" Body/M ink
        icon:chevron-down
      Checkbox [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Checked=true [row gap10 pad0,0,0,0 x-center] hug×hug
          box [row gap0 pad0,0,0,0 center x-center] 20×20 bg:brand r6
            icon:check
          "Label" Body/M ink
        Checked=false [row gap10 pad0,0,0,0 x-center] hug×hug
          box [row gap0 pad0,0,0,0 center x-center] 20×20 bg:card border:line r6
          "Label" Body/M ink
      Switch [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        On=true [row gap0 pad3,0,0,21] 44×26 bg:brand r13
        On=false [row gap0 pad3,0,0,3] 44×26 bg:line r13
      Radio [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Selected=true [row gap12 pad12,0,12,0 x-center] 300×48
          "Looks like a scam or fake" Body/M ink
        Selected=false [row gap12 pad12,0,12,0 x-center] 300×48
          "Looks like a scam or fake" Body/M ink
  section/Badge [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Badge" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<Badge tone>" Inter Regular 13 ink-strong
    "tone = success | info | warning | danger | neu…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      Badge [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Tone=success [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
          "Verified" Label/S cond/new-ink
        Tone=info [row gap4 pad3,8,3,8] hug×hug bg:cond/good-bg r999
          "Reserved" Label/S cond/good-ink
        Tone=warning [row gap4 pad3,8,3,8] hug×hug bg:cond/fair-bg r999
          "Warned" Label/S cond/fair-ink
        Tone=danger [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
          "Suspended" Label/S danger
        Tone=neutral [row gap4 pad3,8,3,8] hug×hug bg:surface r999
          "Sold" Label/S muted
      Badge/Kakao verified [row gap4 pad3,8,3,8 x-center] hug×hug bg:#fee500 r999
        icon:logo/kakao-symbol
        "Kakao verified" Label/S #191919
  section/Social sign-in button [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Social sign-in button" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<SocialButton provider>" Inter Regular 13 ink-strong
    "provider = kakao | google. Kakao: #FEE500 cont…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      SocialButton [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Provider=kakao [row gap10 pad0,0,0,0 center x-center] 340×52 bg:#fee500 r12
          icon:logo/kakao-symbol
          "Continue with Kakao" Label/M #191919
        Provider=google [row gap10 pad0,0,0,0 center x-center] 340×52 bg:card border:line r12
          icon:logo/google-g
          "Continue with Google" Label/M ink-strong
  section/Avatar [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Avatar" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<Avatar size initials src>" Inter Regular 13 ink-strong
    "size = 32 | 48 | 72. Shows the photo when set,…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      Avatar [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Size=32 [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
          icon:user
        Size=48 [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
          icon:user
        Size=72 [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
  section/Tabs [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Tabs" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<Tabs><Tab selected count /></Tabs>" Inter Regular 13 ink-strong
    "Used on seller profile and admin user detail. …" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      Tab [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Selected=true [col gap0 pad4,0,12,0] hug×hug border:ink-strong
          "Listings 4" Label/M ink-strong
        Selected=false [col gap0 pad4,0,12,0] hug×hug
          "Reviews 23" Body/M muted
  section/Code input [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Code input" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<CodeInput length={6} />" Inter Regular 13 ink-strong
    "One box per digit. state = empty | filled | ac…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      CodeDigit [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        State=empty [row gap0 pad0,0,0,0 center x-center] 48×56 bg:card border:line r12
        State=filled [row gap0 pad0,0,0,0 center x-center] 48×56 bg:card border:line r12
          "4" Heading/H2 ink-strong
        State=active [row gap0 pad0,0,0,0 center x-center] 48×56 bg:card border:ink-strong r12
  section/Status banner [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Status banner" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<StatusBanner tone title reason actions />" Inter Regular 13 ink-strong
    "tone = warning | suspended | info. Shown at th…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      StatusBanner [row gap24 pad20,20,20,20 x-center] hug×hug border:line r12
        Tone=warning [col gap10 pad16,16,16,16] 360×hug bg:cond/fair-bg r14
          head [row gap10 pad0,0,0,0 x-center] fill×hug
            icon:flag
            "You received a warning" Label/M cond/fair-ink
          "Short reason and what happens next goes here." Body/S ink
          "Action link" Label/M ink-strong
        Tone=suspended [col gap10 pad16,16,16,16] 360×hug bg:#fde8e8 r14
          head [row gap10 pad0,0,0,0 x-center] fill×hug
            icon:shield
            "Your account is suspended" Label/M danger
          "Short reason and what happens next goes here." Body/S ink
          "Action link" Label/M ink-strong
        Tone=info [col gap10 pad16,16,16,16] 360×hug bg:cond/good-bg r14
          head [row gap10 pad0,0,0,0 x-center] fill×hug
            icon:shield-check
            "Link Kakao to start selling" Label/M cond/good-ink
          "Short reason and what happens next goes here." Body/S ink
          "Action link" Label/M ink-strong
  section/Rows [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Rows" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<SettingsRow> <SellerRow>" Inter Regular 13 ink-strong
    "SettingsRow: label, value, optional badge and …" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      SettingsRow [row gap12 pad14,0,14,0 x-center] 420×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Email" Body/S muted
          "cookie@gmail.com" Body/M ink-strong
        "Change" Label/M ink
      SellerRow [row gap12 pad4,0,4,0 x-center] 420×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
          icon:user
        name [col gap4 pad0,0,0,0] fill×hug
          name row [row gap6 pad0,0,0,0 x-center] hug×hug
            "Minji K." Label/M ink-strong
            icon:verified
          meta [row gap4 pad0,0,0,0 x-center] hug×hug
            icon:star
            "4.9 (23) · 18 sales · Seoul" Body/S muted
        icon:chevron-right
  section/Containers [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Containers" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "<BottomSheet> <Modal>" Inter Regular 13 ink-strong
    "Mobile uses a bottom sheet (radius 24 top, 24/…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      BottomSheet [col gap16 pad28,24,36,24] 390×hug bg:card border:line
        "Sheet title" Heading/H2 ink-strong
        "Content slot" Body/M muted
      Modal [col gap16 pad32,32,32,32] 440×hug bg:card border:line r20
        head [row gap0 pad0,0,0,0 x-center] fill×hug
          "Modal title" Heading/H2 ink-strong
          icon:x
        "Content slot" Body/M muted
  section/Logos & icons [col gap16 pad32,0,0,0] fill×hug border:line
    h [row gap16 pad0,0,0,0 x-center] fill×hug
      "Logos & icons" Heading/H2 ink-strong
      code [row gap0 pad4,10,4,10] hug×hug bg:surface r6
        "icon/* · logo/kakao-symbol · logo/google-g" Inter Regular 13 ink-strong
    "Icons are 24px line icons (stroke 1.75) in the…" Body/S muted
    examples [row gap32 pad0,0,0,0] fill×hug
      icon:logo/kakao-symbol
      icon:logo/google-g