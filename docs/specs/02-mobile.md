# Figma spec: 02 Mobile (390)
Exported from "Bozor — C2C Marketplace UI (v1)". Read with docs/design-tokens.css and docs/design-map.md.

Legend:
- Frame line: Name [row|col gapN padTop,Right,Bottom,Left align x-crossAlign] W×H bg:token border:token rN
- W×H: number = fixed px, fill = fill parent, hug = fit content
- "text" TextStyle colorToken
- <Component Prop=Value> W×H "texts inside" = instance of a component from 01 Foundations
- icon:name = icon component; img = photo; colours are variable names from design-tokens.css (hex if unbound)

## M1 · Home feed
M1 · Home feed 390×844 bg:bg r32
  content [col gap0 pad44,0,0,0] 390×hug
    app bar [row gap0 pad0,16,0,16 space_between x-center] fill×56 bg:#ffffff
      "bozor" Heading/H2 ink-strong
      Frame [row gap4 pad0,0,0,0 x-center] hug×hug bg:#ffffff
        notifications [row gap0 pad0,0,0,0 center x-center] 44×44 bg:#ffffff
          icon:bell
    search block [col gap16 pad16,16,0,16] fill×hug bg:#ffffff
      "What are you looking for today?" Heading/H1 ink-strong
      search field [row gap12 pad0,6,0,16 x-center] fill×52 bg:card border:line r999
        icon:search
        "Bikes, desks, phones…" Body/M muted
        filters [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r999
          icon:sliders
      location [row gap6 pad0,0,0,0 x-center] hug×hug bg:#ffffff
        icon:pin
        "All of Korea" Label/S ink
        icon:chevron-down
    categories [row gap8 pad16,0,0,16] fill×hug bg:#ffffff
      <Chip State=Selected> hug×36 "All"
      <Chip State=Default> hug×36 "Furniture"
      <Chip State=Default> hug×36 "Electronics"
      <Chip State=Default> hug×36 "Kitchen"
      <Chip State=Default> hug×36 "Clothing"
      <Chip State=Default> hug×36 "Bikes"
    recent [col gap16 pad32,16,0,16] fill×hug bg:#ffffff
      section head [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug bg:#ffffff
        "Recently added" Heading/H3 ink-strong
        "See all" Label/S muted
      grid [row gap12 pad0,0,0,0] fill×hug bg:#ffffff
        <ListingCard Size=Mobile Status=Available> 173×hug "Wooden desk chair, solid and comfy" "₩45,000" "12" "Good"
        <ListingCard Size=Mobile Status=Available> 173×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "4" "New"
        <ListingCard Size=Mobile Status=Reserved> 173×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "9"
        <ListingCard Size=Mobile Status=Available> 173×hug "City bike with basket, new tires" "₩60,000" "21" "Good"
  tab bar [row gap0 pad0,8,20,8 space_between x-center] 390×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted

## M3 · Chat
M3 · Chat 390×844 bg:bg r32
  content [col gap0 pad0,0,0,0] 390×hug
    status bar fill×44
    header [row gap8 pad0,8,0,4 x-center] fill×56
      btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chevron-left
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
      who [col gap0 pad0,0,0,0] fill×hug
        "Minji K." Label/M ink-strong
        "Usually replies within an hour" Body/S muted
      btn/more [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:more
    item strip [row gap12 pad12,16,12,16 x-center] fill×hug bg:card border:line
      photo 48×48 bg:image r8
      item text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Body/S ink
        "₩45,000"   18 ink-strong
      <Button Type=Secondary Size=M> 120×40 "Offer"
    messages [col gap8 pad24,16,24,16] fill×hug
      date [row gap0 pad0,0,0,0 center] fill×hug
        "Today 14:02" Meta muted
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Hi! Is the chair still available?" Body/M action-ink
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "Yes, it is. You can pick it up this weekend." Body/M ink
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Great. Would you take ₩40,000?"   15 action-ink
        "Read 14:06" Meta muted
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "₩42,000 and it's yours. Saturday at 2?"   15 ink
  composer [row gap8 pad12,16,28,16 x-center] 390×92 bg:card border:line
    btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
      icon:plus
    input [row gap8 pad0,12,0,16 x-center] fill×44 bg:bg border:line r999
      "Write a message…" Body/M muted
    btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
      icon:send

## M4 · New listing
M4 · New listing [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  status bar fill×44
  header [row gap0 pad0,16,0,4 space_between x-center] fill×56
    btn/x [row gap0 pad0,0,0,0 center x-center] 44×44 r22
      icon:x
    "New listing" Heading/H3 ink-strong
    "Save draft" Label/S muted
  form [col gap24 pad16,16,32,16] fill×hug
    photos [col gap12 pad0,0,0,0] fill×hug
      label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Photos" Label/M ink-strong
        "Up to 5 · first is the cover" Body/S muted
      tiles [row gap12 pad0,0,0,0] hug×hug
        add photo [col gap4 pad0,0,0,0 center x-center] 96×96 bg:card border:muted r12
          icon:camera
          "2 / 5" Meta muted
        photo 96×96 bg:image r12
        photo 96×96 bg:image r12
    field/Title [col gap8 pad0,0,0,0] fill×hug
      "Title" Label/S ink-strong
      input [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        "Wooden desk chair, solid and comfy" Body/M ink
    field/Category [col gap8 pad0,0,0,0] fill×hug
      "Category" Label/S ink-strong
      input [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        "Furniture › Chairs" Body/M ink
        icon:chevron-down
    price group [col gap12 pad0,0,0,0] fill×hug
      field/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/S ink-strong
        input [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
          "₩" Inter Semi Bold 15 muted
          "45,000" Body/M ink
        "Similar chairs sold for ₩35,000–₩55,000"   13 muted
      accept offers [row gap12 pad0,0,0,0 space_between x-center] fill×44
        "Accept price offers" Body/M ink
        switch/on 44×26 bg:action r13
    condition [col gap8 pad0,0,0,0] fill×hug
      "Condition" Label/S ink-strong
      options [row gap8 pad0,0,0,0] fill×hug
        <Chip State=Default> hug×36 "New"
        <Chip State=Selected> hug×36 "Good"
        <Chip State=Default> hug×36 "Fair"
        <Chip State=Default> hug×36 "For parts"
      "Used but works perfectly. Light signs of wear." Body/S muted
    field/Description [col gap8 pad0,0,0,0] fill×hug
      "Description" Label/S ink-strong
      input [row gap8 pad14,16,0,16] fill×120 bg:card border:line r8
        "Size, how long you used it, any marks or fault…" Body/M muted
    meet spot [col gap8 pad0,0,0,0] fill×hug
      label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Meet-up spot" Label/S ink-strong
        "In person only" Body/S muted
      search [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        icon:search
        "Search a station or neighborhood" Body/M muted
      map fill×168 bg:brand-soft r12
        rect 420×10 card
        rect 420×8 card
        rect 10×240 card
        rect 8×240 card
        place label [row gap6 pad6,10,6,10 x-center] hug×hug bg:card r999
          icon:pin
          "Hapjeong Station, Mapo-gu" Label/S ink-strong
      use location [row gap6 pad0,0,0,0 x-center] hug×44
        icon:pin
        "Use my current location" Label/S brand
      "Buyers see the area, never your exact address." Body/S muted
  post bar [col gap0 pad12,16,28,16] fill×hug bg:card border:line
    <Button Type=Primary Size=L> fill×48 "Post listing"

## M2 · Listing detail
M2 · Listing detail [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  gallery 390×400 bg:image
    btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:chevron-left
    btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:share
    btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:heart
    counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
      "1 / 5" Body/S inv-ink
  body [col gap24 pad16,16,32,16] fill×hug
    seller card [col gap0 pad4,0,4,0] fill×hug r16
      who [row gap12 pad0,0,0,0 x-center] fill×hug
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
    head [col gap8 pad0,0,0,0] fill×hug
      "Wooden desk chair, solid and comfy" Heading/H2 ink-strong
      price row [row gap16 pad0,0,0,0 x-baseline] fill×hug
        "₩45,000"   32 ink-strong
        offer group [row gap12 pad0,0,0,0 x-center] hug×hug
          "Make offer" Label/M brand
      meta [row gap16 pad4,0,0,0 x-center] hug×hug
        meta/tag [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:tag
          "Furniture" Body/S muted
        meta/pin [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:pin
          "Mapo-gu, Seoul" Body/S muted
        meta/clock [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:clock
          "2h ago" Body/S muted
    rect fill×1 line
    about [col gap8 pad0,0,0,0] fill×hug
      "About this item" Heading/H3 ink-strong
      "Bought last spring for my one-room. Solid pine…" Body/M ink
      show more [row gap4 pad0,0,0,0 x-center] hug×hug
        "Show more" Label/S ink-strong
        icon:chevron-down
      stats [row gap12 pad4,0,0,0 x-center] hug×hug
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:chat
          "2 chats" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:heart
          "12 saves" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:eye
          "128 views" Body/S muted
    condition [row gap12 pad16,16,16,16 x-center] fill×hug bg:surface r12
      icon:shield-filled
      label [col gap2 pad0,0,0,0] hug×hug
        "Condition" Body/S muted
        <Condition Level=Good> hug×hug "Good"
      rect 1×36 line
      "Used but works perfectly. Light signs of wear." Body/S ink
    meet group [col gap10 pad0,0,0,0] fill×hug
      meet [row gap12 pad12,12,12,12 x-center] fill×hug bg:card border:line r12
        icon:pin
        text [col gap2 pad0,0,0,0] fill×hug
          "Meet near Hapjeong Station" Label/M ink-strong
          "Mapo-gu, Seoul" Body/S muted
          "Weekday evenings or weekends" Body/S brand
        map preview 72×56 bg:brand-soft r8
          rect 120×6 card
          rect 6×80 card
        icon:chevron-right
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this listing" Body/S muted
    more from seller [col gap12 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "More from Minji" Heading/H3 ink-strong
        view all [row gap2 pad0,0,0,0 x-center] hug×hug
          "View all" Label/S ink-strong
          icon:chevron-right
      grid [row gap12 pad0,0,0,0] fill×hug
        <ListingCard Size=Mobile Status=Available> 173×hug "Floor lamp + textbooks" "₩25,000" "7" "Good"
        <ListingCard Size=Mobile Status=Available> 173×hug "Winter puffer jacket" "₩70,000" "15" "Good"
  action bar [row gap16 pad12,16,28,16 x-center] fill×hug bg:card border:line
    btn/chat [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
      icon:chat
    price [col gap2 pad0,0,0,0] fill×hug
      "Price" Body/S muted
      "₩45,000"   18 ink-strong
    <Button Type=Primary Size=L> hug×48 "Chat with seller"

## M5 · Leave a review
M5 · Leave a review [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  status bar fill×44
  header [row gap0 pad0,16,0,4 x-center] fill×56
    btn/x [row gap0 pad0,0,0,0 center x-center] 44×44
      icon:x
    "Leave a review" Heading/H3 ink-strong
    spacer 44×44
  body [col gap24 pad8,16,32,16] fill×hug
    deal [row gap12 pad12,12,12,12 x-center] fill×hug bg:surface r12
      photo 56×56 bg:image r8
      text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Label/M ink-strong
        "₩42,000 · Bought from Minji K."   13 muted
        done [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:verified
          "Deal completed · Nov 28" Body/S brand
    rating [col gap16 pad8,0,0,0 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 64×64 bg:surface r32
        icon:user
      "How was your deal with Minji?" Heading/H2 ink-strong
      stars [row gap12 pad0,0,0,0] hug×hug
        icon:star
        icon:star
        icon:star
        icon:star
        icon:star
      "Great" Label/M brand
    rect fill×1 line
    what went well [col gap12 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "What went well?" Label/M ink-strong
        "Pick any" Body/S muted
      chips [row gap8 pad0,0,0,0] fill×hug
        <Chip State=Selected> hug×36 "Item as described"
        <Chip State=Selected> hug×36 "On time"
        <Chip State=Selected> hug×36 "Friendly"
        <Chip State=Default> hug×36 "Fair price"
        <Chip State=Default> hug×36 "Quick replies"
        <Chip State=Default> hug×36 "Clean item"
    written review [col gap8 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Write a review" Label/M ink-strong
        "Optional" Body/S muted
      textarea [col gap8 pad14,16,12,16 space_between] fill×120 bg:card border:line r8
        "Chair was exactly like the photos and Minji he…" Body/M ink
        "86 / 300" Body/S muted
      note [row gap8 pad0,0,0,0 x-center] fill×hug
        icon:shield-check
        "Your review is public and shows on Minji's pro…" Body/S muted
  submit bar [col gap0 pad12,16,28,16] fill×hug bg:card border:line
    <Button Type=Primary Size=L> fill×48 "Submit review"

## M6 · Seller reviews
M6 · Seller reviews [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  status bar fill×44
  header [row gap0 pad0,16,0,4 x-center] fill×56
    btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44
      icon:chevron-left
    "Reviews" Heading/H3 ink-strong
    spacer 44×44
  body [col gap24 pad8,16,32,16] fill×hug
    seller [row gap12 pad0,0,0,0 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
        icon:user
      name [col gap2 pad0,0,0,0] fill×hug
        name row [row gap6 pad0,0,0,0 x-center] hug×hug
          "Minji K." Label/M ink-strong
          icon:verified
        "18 completed sales · Seoul" Body/S muted
    report link [row gap6 pad0,0,0,0 x-center] hug×hug
      icon:flag
      "Report this user" Body/S muted
    summary [row gap24 pad20,20,20,20 x-center] fill×hug border:line r16
      score [col gap4 pad0,0,0,0 x-center] hug×hug
        "4.9" Display/L ink-strong
        stars [row gap2 pad0,0,0,0] hug×hug
          icon:star
          icon:star
          icon:star
          icon:star
          icon:star
        "23 reviews" Body/S muted
      bars [col gap8 pad0,0,0,0] fill×hug
        bar/Item as described [col gap4 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Item as described" Body/S ink
            "21" Body/S muted
          track fill×6 bg:surface r3
            rect 164×6 r3 brand
        bar/On time [col gap4 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "On time" Body/S ink
            "19" Body/S muted
          track fill×6 bg:surface r3
            rect 149×6 r3 brand
        bar/Friendly [col gap4 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Friendly" Body/S ink
            "17" Body/S muted
          track fill×6 bg:surface r3
            rect 133×6 r3 brand
        bar/Quick replies [col gap4 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Quick replies" Body/S ink
            "12" Body/S muted
          track fill×6 bg:surface r3
            rect 94×6 r3 brand
    filter [row gap8 pad0,0,0,0] hug×hug
      <Chip State=Selected> hug×36 "All"
      <Chip State=Default> hug×36 "As seller"
      <Chip State=Default> hug×36 "As buyer"
    list [col gap0 pad0,0,0,0] fill×hug
      review [col gap8 pad16,0,16,0] fill×hug
        top [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            "Cookie A." Label/M ink-strong
            meta [row gap8 pad0,0,0,0 x-center] hug×hug
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              "Nov 28" Body/S muted
        "Chair was exactly like the photos and Minji he…" Body/M ink
        tags [row gap6 pad0,0,0,0] fill×hug
          tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
            "Item as described" Label/S brand
          tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
            "Friendly" Label/S brand
        "Bought: Wooden desk chair" Body/S muted
      review [col gap8 pad16,0,16,0] fill×hug border:line
        top [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            "Jae S." Label/M ink-strong
            meta [row gap8 pad0,0,0,0 x-center] hug×hug
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              "Nov 21" Body/S muted
        "Replied fast and was on time at the station. W…" Body/M ink
        tags [row gap6 pad0,0,0,0] fill×hug
          tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
            "On time" Label/S brand
          tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
            "Quick replies" Label/S brand
        "Bought: Floor lamp + textbooks" Body/S muted
      review [col gap8 pad16,0,16,0] fill×hug border:line
        top [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            "Linh T." Label/M ink-strong
            meta [row gap8 pad0,0,0,0 x-center] hug×hug
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              "Nov 9" Body/S muted
        "Jacket was clean and warm. Small stain she tol…" Body/M ink
        tags [row gap6 pad0,0,0,0] fill×hug
          tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
            "Item as described" Label/S brand
        "Bought: Winter puffer jacket" Body/S muted

## M7 · Make offer
M7 · Make offer [col gap0 pad0,0,0,0] 390×844 bg:bg r32
  gallery 390×400 bg:image
    btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:chevron-left
    btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:share
    btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:heart
    counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
      "1 / 5" Body/S inv-ink
  body [col gap24 pad16,16,32,16] fill×hug
    seller card [col gap0 pad4,0,4,0] fill×hug r16
      who [row gap12 pad0,0,0,0 x-center] fill×hug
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
    head [col gap8 pad0,0,0,0] fill×hug
      "Wooden desk chair, solid and comfy" Heading/H2 ink-strong
      price row [row gap16 pad0,0,0,0 x-baseline] fill×hug
        "₩45,000"   32 ink-strong
        offer group [row gap12 pad0,0,0,0 x-center] hug×hug
          "Make offer" Label/M brand
      meta [row gap16 pad4,0,0,0 x-center] hug×hug
        meta/tag [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:tag
          "Furniture" Body/S muted
        meta/pin [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:pin
          "Mapo-gu, Seoul" Body/S muted
        meta/clock [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:clock
          "2h ago" Body/S muted
    rect fill×1 line
    about [col gap8 pad0,0,0,0] fill×hug
      "About this item" Heading/H3 ink-strong
      "Bought last spring for my one-room. Solid pine…" Body/M ink
      show more [row gap4 pad0,0,0,0 x-center] hug×hug
        "Show more" Label/S ink-strong
        icon:chevron-down
      stats [row gap12 pad4,0,0,0 x-center] hug×hug
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:chat
          "2 chats" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:heart
          "12 saves" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:eye
          "128 views" Body/S muted
    condition [row gap12 pad16,16,16,16 x-center] fill×hug bg:surface r12
      icon:shield-filled
      label [col gap2 pad0,0,0,0] hug×hug
        "Condition" Body/S muted
        <Condition Level=Good> hug×hug "Good"
      rect 1×36 line
      "Used but works perfectly. Light signs of wear." Body/S ink
    meet group [col gap10 pad0,0,0,0] fill×hug
      meet [row gap12 pad12,12,12,12 x-center] fill×hug bg:card border:line r12
        icon:pin
        text [col gap2 pad0,0,0,0] fill×hug
          "Meet near Hapjeong Station" Label/M ink-strong
          "Mapo-gu, Seoul" Body/S muted
          "Weekday evenings or weekends" Body/S brand
        map preview 72×56 bg:brand-soft r8
          rect 120×6 card
          rect 6×80 card
        icon:chevron-right
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this listing" Body/S muted
    more from seller [col gap12 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "More from Minji" Heading/H3 ink-strong
        view all [row gap2 pad0,0,0,0 x-center] hug×hug
          "View all" Label/S ink-strong
          icon:chevron-right
      grid [row gap12 pad0,0,0,0] fill×hug
        <ListingCard Size=Mobile Status=Available> 173×hug "Floor lamp + textbooks" "₩25,000" "3" "Good"
        <ListingCard Size=Mobile Status=Available> 173×hug "Winter puffer jacket" "₩70,000" "18" "Good"
  action bar [row gap16 pad12,16,28,16 x-center] fill×hug bg:card border:line
    btn/chat [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
      icon:chat
    price [col gap2 pad0,0,0,0] fill×hug
      "Price" Body/S muted
      "₩45,000"   18 ink-strong
    <Button Type=Primary Size=L> hug×48 "Chat with seller"
  rect 390×844 #0a0f0d@45%
  offer sheet [col gap20 pad8,16,28,16] 390×hug bg:card
    grabber [row gap0 pad0,0,0,0 center] fill×hug
      rect 40×4 r2 line
    head [row gap0 pad0,0,0,0 x-center] fill×hug
      "Make an offer" Heading/H2 ink-strong
      btn/x [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:x
    item [row gap12 pad0,0,0,0 x-center] fill×hug
      photo 48×48 bg:image r8
      text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Label/M ink-strong
        "Listed at ₩45,000 · Minji K."   13 muted
    amount [col gap8 pad0,0,0,0] fill×hug
      "Your offer" Label/S ink-strong
      amount input [row gap6 pad0,20,0,20 x-center] fill×72 bg:card border:brand r12
        "₩" Inter Semi Bold 32 muted
        "40,000" Price/L ink-strong
        rect 2×32 brand
      hint [row gap6 pad0,0,0,0 x-center] hug×hug
        "11% below the listed price" Body/S brand
    quick picks [col gap8 pad0,0,0,0] fill×hug
      "Quick picks" Label/S ink-strong
      chips [row gap8 pad0,0,0,0] fill×hug
        <Chip State=Default> hug×36 "₩43,000"
        <Chip State=Selected> hug×36 "₩40,000"
        <Chip State=Default> hug×36 "₩36,000"
    message [col gap8 pad0,0,0,0] fill×hug
      label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Message to Minji" Label/S ink-strong
        "Optional" Body/S muted
      input [row gap0 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        "I can pick it up this Saturday near Hapjeong." Body/M ink
    note [row gap10 pad12,12,12,12] fill×hug bg:brand-soft r12
      icon:shield-check
      "Minji can accept, counter or decline. You'll g…" Body/S ink
    <Button Type=Primary Size=L> fill×48 "Send offer"

## M8 · Offer in chat
M8 · Offer in chat 390×844 bg:bg r32
  content [col gap0 pad0,0,0,0] 390×hug
    status bar fill×44
    header [row gap8 pad0,8,0,4 x-center] fill×56
      btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chevron-left
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
      who [col gap0 pad0,0,0,0] fill×hug
        "Cookie A." Label/M ink-strong
        "Buyer · Member since 2026" Body/S muted
      btn/more [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:more
    item strip [row gap12 pad12,16,12,16 x-center] fill×hug bg:card border:line
      photo 48×48 bg:image r8
      item text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Body/S ink
        "₩45,000"   18 ink-strong
      <Button Type=Secondary Size=M> 120×40 "Reserve"
    messages [col gap8 pad24,16,24,16] fill×hug
      date [row gap0 pad0,0,0,0 center] fill×hug
        "Today 14:02" Meta muted
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "Hi! Is the chair still available?" Body/M ink
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Yes, it is. You can pick it up this weekend." Body/M action-ink
      in [col gap4 pad0,0,0,0] fill×hug
        offer card [col gap12 pad16,16,16,16] 290×hug bg:card border:line r16
          top [row gap8 pad0,0,0,0 x-center] fill×hug
            tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
              "Offer" Label/S brand
            "Expires in 23h" Body/S muted
          price [col gap2 pad0,0,0,0] hug×hug
            "₩40,000"   32 ink-strong
            "Listed at ₩45,000 · 11% lower"   13 muted
          "“I can pick it up this Saturday near Hapjeong.”" Body/M ink
          actions [row gap8 pad0,0,0,0] fill×hug
            <Button Type=Secondary Size=M> fill×40 "Decline"
            <Button Type=Secondary Size=M> fill×40 "Counter"
            <Button Type=Primary Size=M> fill×40 "Accept"
  composer [row gap8 pad12,16,28,16 x-center] 390×92 bg:card border:line
    btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
      icon:plus
    input [row gap8 pad0,12,0,16 x-center] fill×44 bg:bg border:line r999
      "Write a message…" Body/M muted
    btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
      icon:send

## M9 · Chat — message menu
M9 · Chat — message menu 390×844 bg:bg r32
  content [col gap0 pad0,0,0,0] 390×hug
    status bar fill×44
    header [row gap8 pad0,8,0,4 x-center] fill×56
      btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chevron-left
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
      who [col gap0 pad0,0,0,0] fill×hug
        "Minji K." Label/M ink-strong
        "Usually replies within an hour" Body/S muted
      btn/more [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:more
    item strip [row gap12 pad12,16,12,16 x-center] fill×hug bg:card border:line
      photo 48×48 bg:image r8
      item text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Body/S ink
        "₩45,000"   18 ink-strong
      <Button Type=Secondary Size=M> 120×40 "Offer"
    messages [col gap8 pad24,16,24,16] fill×hug
      date [row gap0 pad0,0,0,0 center] fill×hug
        "Today 14:02" Meta muted
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Hi! Is the chair still available?" Body/M action-ink
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "Yes, it is. You can pick it up this weekend." Body/M ink
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Great. Would you take ₩38,000?"   15 action-ink
        "Edited · 14:06" Body/S muted
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble/deleted [row gap0 pad10,14,10,14] hug×hug border:line
          "This message was deleted" Body/S muted
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "₩42,000 and it's yours. Saturday at 2?"   15 ink
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Ok, see you at Hapjeong exit 7 :)" Body/M action-ink
        "14:12" Body/S muted
  composer [row gap8 pad12,16,28,16 x-center] 390×92 bg:card border:line
    btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
      icon:plus
    input [row gap8 pad0,12,0,16 x-center] fill×44 bg:bg border:line r999
      "Write a message…" Body/M muted
    btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
      icon:send
  rect 390×844 #0a0f0d@45%
  bubble [row gap0 pad10,14,10,14] hug×hug bg:action
    "Ok, see you at Hapjeong exit 7 :)" Body/M action-ink
  message menu [col gap0 pad6,6,6,6] 200×hug bg:card border:line r14
    menu/Edit [row gap12 pad0,12,0,12 x-center] fill×44 r8
      icon:pencil
      "Edit" Label/M ink-strong
    menu/Copy [row gap12 pad0,12,0,12 x-center] fill×44 r8
      icon:copy
      "Copy" Label/M ink-strong
    menu/Delete [row gap12 pad0,12,0,12 x-center] fill×44 r8
      icon:trash
      "Delete" Label/M danger

## M10 · Chat — editing
M10 · Chat — editing 390×844 bg:bg r32
  content [col gap0 pad0,0,0,0] 390×hug
    status bar fill×44
    header [row gap8 pad0,8,0,4 x-center] fill×56
      btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chevron-left
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
      who [col gap0 pad0,0,0,0] fill×hug
        "Minji K." Label/M ink-strong
        "Usually replies within an hour" Body/S muted
      btn/more [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:more
    item strip [row gap12 pad12,16,12,16 x-center] fill×hug bg:card border:line
      photo 48×48 bg:image r8
      item text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Body/S ink
        "₩45,000"   18 ink-strong
      <Button Type=Secondary Size=M> 120×40 "Offer"
    messages [col gap8 pad24,16,24,16] fill×hug
      date [row gap0 pad0,0,0,0 center] fill×hug
        "Today 14:02" Meta muted
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Hi! Is the chair still available?" Body/M action-ink
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "Yes, it is. You can pick it up this weekend." Body/M ink
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Great. Would you take ₩40,000?"   15 action-ink
        "Editing…" Body/S muted
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble/deleted [row gap0 pad10,14,10,14] hug×hug border:line
          "This message was deleted" Body/S muted
  composer stack [col gap0 pad0,0,0,0] 390×hug
    editing bar [row gap10 pad10,16,10,16 x-center] fill×hug bg:brand-soft
      icon:pencil
      text [col gap0 pad0,0,0,0] fill×hug
        "Edit message" Label/S brand
        "Great. Would you take ₩40,000?"   13 muted
      icon:x
    composer [row gap8 pad12,16,28,16 x-center] fill×92 bg:card border:line
      btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
        icon:plus
      input [row gap8 pad0,12,0,16 x-center] fill×44 bg:bg border:brand r999
        "Great. Would you take ₩38,000?"   15 ink
      btn/save [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
        icon:check

## M11 · Report user
M11 · Report user [col gap20 pad56,16,28,16] 390×hug bg:bg r32
  head [row gap0 pad0,0,0,0 x-center] fill×hug
    "Report user" Heading/H2 ink-strong
    btn/x [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
      icon:x
  subject [row gap12 pad12,12,12,12 x-center] fill×hug bg:surface r12
    avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
      icon:user
    text [col gap2 pad0,0,0,0] fill×hug
      "Minji K." Label/M ink-strong
      "Member since 2025 · Seoul" Body/S muted
  reasons [col gap0 pad0,0,0,0] fill×hug
    "Why are you reporting Minji?" Label/M ink-strong
    list [col gap0 pad4,0,0,0] fill×hug
      reason [row gap12 pad0,0,0,0 x-center] fill×48
        radio/off 20×20 bg:card border:line r10
        "Scam or asked to pay outside the app" Body/M ink
      reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
        radio/on 20×20 bg:card border:brand r10
        "Didn't show up to the meet-up" Body/M ink-strong
      reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
        radio/off 20×20 bg:card border:line r10
        "Rude, hateful or harassing messages" Body/M ink
      reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
        radio/off 20×20 bg:card border:line r10
        "Selling prohibited items" Body/M ink
      reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
        radio/off 20×20 bg:card border:line r10
        "Professional seller posing as a person" Body/M ink
      reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
        radio/off 20×20 bg:card border:line r10
        "Something else" Body/M ink
  details [col gap8 pad0,0,0,0] fill×hug
    label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
      "Tell us what happened" Label/S ink-strong
      "Optional" Body/S muted
    textarea [col gap0 pad12,16,12,16] fill×88 bg:card border:line r8
      "What happened, and when? Screenshots help." Body/M muted
  block [row gap12 pad0,0,0,0] fill×hug
    box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:action r6
      icon:check
    text [col gap2 pad0,0,0,0] fill×hug
      "Also block Minji" Label/M ink-strong
      "You won't see each other's listings or messages." Body/S muted
  note [row gap10 pad12,12,12,12] fill×hug bg:brand-soft r12
    icon:shield-check
    "Minji won't know who reported. Our team review…" Body/S ink
  <Button Type=Primary Size=L> fill×48 "Submit report"

## M12 · Report listing
M12 · Report listing [col gap0 pad0,0,0,0] 390×844 bg:bg r32
  gallery 390×400 bg:image
    btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:chevron-left
    btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:share
    btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:heart
    counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
      "1 / 5" Body/S inv-ink
  body [col gap24 pad16,16,32,16] fill×hug
    seller card [col gap0 pad4,0,4,0] fill×hug r16
      who [row gap12 pad0,0,0,0 x-center] fill×hug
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
    head [col gap8 pad0,0,0,0] fill×hug
      "Wooden desk chair, solid and comfy" Heading/H2 ink-strong
      price row [row gap16 pad0,0,0,0 x-baseline] fill×hug
        "₩45,000"   32 ink-strong
        offer group [row gap12 pad0,0,0,0 x-center] hug×hug
          "Make offer" Label/M brand
      meta [row gap16 pad4,0,0,0 x-center] hug×hug
        meta/tag [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:tag
          "Furniture" Body/S muted
        meta/pin [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:pin
          "Mapo-gu, Seoul" Body/S muted
        meta/clock [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:clock
          "2h ago" Body/S muted
    rect fill×1 line
    about [col gap8 pad0,0,0,0] fill×hug
      "About this item" Heading/H3 ink-strong
      "Bought last spring for my one-room. Solid pine…" Body/M ink
      show more [row gap4 pad0,0,0,0 x-center] hug×hug
        "Show more" Label/S ink-strong
        icon:chevron-down
      stats [row gap12 pad4,0,0,0 x-center] hug×hug
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:chat
          "2 chats" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:heart
          "12 saves" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:eye
          "128 views" Body/S muted
    condition [row gap12 pad16,16,16,16 x-center] fill×hug bg:surface r12
      icon:shield-filled
      label [col gap2 pad0,0,0,0] hug×hug
        "Condition" Body/S muted
        <Condition Level=Good> hug×hug "Good"
      rect 1×36 line
      "Used but works perfectly. Light signs of wear." Body/S ink
    meet group [col gap10 pad0,0,0,0] fill×hug
      meet [row gap12 pad12,12,12,12 x-center] fill×hug bg:card border:line r12
        icon:pin
        text [col gap2 pad0,0,0,0] fill×hug
          "Meet near Hapjeong Station" Label/M ink-strong
          "Mapo-gu, Seoul" Body/S muted
          "Weekday evenings or weekends" Body/S brand
        map preview 72×56 bg:brand-soft r8
          rect 120×6 card
          rect 6×80 card
        icon:chevron-right
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this listing" Body/S muted
    more from seller [col gap12 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "More from Minji" Heading/H3 ink-strong
        view all [row gap2 pad0,0,0,0 x-center] hug×hug
          "View all" Label/S ink-strong
          icon:chevron-right
      grid [row gap12 pad0,0,0,0] fill×hug
        <ListingCard Size=Mobile Status=Available> 173×hug "Floor lamp + textbooks" "₩25,000" "12" "Good"
        <ListingCard Size=Mobile Status=Available> 173×hug "Winter puffer jacket" "₩70,000" "4" "Good"
  action bar [row gap16 pad12,16,28,16 x-center] fill×hug bg:card border:line
    btn/chat [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
      icon:chat
    price [col gap2 pad0,0,0,0] fill×hug
      "Price" Body/S muted
      "₩45,000"   18 ink-strong
    <Button Type=Primary Size=L> hug×48 "Chat with seller"
  rect 390×844 #0a0f0d@45%
  report sheet [col gap16 pad8,16,28,16] 390×hug bg:card
    grabber [row gap0 pad0,0,0,0 center] fill×hug
      rect 40×4 r2 line
    head [row gap0 pad0,0,0,0 x-center] fill×hug
      "Report this listing" Heading/H2 ink-strong
      btn/x [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:x
    subject [row gap12 pad12,12,12,12 x-center] fill×hug bg:surface r12
      photo 48×48 bg:image r8
      text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Label/M ink-strong
        "₩45,000 · Minji K."   13 muted
    reasons [col gap0 pad0,0,0,0] fill×hug
      "What's wrong with this listing?" Label/M ink-strong
      list [col gap0 pad4,0,0,0] fill×hug
        reason [row gap12 pad0,0,0,0 x-center] fill×48
          radio/on 20×20 bg:card border:brand r10
          "Prohibited item" Body/M ink-strong
        reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
          radio/off 20×20 bg:card border:line r10
          "Looks like a scam or fake" Body/M ink
        reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
          radio/off 20×20 bg:card border:line r10
          "Wrong category or misleading photos" Body/M ink
        reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
          radio/off 20×20 bg:card border:line r10
          "Item already sold" Body/M ink
        reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
          radio/off 20×20 bg:card border:line r10
          "Business ad, not a personal sale" Body/M ink
        reason [row gap12 pad0,0,0,0 x-center] fill×48 border:line
          radio/off 20×20 bg:card border:line r10
          "Something else" Body/M ink
    details [col gap8 pad0,0,0,0] fill×hug
      label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Tell us what happened" Label/S ink-strong
        "Optional" Body/S muted
      textarea [col gap0 pad12,16,12,16] fill×88 bg:card border:line r8
        "Anything that helps us check it." Body/M muted
    note [row gap10 pad12,12,12,12] fill×hug bg:brand-soft r12
      icon:shield-check
      "The seller won't know who reported. We review …" Body/S ink
    <Button Type=Primary Size=L> fill×48 "Submit report"

## M13 · Seller profile
M13 · Seller profile [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  status bar fill×44
  header [row gap0 pad0,16,0,4 x-center] fill×56
    btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44
      icon:chevron-left
    "Profile" Heading/H3 ink-strong
    spacer 44×44
  body [col gap24 pad8,16,32,16] fill×hug
    seller [row gap12 pad0,0,0,0 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
        icon:user
      name [col gap2 pad0,0,0,0] fill×hug
        name row [row gap6 pad0,0,0,0 x-center] hug×hug
          "Minji K." Label/M ink-strong
          icon:verified
        "★ 4.9 (23 reviews) · 18 sales · Seoul Member s…" Body/S muted
    tabs [row gap28 pad0,0,0,0] fill×hug border:line
      tab [col gap0 pad4,0,12,0] hug×hug border:ink-strong
        "Listings 4" Label/M ink-strong
      tab [col gap0 pad4,0,12,0] hug×hug
        "Reviews 23" Body/M muted
    grid [row gap12 pad0,0,0,0] fill×hug
      <ListingCard Size=Mobile Status=Available> 173×hug "Floor lamp + textbooks" "₩25,000" "9" "Good"
      <ListingCard Size=Mobile Status=Available> 173×hug "Winter puffer jacket" "₩70,000" "21" "Good"
      <ListingCard Size=Mobile Status=Available> 173×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "7" "New"
      <ListingCard Size=Mobile Status=Reserved> 173×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "15"
    report link [row gap6 pad0,0,0,0 x-center] hug×hug
      icon:flag
      "Report this user" Body/S muted

## M14 · Sign in
M14 · Sign in [col gap24 pad96,24,32,24] 390×844 bg:card
  content [col gap20 pad0,0,0,0] fill×hug
    "bozor" Heading/H2 ink-strong
    heading [col gap8 pad0,0,0,0] fill×hug
      "Welcome to Bozor" Heading/H1 ink-strong
      "Buy and sell secondhand with people across Kor…" Body/M muted
    btn/kakao [row gap10 pad0,16,0,16 center x-center] fill×52 bg:#fee500 r12
      icon:logo/kakao-symbol
      "Continue with Kakao" Label/M #191919
    btn/google [row gap10 pad0,16,0,16 center x-center] fill×52 bg:card border:line r12
      icon:logo/google-g
      "Continue with Google" Label/M ink-strong
    or [row gap12 pad0,0,0,0 x-center] fill×hug
      rect fill×1 line
      "or" Meta muted
      rect fill×1 line
    field [col gap8 pad0,0,0,0] fill×hug
      "Email" Label/S ink-strong
      input [row gap10 pad0,16,0,16 x-center] fill×52 bg:card border:line r12
        "you@example.com" Body/M muted
    <Button Type=Primary Size=L> fill×48 "Continue with email"
    "By continuing, you agree to our Terms of Servi…" Meta muted

## M15 · Email code
M15 · Email code [col gap24 pad56,24,32,24] 390×844 bg:card
  icon:chevron-left
  content [col gap20 pad0,0,0,0] fill×hug
    heading [col gap8 pad0,0,0,0] fill×hug
      "Check your email" Heading/H1 ink-strong
      "We sent a 6-digit code to cookie@gmail.com" Body/M muted
    code [row gap8 pad0,0,0,0] fill×hug
      digit [row gap0 pad0,0,0,0 center x-center] 40×56 bg:card border:line r12
        "4" Heading/H2 ink-strong
      digit [row gap0 pad0,0,0,0 center x-center] 40×56 bg:card border:line r12
        "8" Heading/H2 ink-strong
      digit [row gap0 pad0,0,0,0 center x-center] 40×56 bg:card border:line r12
        "2" Heading/H2 ink-strong
      digit [row gap0 pad0,0,0,0 center x-center] 40×56 bg:card border:ink-strong r12
      digit [row gap0 pad0,0,0,0 center x-center] 40×56 bg:card border:line r12
      digit [row gap0 pad0,0,0,0 center x-center] 40×56 bg:card border:line r12
    meta [row gap0 pad0,0,0,0] fill×hug
      "Resend code in 0:24" Body/S muted
      "Change email" Body/S ink
    <Button Type=Primary Size=L> fill×48 "Verify"

## M16 · Finish profile
M16 · Finish profile [col gap24 pad56,24,32,24] 390×844 bg:card
  icon:chevron-left
  content [col gap20 pad0,0,0,0] fill×hug
    heading [col gap8 pad0,0,0,0] fill×hug
      "Finish your profile" Heading/H1 ink-strong
      "This is how other people see you on Bozor." Body/M muted
    photo [row gap16 pad0,0,0,0 x-center] hug×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 80×80 bg:surface r40
        icon:camera
      txt [col gap4 pad0,0,0,0] hug×hug
        "Add a photo" Label/M ink-strong
        "Optional · JPG or PNG" Body/S muted
    field [col gap8 pad0,0,0,0] fill×hug
      "Display name" Label/S ink-strong
      input [row gap10 pad0,16,0,16 x-center] fill×52 bg:card border:line r12
        "Cookie" Body/M ink
    field [col gap8 pad0,0,0,0] fill×hug
      "Your area" Label/S ink-strong
      input [row gap10 pad0,16,0,16 x-center] fill×52 bg:card border:line r12
        "Busan · Haeundae-gu" Body/M ink
        icon:chevron-down
    agree [row gap10 pad0,0,0,0] fill×hug
      checkbox [row gap0 pad0,0,0,0 center x-center] 20×20 bg:brand r6
        icon:check
      "I agree to the Terms of Service and Privacy Po…" Body/S ink
    <Button Type=Primary Size=L> fill×48 "Create account"

## M17 · Link Kakao to sell
M17 · Link Kakao to sell 390×844 bg:bg r32
  content [col gap0 pad44,0,0,0] 390×hug
    app bar [row gap0 pad0,16,0,16 space_between x-center] fill×56 bg:#ffffff
      "bozor" Heading/H2 ink-strong
      Frame [row gap4 pad0,0,0,0 x-center] hug×hug bg:#ffffff
        notifications [row gap0 pad0,0,0,0 center x-center] 44×44 bg:#ffffff
          icon:bell
    search block [col gap16 pad16,16,0,16] fill×hug bg:#ffffff
      "What are you looking for today?" Heading/H1 ink-strong
      search field [row gap12 pad0,6,0,16 x-center] fill×52 bg:card border:line r999
        icon:search
        "Bikes, desks, phones…" Body/M muted
        filters [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r999
          icon:sliders
      location [row gap6 pad0,0,0,0 x-center] hug×hug bg:#ffffff
        icon:pin
        "All of Korea" Label/S ink
        icon:chevron-down
    categories [row gap8 pad16,0,0,16] fill×hug bg:#ffffff
      <Chip State=Selected> hug×36 "All"
      <Chip State=Default> hug×36 "Furniture"
      <Chip State=Default> hug×36 "Electronics"
      <Chip State=Default> hug×36 "Kitchen"
      <Chip State=Default> hug×36 "Clothing"
      <Chip State=Default> hug×36 "Bikes"
    recent [col gap16 pad32,16,0,16] fill×hug bg:#ffffff
      section head [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug bg:#ffffff
        "Recently added" Heading/H3 ink-strong
        "See all" Label/S muted
      grid [row gap12 pad0,0,0,0] fill×hug bg:#ffffff
        <ListingCard Size=Mobile Status=Available> 173×hug "Wooden desk chair, solid and comfy" "₩45,000" "3" "Good"
        <ListingCard Size=Mobile Status=Available> 173×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "18" "New"
        <ListingCard Size=Mobile Status=Reserved> 173×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "12"
        <ListingCard Size=Mobile Status=Available> 173×hug "City bike with basket, new tires" "₩60,000" "4" "Good"
  tab bar [row gap0 pad0,8,20,8 space_between x-center] 390×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted
  rect 390×844 ink-strong
  sheet [col gap20 pad28,24,36,24] 390×hug bg:card
    icon [row gap0 pad0,0,0,0 center x-center] 56×56 bg:brand-soft r28
      icon:shield-check
    heading [col gap8 pad0,0,0,0] fill×hug
      "Link Kakao to start selling" Heading/H1 ink-strong
      "It keeps Bozor safe from fake accounts. We nev…" Body/M muted
    benefits [col gap12 pad0,0,0,0] fill×hug
      item [row gap10 pad0,0,0,0 x-center] fill×hug
        icon:check
        "Get a Verified badge on your listings" Body/M ink
      item [row gap10 pad0,0,0,0 x-center] fill×hug
        icon:check
        "One account per person, fewer scams" Body/M ink
      item [row gap10 pad0,0,0,0 x-center] fill×hug
        icon:check
        "We only receive your Kakao ID" Body/M ink
    btn/kakao [row gap10 pad0,16,0,16 center x-center] fill×52 bg:#fee500 r12
      icon:logo/kakao-symbol
      "Link with Kakao" Label/M #191919
    "Not now" Label/M muted

## M18 · Account settings
M18 · Account settings [col gap0 pad0,0,40,0] 390×hug bg:card
  header [row gap12 pad56,16,12,16 x-center] fill×hug
    icon:chevron-left
    "Account" Heading/H3 ink-strong
  body [col gap28 pad12,24,0,24] fill×hug
    photo [row gap16 pad0,0,0,0 x-center] hug×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 76×76 bg:surface r38
        icon:user
        cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
          icon:camera
      txt [col gap6 pad0,0,0,0] hug×hug
        "Cookie" Heading/H2 ink-strong
        badges [row gap6 pad0,0,0,0] hug×hug
          chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Kakao verified" Label/S #191919
        "Change photo" Label/M ink
    section/Profile [col gap0 pad0,0,0,0] fill×hug
      "Profile" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Display name" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Cookie" Body/M ink-strong
        "Edit" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Your area" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Busan · Haeundae-gu" Body/M ink-strong
        "Edit" Label/M ink
    section/Account [col gap0 pad0,0,0,0] fill×hug
      "Account" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Email" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "cookie@gmail.com" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
        "Change" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Verification" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Linked with Kakao" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
          "Your phone number stays with Kakao. To change …" Body/S muted
        "Switch account" Label/M ink
    section/Preferences [col gap0 pad0,0,0,0] fill×hug
      "Preferences" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Notifications" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Chats, offers and price drops" Body/M ink-strong
        switch [row gap0 pad3,0,0,21] 44×26 bg:brand r13
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Language" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "English" Body/M ink-strong
        "More coming soon" Body/S muted
    footer actions [col gap16 pad8,0,0,0] fill×hug
      "Log out" Label/M ink-strong
      "Delete account" Label/M danger

## M19 · Edit name
M19 · Edit name [col gap0 pad0,0,40,0] 390×844 bg:card
  header [row gap12 pad56,16,12,16 x-center] fill×hug
    icon:chevron-left
    "Account" Heading/H3 ink-strong
  body [col gap28 pad12,24,0,24] fill×hug
    photo [row gap16 pad0,0,0,0 x-center] hug×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 76×76 bg:surface r38
        icon:user
        cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
          icon:camera
      txt [col gap6 pad0,0,0,0] hug×hug
        "Cookie" Heading/H2 ink-strong
        badges [row gap6 pad0,0,0,0] hug×hug
          chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Kakao verified" Label/S #191919
        "Change photo" Label/M ink
    section/Profile [col gap0 pad0,0,0,0] fill×hug
      "Profile" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Display name" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Cookie" Body/M ink-strong
        "Edit" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Your area" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Busan · Haeundae-gu" Body/M ink-strong
        "Edit" Label/M ink
    section/Account [col gap0 pad0,0,0,0] fill×hug
      "Account" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Email" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "cookie@gmail.com" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
        "Change" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Verification" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Linked with Kakao" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
          "Your phone number stays with Kakao. To change …" Body/S muted
        "Switch account" Label/M ink
    section/Preferences [col gap0 pad0,0,0,0] fill×hug
      "Preferences" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Notifications" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Chats, offers and price drops" Body/M ink-strong
        switch [row gap0 pad3,0,0,21] 44×26 bg:brand r13
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Language" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "English" Body/M ink-strong
        "More coming soon" Body/S muted
    footer actions [col gap16 pad8,0,0,0] fill×hug
      "Log out" Label/M ink-strong
      "Delete account" Label/M danger
  rect 390×844 ink-strong
  sheet [col gap20 pad24,24,36,24] 390×hug bg:card
    head [row gap0 pad0,0,0,0 x-center] fill×hug
      "Edit display name" Heading/H2 ink-strong
      icon:x
    input [row gap0 pad0,16,0,16 x-center] fill×52 bg:card border:ink-strong r12
      "Cookie Aslanov" Body/M ink-strong
      "14/30" Meta muted
    "Use the name people know you by. You can chang…" Body/S muted
    <Button Type=Primary Size=L> fill×48 "Save"

## M21 · Account – warned
M21 · Account – warned [col gap0 pad0,0,40,0] 390×hug bg:card
  header [row gap12 pad56,16,12,16 x-center] fill×hug
    icon:chevron-left
    "Account" Heading/H3 ink-strong
  body [col gap28 pad12,24,0,24] fill×hug
    status/warn [col gap10 pad16,16,16,16] fill×hug bg:cond/fair-bg r14
      head [row gap10 pad0,0,0,0 x-center] fill×hug
        icon:flag
        "You received a warning" Label/M cond/fair-ink
      "Reason: rude or harassing messages (Nov 29). P…" Body/S ink
      links [row gap16 pad0,0,0,0 x-center] hug×hug
        "Appeal this decision" Label/M ink-strong
        "Community rules" Label/M muted
    photo [row gap16 pad0,0,0,0 x-center] hug×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 76×76 bg:surface r38
        icon:user
        cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
          icon:camera
      txt [col gap6 pad0,0,0,0] hug×hug
        "Cookie" Heading/H2 ink-strong
        badges [row gap6 pad0,0,0,0] hug×hug
          chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Kakao verified" Label/S #191919
        "Change photo" Label/M ink
    section/Profile [col gap0 pad0,0,0,0] fill×hug
      "Profile" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Display name" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Cookie" Body/M ink-strong
        "Edit" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Your area" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Busan · Haeundae-gu" Body/M ink-strong
        "Edit" Label/M ink
    section/Account [col gap0 pad0,0,0,0] fill×hug
      "Account" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Email" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "cookie@gmail.com" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
        "Change" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Verification" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Linked with Kakao" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
          "Your phone number stays with Kakao. To change …" Body/S muted
        "Switch account" Label/M ink
    section/Preferences [col gap0 pad0,0,0,0] fill×hug
      "Preferences" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Notifications" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Chats, offers and price drops" Body/M ink-strong
        switch [row gap0 pad3,0,0,21] 44×26 bg:brand r13
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Language" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "English" Body/M ink-strong
        "More coming soon" Body/S muted
    footer actions [col gap16 pad8,0,0,0] fill×hug
      "Log out" Label/M ink-strong
      "Delete account" Label/M danger

## M22 · Account – suspended
M22 · Account – suspended [col gap0 pad0,0,40,0] 390×hug bg:card
  header [row gap12 pad56,16,12,16 x-center] fill×hug
    icon:chevron-left
    "Account" Heading/H3 ink-strong
  body [col gap28 pad12,24,0,24] fill×hug
    status/susp [col gap10 pad16,16,16,16] fill×hug bg:#fde8e8 r14
      head [row gap10 pad0,0,0,0 x-center] fill×hug
        icon:shield
        "Your account is suspended for 7 days" Label/M danger
      "Reason: didn't show up to 2 meet-ups. Suspende…" Body/S ink
      rules [col gap6 pad0,0,0,0] fill×hug
        r [row gap8 pad0,0,0,0 x-center] fill×hug
          icon:check
          "You can still browse and save listings" Body/S ink
        r [row gap8 pad0,0,0,0 x-center] fill×hug
          icon:x
          "You can't chat, make offers or post listings" Body/S ink
      links [row gap16 pad0,0,0,0 x-center] hug×hug
        "Appeal this decision" Label/M ink-strong
        "Community rules" Label/M muted
    photo [row gap16 pad0,0,0,0 x-center] hug×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 76×76 bg:surface r38
        icon:user
        cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
          icon:camera
      txt [col gap6 pad0,0,0,0] hug×hug
        "Cookie" Heading/H2 ink-strong
        badges [row gap6 pad0,0,0,0] hug×hug
          chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Kakao verified" Label/S #191919
        "Change photo" Label/M ink
    section/Profile [col gap0 pad0,0,0,0] fill×hug
      "Profile" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Display name" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Cookie" Body/M ink-strong
        "Edit" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Your area" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Busan · Haeundae-gu" Body/M ink-strong
        "Edit" Label/M ink
    section/Account [col gap0 pad0,0,0,0] fill×hug
      "Account" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Email" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "cookie@gmail.com" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
        "Change" Label/M ink
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Verification" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Linked with Kakao" Body/M ink-strong
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:brand-soft r999
              icon:check
              "Verified" Label/S brand
          "Your phone number stays with Kakao. To change …" Body/S muted
        "Switch account" Label/M ink
    section/Preferences [col gap0 pad0,0,0,0] fill×hug
      "Preferences" Heading/H3 ink-strong
      sp [row gap0 pad0,0,0,0] 1×8
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Notifications" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "Chats, offers and price drops" Body/M ink-strong
        switch [row gap0 pad3,0,0,21] 44×26 bg:brand r13
      row [row gap12 pad14,0,14,0 x-center] fill×hug border:line
        text [col gap4 pad0,0,0,0] fill×hug
          "Language" Body/S muted
          value [row gap8 pad0,0,0,0 x-center] hug×hug
            "English" Body/M ink-strong
        "More coming soon" Body/S muted
    footer actions [col gap16 pad8,0,0,0] fill×hug
      "Log out" Label/M ink-strong
      "Delete account" Label/M danger

## M23 · Suspended – can't chat
M23 · Suspended – can't chat [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  gallery 390×400 bg:image
    btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:chevron-left
    btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:share
    btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
      icon:heart
    counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
      "1 / 5" Body/S inv-ink
  body [col gap24 pad16,16,32,16] fill×hug
    seller card [col gap0 pad4,0,4,0] fill×hug r16
      who [row gap12 pad0,0,0,0 x-center] fill×hug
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
    head [col gap8 pad0,0,0,0] fill×hug
      "Wooden desk chair, solid and comfy" Heading/H2 ink-strong
      price row [row gap16 pad0,0,0,0 x-baseline] fill×hug
        "₩45,000"   32 ink-strong
        offer group [row gap12 pad0,0,0,0 x-center] hug×hug
          "Make offer" Label/M brand
      meta [row gap16 pad4,0,0,0 x-center] hug×hug
        meta/tag [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:tag
          "Furniture" Body/S muted
        meta/pin [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:pin
          "Mapo-gu, Seoul" Body/S muted
        meta/clock [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:clock
          "2h ago" Body/S muted
    rect fill×1 line
    about [col gap8 pad0,0,0,0] fill×hug
      "About this item" Heading/H3 ink-strong
      "Bought last spring for my one-room. Solid pine…" Body/M ink
      show more [row gap4 pad0,0,0,0 x-center] hug×hug
        "Show more" Label/S ink-strong
        icon:chevron-down
      stats [row gap12 pad4,0,0,0 x-center] hug×hug
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:chat
          "2 chats" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:heart
          "12 saves" Body/S muted
        stat [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:eye
          "128 views" Body/S muted
    condition [row gap12 pad16,16,16,16 x-center] fill×hug bg:surface r12
      icon:shield-filled
      label [col gap2 pad0,0,0,0] hug×hug
        "Condition" Body/S muted
        <Condition Level=Good> hug×hug "Good"
      rect 1×36 line
      "Used but works perfectly. Light signs of wear." Body/S ink
    meet group [col gap10 pad0,0,0,0] fill×hug
      meet [row gap12 pad12,12,12,12 x-center] fill×hug bg:card border:line r12
        icon:pin
        text [col gap2 pad0,0,0,0] fill×hug
          "Meet near Hapjeong Station" Label/M ink-strong
          "Mapo-gu, Seoul" Body/S muted
          "Weekday evenings or weekends" Body/S brand
        map preview 72×56 bg:brand-soft r8
          rect 120×6 card
          rect 6×80 card
        icon:chevron-right
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this listing" Body/S muted
    more from seller [col gap12 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "More from Minji" Heading/H3 ink-strong
        view all [row gap2 pad0,0,0,0 x-center] hug×hug
          "View all" Label/S ink-strong
          icon:chevron-right
      grid [row gap12 pad0,0,0,0] fill×hug
        <ListingCard Size=Mobile Status=Available> 173×hug "Floor lamp + textbooks" "₩25,000" "9" "Good"
        <ListingCard Size=Mobile Status=Available> 173×hug "Winter puffer jacket" "₩70,000" "21" "Good"
  action bar [row gap16 pad12,16,28,16 x-center] fill×hug bg:card border:line
    btn/chat [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
      icon:chat
    price [col gap2 pad0,0,0,0] fill×hug
      "Price" Body/S muted
      "₩45,000"   18 ink-strong
    <Button Type=Primary Size=L> hug×48 "Chat with seller"
  rect 390×1598 ink-strong
  sheet [col gap16 pad28,24,36,24] 390×hug bg:card
    icon [row gap0 pad0,0,0,0 center x-center] 56×56 bg:#fde8e8 r28
      icon:shield
    "You can't chat right now" Heading/H2 ink-strong
    "Your account is suspended until Dec 6 (6 days …" Body/M muted
    <Button Type=Primary Size=L> fill×48 "Got it"
    links [row gap16 pad0,0,0,0 center] fill×hug
      "Appeal this decision" Label/M ink-strong

## M24 · My page
M24 · My page [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap0 pad56,24,8,24 x-center] fill×hug
    "Me" Heading/H1 ink-strong
    icon:bell
  body [col gap20 pad12,24,12,24] fill×fill
    profile [row gap14 pad0,0,0,0 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 60×60 bg:surface r30
        icon:user
      t [col gap4 pad0,0,0,0] fill×hug
        name [row gap6 pad0,0,0,0 x-center] hug×hug
          "Cookie" Heading/H2 ink-strong
          kakao [row gap4 pad2,6,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Verified" Label/S #191919
        meta [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:star
          "4.8 (5) · 3 sold · Busan" Body/S muted
    shortcuts [row gap10 pad0,0,0,0] fill×hug
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:heart
        "Saved" Label/S ink-strong
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:star
        "Reviews" Label/S ink-strong
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:sliders
        "Settings" Label/S ink-strong
    sec [row gap0 pad0,0,0,0 x-center] fill×hug
      "My listings" Heading/H3 ink-strong
      "+ Sell an item" Label/M brand
    tabs [row gap24 pad0,0,0,0] fill×hug border:line
      tab [col gap0 pad0,0,12,0] hug×hug border:ink-strong
        "Active 2" Label/M ink-strong
      tab [col gap0 pad0,0,12,0] hug×hug
        "Reserved 1" Body/M muted
      tab [col gap0 pad0,0,12,0] hug×hug
        "Sold 3" Body/M muted
    list [col gap0 pad0,0,0,0] fill×hug
      my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        img 64×64 r10
        t [col gap4 pad0,0,0,0] fill×hug
          top [row gap6 pad0,0,0,0 x-center] hug×hug
            "City bike with basket" Label/M ink-strong
          "₩60,000" Price/M ink-strong
          stats [row gap12 pad0,0,0,0] hug×hug
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:eye
              "142" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:chat
              "4" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:heart
              "9" Meta muted
        icon:more
      my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        img 64×64 r10
        t [col gap4 pad0,0,0,0] fill×hug
          top [row gap6 pad0,0,0,0 x-center] hug×hug
            "Winter puffer jacket" Label/M ink-strong
          "₩70,000" Price/M ink-strong
          stats [row gap12 pad0,0,0,0] hug×hug
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:eye
              "88" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:chat
              "2" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:heart
              "5" Meta muted
        icon:more
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted

## M25 · Listing actions
M25 · Listing actions [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap0 pad56,24,8,24 x-center] fill×hug
    "Me" Heading/H1 ink-strong
    icon:bell
  body [col gap20 pad12,24,12,24] fill×fill
    profile [row gap14 pad0,0,0,0 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 60×60 bg:surface r30
        icon:user
      t [col gap4 pad0,0,0,0] fill×hug
        name [row gap6 pad0,0,0,0 x-center] hug×hug
          "Cookie" Heading/H2 ink-strong
          kakao [row gap4 pad2,6,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Verified" Label/S #191919
        meta [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:star
          "4.8 (5) · 3 sold · Busan" Body/S muted
    shortcuts [row gap10 pad0,0,0,0] fill×hug
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:heart
        "Saved" Label/S ink-strong
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:star
        "Reviews" Label/S ink-strong
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:sliders
        "Settings" Label/S ink-strong
    sec [row gap0 pad0,0,0,0 x-center] fill×hug
      "My listings" Heading/H3 ink-strong
      "+ Sell an item" Label/M brand
    tabs [row gap24 pad0,0,0,0] fill×hug border:line
      tab [col gap0 pad0,0,12,0] hug×hug border:ink-strong
        "Active 2" Label/M ink-strong
      tab [col gap0 pad0,0,12,0] hug×hug
        "Reserved 1" Body/M muted
      tab [col gap0 pad0,0,12,0] hug×hug
        "Sold 3" Body/M muted
    list [col gap0 pad0,0,0,0] fill×hug
      my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        img 64×64 r10
        t [col gap4 pad0,0,0,0] fill×hug
          top [row gap6 pad0,0,0,0 x-center] hug×hug
            "City bike with basket" Label/M ink-strong
          "₩60,000" Price/M ink-strong
          stats [row gap12 pad0,0,0,0] hug×hug
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:eye
              "142" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:chat
              "4" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:heart
              "9" Meta muted
        icon:more
      my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        img 64×64 r10
        t [col gap4 pad0,0,0,0] fill×hug
          top [row gap6 pad0,0,0,0 x-center] hug×hug
            "Winter puffer jacket" Label/M ink-strong
          "₩70,000" Price/M ink-strong
          stats [row gap12 pad0,0,0,0] hug×hug
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:eye
              "88" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:chat
              "2" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:heart
              "5" Meta muted
        icon:more
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted
  rect 390×844 ink-strong
  sheet [col gap16 pad24,24,36,24] 390×hug bg:card
    item [row gap12 pad0,0,0,0 x-center] fill×hug
      img 48×48 r10
      t [col gap2 pad0,0,0,0] hug×hug
        "City bike with basket" Label/M ink-strong
        "₩60,000 · 4 chats" Body/S muted
    actions [col gap0 pad0,0,0,0] fill×hug
      action [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        icon:pencil
        "Edit listing" Body/L ink-strong
      action [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        icon:clock
        "Mark as reserved" Body/L ink-strong
      action [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        icon:check
        "Mark as sold" Body/L ink-strong
      action [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        icon:share
        "Share" Body/L ink-strong
      action [row gap14 pad14,0,14,0 x-center] fill×hug
        icon:trash
        "Delete listing" Body/L danger

## M26 · Who bought it
M26 · Who bought it [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap0 pad56,24,8,24 x-center] fill×hug
    "Me" Heading/H1 ink-strong
    icon:bell
  body [col gap20 pad12,24,12,24] fill×fill
    profile [row gap14 pad0,0,0,0 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 60×60 bg:surface r30
        icon:user
      t [col gap4 pad0,0,0,0] fill×hug
        name [row gap6 pad0,0,0,0 x-center] hug×hug
          "Cookie" Heading/H2 ink-strong
          kakao [row gap4 pad2,6,2,6 x-center] hug×hug bg:#fee500 r999
            icon:logo/kakao-symbol
            "Verified" Label/S #191919
        meta [row gap4 pad0,0,0,0 x-center] hug×hug
          icon:star
          "4.8 (5) · 3 sold · Busan" Body/S muted
    shortcuts [row gap10 pad0,0,0,0] fill×hug
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:heart
        "Saved" Label/S ink-strong
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:star
        "Reviews" Label/S ink-strong
      sc [col gap6 pad14,12,14,12 x-center] fill×hug bg:surface r14
        icon:sliders
        "Settings" Label/S ink-strong
    sec [row gap0 pad0,0,0,0 x-center] fill×hug
      "My listings" Heading/H3 ink-strong
      "+ Sell an item" Label/M brand
    tabs [row gap24 pad0,0,0,0] fill×hug border:line
      tab [col gap0 pad0,0,12,0] hug×hug border:ink-strong
        "Active 2" Label/M ink-strong
      tab [col gap0 pad0,0,12,0] hug×hug
        "Reserved 1" Body/M muted
      tab [col gap0 pad0,0,12,0] hug×hug
        "Sold 3" Body/M muted
    list [col gap0 pad0,0,0,0] fill×hug
      my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        img 64×64 r10
        t [col gap4 pad0,0,0,0] fill×hug
          top [row gap6 pad0,0,0,0 x-center] hug×hug
            "City bike with basket" Label/M ink-strong
          "₩60,000" Price/M ink-strong
          stats [row gap12 pad0,0,0,0] hug×hug
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:eye
              "142" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:chat
              "4" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:heart
              "9" Meta muted
        icon:more
      my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
        img 64×64 r10
        t [col gap4 pad0,0,0,0] fill×hug
          top [row gap6 pad0,0,0,0 x-center] hug×hug
            "Winter puffer jacket" Label/M ink-strong
          "₩70,000" Price/M ink-strong
          stats [row gap12 pad0,0,0,0] hug×hug
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:eye
              "88" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:chat
              "2" Meta muted
            s [row gap4 pad0,0,0,0 x-center] hug×hug
              icon:heart
              "5" Meta muted
        icon:more
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted
  rect 390×844 ink-strong
  sheet [col gap16 pad24,24,36,24] 390×hug bg:card
    head [row gap0 pad0,0,0,0 x-center] fill×hug
      "Who bought it?" Heading/H2 ink-strong
      icon:x
    "Pick the buyer so you can review each other. T…" Body/M muted
    buyers [col gap0 pad0,0,0,0] fill×hug
      buyer [row gap12 pad12,12,12,12 x-center] fill×hug bg:surface r12
        avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
          icon:user
        t [col gap2 pad0,0,0,0] fill×hug
          "Jae S." Label/M ink-strong
          "Great, see you Saturday at Haeundae station!" Body/S muted
      buyer [row gap12 pad12,12,12,12 x-center] fill×hug r12
        avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
          icon:user
        t [col gap2 pad0,0,0,0] fill×hug
          "Linh T." Label/M ink-strong
          "Is the bike still available?" Body/S muted
      buyer [row gap12 pad12,12,12,12 x-center] fill×hug r12
        avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
          icon:user
        t [col gap2 pad0,0,0,0] fill×hug
          "Daniel P." Label/M ink-strong
          "Would you take ₩45,000?" Body/S muted
      buyer [row gap12 pad12,12,12,12 x-center] fill×hug r12
        avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
          icon:x
        t [col gap2 pad0,0,0,0] fill×hug
          "Someone outside Bozor" Label/M ink-strong
          "No review will be requested" Body/S muted
    <Button Type=Primary Size=L> fill×48 "Mark as sold"

## M27 · Chat – deal done
M27 · Chat – deal done 390×844 bg:bg r32
  content [col gap0 pad0,0,0,0] 390×hug
    status bar fill×44
    header [row gap8 pad0,8,0,4 x-center] fill×56
      btn/chevron-left [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chevron-left
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
      who [col gap0 pad0,0,0,0] fill×hug
        "Minji K." Label/M ink-strong
        "Usually replies within an hour" Body/S muted
      btn/more [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:more
    item strip [row gap12 pad12,16,12,16 x-center] fill×hug bg:card border:line
      photo 48×48 bg:image r8
      item text [col gap2 pad0,0,0,0] fill×hug
        "Wooden desk chair, solid and comfy" Body/S ink
        "₩45,000"   18 ink-strong
      <Button Type=Secondary Size=M> 120×40 "Sold"
    deal done [col gap10 pad14,16,14,16] fill×hug bg:cond/new-bg
      title row [row gap8 pad0,0,0,0 x-center] hug×hug
        icon:check
        "Deal done · Sold to Jae S." Label/M cond/new-ink
      "How did it go? Your review helps others trade …" Body/S ink
      <Button Type=Primary Size=M> 120×40 "Leave a review"
    messages [col gap8 pad24,16,24,16] fill×hug
      date [row gap0 pad0,0,0,0 center] fill×hug
        "Today 14:02" Meta muted
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Hi! Is the chair still available?" Body/M action-ink
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "Yes, it is. You can pick it up this weekend." Body/M ink
      out [col gap4 pad0,0,0,0 x-max] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:action
          "Great. Would you take ₩40,000?"   15 action-ink
        "Read 14:06" Meta muted
      in [col gap4 pad0,0,0,0] fill×hug
        bubble [row gap0 pad10,14,10,14] hug×hug bg:card border:line
          "₩42,000 and it's yours. Saturday at 2?"   15 ink
  composer [row gap8 pad12,16,28,16 x-center] 390×92 bg:card border:line
    btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
      icon:plus
    input [row gap8 pad0,12,0,16 x-center] fill×44 bg:bg border:line r999
      "Write a message…" Body/M muted
    btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
      icon:send

## M28 · Edit listing
M28 · Edit listing [col gap0 pad0,0,0,0] 390×hug bg:bg r32
  status bar fill×44
  header [row gap0 pad0,16,0,4 space_between x-center] fill×56
    btn/x [row gap0 pad0,0,0,0 center x-center] 44×44 r22
      icon:x
    "Edit listing" Heading/H3 ink-strong
    "Cancel" Label/S muted
  form [col gap24 pad16,16,32,16] fill×hug
    photos [col gap12 pad0,0,0,0] fill×hug
      label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Photos" Label/M ink-strong
        "Up to 5 · first is the cover" Body/S muted
      tiles [row gap12 pad0,0,0,0] hug×hug
        add photo [col gap4 pad0,0,0,0 center x-center] 96×96 bg:card border:muted r12
          icon:camera
          "2 / 5" Meta muted
        photo 96×96 bg:image r12
        photo 96×96 bg:image r12
    field/Title [col gap8 pad0,0,0,0] fill×hug
      "Title" Label/S ink-strong
      input [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        "Wooden desk chair, solid and comfy" Body/M ink
    field/Category [col gap8 pad0,0,0,0] fill×hug
      "Category" Label/S ink-strong
      input [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        "Furniture › Chairs" Body/M ink
        icon:chevron-down
    price group [col gap12 pad0,0,0,0] fill×hug
      field/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/S ink-strong
        input [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
          "₩" Inter Semi Bold 15 muted
          "45,000" Body/M ink
        "Similar chairs sold for ₩35,000–₩55,000"   13 muted
      accept offers [row gap12 pad0,0,0,0 space_between x-center] fill×44
        "Accept price offers" Body/M ink
        switch/on 44×26 bg:action r13
    condition [col gap8 pad0,0,0,0] fill×hug
      "Condition" Label/S ink-strong
      options [row gap8 pad0,0,0,0] fill×hug
        <Chip State=Default> hug×36 "New"
        <Chip State=Selected> hug×36 "Good"
        <Chip State=Default> hug×36 "Fair"
        <Chip State=Default> hug×36 "For parts"
      "Used but works perfectly. Light signs of wear." Body/S muted
    field/Description [col gap8 pad0,0,0,0] fill×hug
      "Description" Label/S ink-strong
      input [row gap8 pad14,16,0,16] fill×120 bg:card border:line r8
        "Size, how long you used it, any marks or fault…" Body/M muted
    meet spot [col gap8 pad0,0,0,0] fill×hug
      label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
        "Meet-up spot" Label/S ink-strong
        "In person only" Body/S muted
      search [row gap8 pad0,16,0,16 x-center] fill×52 bg:card border:line r8
        icon:search
        "Search a station or neighborhood" Body/M muted
      map fill×168 bg:brand-soft r12
        rect 420×10 card
        rect 420×8 card
        rect 10×240 card
        rect 8×240 card
        place label [row gap6 pad6,10,6,10 x-center] hug×hug bg:card r999
          icon:pin
          "Hapjeong Station, Mapo-gu" Label/S ink-strong
      use location [row gap6 pad0,0,0,0 x-center] hug×44
        icon:pin
        "Use my current location" Label/S brand
      "Buyers see the area, never your exact address." Body/S muted
  post bar [col gap0 pad12,16,28,16] fill×hug bg:card border:line
    <Button Type=Primary Size=L> fill×48 "Save changes"

## M29 · Chats
M29 · Chats [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    "Chats" Heading/H1 ink-strong
    icon:more
  body [col gap16 pad8,20,8,20] fill×fill
    search [row gap8 pad0,14,0,14 x-center] fill×44 bg:surface r12
      icon:search
      "Search chats" Body/M muted
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "All" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Buying" Label/S ink-strong
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Selling" Label/S ink-strong
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Unread 2" Label/S ink-strong
    list [col gap0 pad0,0,0,0] fill×hug
      chat row [row gap12 pad12,0,12,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
          icon:user
        t [col gap3 pad0,0,0,0] fill×hug
          top [row gap0 pad0,0,0,0] fill×hug
            "Minji K." Label/M ink-strong
            "14:08" Meta brand
          bottom [row gap8 pad0,0,0,0 x-center] fill×hug
            "₩42,000 and it's yours. Saturday at 2?" Body/S ink-strong
            circle [row gap0 pad0,0,0,0 center x-center] 20×20 bg:brand r10
              "2" Label/S card
        img 44×44 r8
      chat row [row gap12 pad12,0,12,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
          icon:user
        t [col gap3 pad0,0,0,0] fill×hug
          top [row gap0 pad0,0,0,0] fill×hug
            "Jae S." Label/M ink-strong
            "13:40" Meta muted
          bottom [row gap8 pad0,0,0,0 x-center] fill×hug
            "Great, see you Saturday at Haeundae station!" Body/S muted
        img 44×44 r8
      chat row [row gap12 pad12,0,12,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
          icon:user
        t [col gap3 pad0,0,0,0] fill×hug
          top [row gap0 pad0,0,0,0] fill×hug
            "Linh T." Label/M ink-strong
            "Yesterday" Meta brand
          bottom [row gap8 pad0,0,0,0 x-center] fill×hug
            "Is the bike still available?" Body/S ink-strong
            circle [row gap0 pad0,0,0,0 center x-center] 20×20 bg:brand r10
              "1" Label/S card
        img 44×44 r8
      chat row [row gap12 pad12,0,12,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
          icon:user
        t [col gap3 pad0,0,0,0] fill×hug
          top [row gap0 pad0,0,0,0] fill×hug
            "Daniel P." Label/M ink-strong
            "Nov 26" Meta muted
          bottom [row gap8 pad0,0,0,0 x-center] fill×hug
            "Would you take ₩45,000?" Body/S muted
        img 44×44 r8
      chat row [row gap12 pad12,0,12,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
          icon:user
        t [col gap3 pad0,0,0,0] fill×hug
          top [row gap0 pad0,0,0,0] fill×hug
            "Sora L." Label/M ink-strong
            "Nov 24" Meta muted
          bottom [row gap8 pad0,0,0,0 x-center] fill×hug
            "Thanks! Picked it up." Body/S muted
        img 44×44 r8
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted

## M30 · Saved
M30 · Saved [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    "Saved" Heading/H1 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Available" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Sold" Label/S ink-strong
    grid [row gap12 pad0,0,0,0] fill×hug
      <ListingCard Size=Mobile Status=Available> 169×hug "Wooden desk chair, solid and comfy" "₩45,000" "7" "Good"
      <ListingCard Size=Mobile Status=Available> 169×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "15" "New"
      <ListingCard Size=Mobile Status=Reserved> 169×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "3"
      <ListingCard Size=Mobile Status=Available> 169×hug "City bike with basket, new tires" "₩60,000" "18" "Good"
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted

## M31 · Search results
M31 · Search results [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    icon:chevron-left
    "Search" Heading/H3 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    search [row gap8 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r12
      icon:search
      "desk" Body/M ink-strong
      icon:x
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r999
        icon:sliders
        "Filters 2" Label/S ink-strong
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Furniture" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Good or better" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Newest ▾" Label/S ink-strong
    grid [row gap12 pad0,0,0,0] fill×hug
      <ListingCard Size=Mobile Status=Available> 169×hug "Wooden desk chair, solid and comfy" "₩45,000" "12" "Good"
      <ListingCard Size=Mobile Status=Available> 169×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "4" "New"
      <ListingCard Size=Mobile Status=Reserved> 169×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "9"
      <ListingCard Size=Mobile Status=Available> 169×hug "City bike with basket, new tires" "₩60,000" "21" "Good"

## M32 · Filters
M32 · Filters [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    icon:chevron-left
    "Search" Heading/H3 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    search [row gap8 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r12
      icon:search
      "desk" Body/M ink-strong
      icon:x
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r999
        icon:sliders
        "Filters 2" Label/S ink-strong
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Furniture" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Good or better" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Newest ▾" Label/S ink-strong
    grid [row gap12 pad0,0,0,0] fill×hug
      <ListingCard Size=Mobile Status=Available> 169×hug "Wooden desk chair, solid and comfy" "₩45,000" "7" "Good"
      <ListingCard Size=Mobile Status=Available> 169×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "15" "New"
      <ListingCard Size=Mobile Status=Reserved> 169×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "3"
      <ListingCard Size=Mobile Status=Available> 169×hug "City bike with basket, new tires" "₩60,000" "18" "Good"
  rect 390×844 ink-strong
  sheet [col gap20 pad24,24,32,24] 390×hug bg:card
    head [row gap0 pad0,0,0,0 x-center] fill×hug
      "Filters" Heading/H2 ink-strong
      icon:x
    group/Category [col gap10 pad0,0,0,0] fill×hug
      "Category" Label/M ink-strong
      chips [row gap8 pad0,0,0,0] fill×hug
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "All" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
          "Furniture" Label/S card
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Electronics" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Kitchen" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Clothing" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Bikes" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Books" Label/S ink-strong
    group/Price [col gap10 pad0,0,0,0] fill×hug
      "Price" Label/M ink-strong
      range [row gap10 pad0,0,0,0] fill×hug
        input [row gap0 pad0,14,0,14 x-center] 30×48 border:line r12
          "Min ₩" Body/M muted
        input [row gap0 pad0,14,0,14 x-center] 30×48 border:line r12
          "Max ₩" Body/M muted
    group/Condition [col gap10 pad0,0,0,0] fill×hug
      "Condition" Label/M ink-strong
      chips [row gap8 pad0,0,0,0] hug×hug
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
          "New" Label/S card
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
          "Good" Label/S card
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Fair" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "For parts" Label/S ink-strong
    group/Area [col gap10 pad0,0,0,0] fill×hug
      "Area" Label/M ink-strong
      select [row gap8 pad0,14,0,14 x-center] fill×48 border:line r12
        icon:pin
        "All of Korea" Body/M ink
        icon:chevron-right
    group/Sort by [col gap10 pad0,0,0,0] fill×hug
      "Sort by" Label/M ink-strong
      chips [row gap8 pad0,0,0,0] hug×hug
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
          "Newest" Label/S card
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Price: low to high" Label/S ink-strong
        chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
          "Price: high to low" Label/S ink-strong
    actions [row gap12 pad0,0,0,0 x-center] fill×hug
      "Reset" Label/M ink-strong
      sp [row gap0 pad0,0,0,0] fill×hug
      <Button Type=Primary Size=L> 120×48 "Show results"

## M33 · Notifications
M33 · Notifications [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    icon:chevron-left
    "Notifications" Heading/H3 ink-strong
    "Mark all read" Label/S brand
  body [col gap16 pad8,20,8,20] fill×fill
    "Today" Label/S muted
    group [col gap0 pad0,0,0,0] fill×hug
      notification [row gap12 pad12,0,12,0] fill×hug
        circle [row gap0 pad0,0,0,0 center x-center] 40×40 bg:cond/good-bg r20
          icon:tag
        t [col gap2 pad0,0,0,0] fill×hug
          "Linh T. made an offer" Label/M ink-strong
          "₩55,000 for City bike with basket" Body/S muted
          "12 min" Meta muted
      notification [row gap12 pad12,0,12,0] fill×hug
        circle [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
          icon:chat
        t [col gap2 pad0,0,0,0] fill×hug
          "New message from Minji K." Label/M ink-strong
          "₩42,000 and it's yours. Saturday at 2?" Body/S muted
          "1 h" Meta muted
      notification [row gap12 pad12,0,12,0] fill×hug
        circle [row gap0 pad0,0,0,0 center x-center] 40×40 bg:cond/fair-bg r20
          icon:star
        t [col gap2 pad0,0,0,0] fill×hug
          "Leave a review for Jae S." Body/M ink-strong
          "You sold Rice cooker + kettle set" Body/S muted
          "3 h" Meta muted
    "Earlier" Label/S muted
    group [col gap0 pad0,0,0,0] fill×hug
      notification [row gap12 pad12,0,12,0] fill×hug
        circle [row gap0 pad0,0,0,0 center x-center] 40×40 bg:#fde8e8 r20
          icon:heart
        t [col gap2 pad0,0,0,0] fill×hug
          "Price drop on a saved item" Body/M ink-strong
          "Floor lamp + textbooks is now ₩20,000" Body/S muted
          "Yesterday" Meta muted
      notification [row gap12 pad12,0,12,0] fill×hug
        circle [row gap0 pad0,0,0,0 center x-center] 40×40 bg:cond/new-bg r20
          icon:check
        t [col gap2 pad0,0,0,0] fill×hug
          "Jae S. left you a review" Body/M ink-strong
          "★ 5.0 · Quick replies, easy meet-up" Body/S muted
          "Nov 28" Meta muted
      notification [row gap12 pad12,0,12,0] fill×hug
        circle [row gap0 pad0,0,0,0 center x-center] 40×40 bg:cond/fair-bg r20
          icon:flag
        t [col gap2 pad0,0,0,0] fill×hug
          "You received a warning" Body/M ink-strong
          "Tap to read why and how to appeal" Body/S muted
          "Nov 29" Meta muted

## M34 · Search – no results
M34 · Search – no results [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    icon:chevron-left
    "Search" Heading/H3 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    search [row gap8 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r12
      icon:search
      "standing desk walnut" Body/M ink-strong
      icon:x
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r999
        icon:sliders
        "Filters 2" Label/S ink-strong
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Furniture" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Good or better" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Newest ▾" Label/S ink-strong
    empty state [col gap14 pad80,8,40,8 x-center] fill×hug
      circle [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
        icon:search
      "No results for “standing desk walnut”" Heading/H2 ink-strong
      "Try fewer words, check the spelling, or remove…" Body/M muted
      <Button Type=Primary Size=M> 120×40 "Clear filters"

## M35 · Chats – empty
M35 · Chats – empty [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    "Chats" Heading/H1 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    empty state [col gap14 pad80,8,40,8 x-center] fill×hug
      circle [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
        icon:chat
      "No chats yet" Heading/H2 ink-strong
      "When you message a seller or someone asks abou…" Body/M muted
      <Button Type=Primary Size=M> 120×40 "Browse listings"
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted

## M36 · Saved – empty
M36 · Saved – empty [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    "Saved" Heading/H1 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    empty state [col gap14 pad80,8,40,8 x-center] fill×hug
      circle [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
        icon:heart
      "Nothing saved yet" Heading/H2 ink-strong
      "Tap the heart on any listing to keep it here a…" Body/M muted
      <Button Type=Primary Size=M> 120×40 "Browse listings"
  tab bar [row gap0 pad0,8,20,8 space_between x-center] fill×84 bg:card border:line
    tab/Home [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:home
      "Home" Label/S ink-strong
    tab/Saved [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:heart
      "Saved" Label/S muted
    tab/Sell [col gap0 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      Frame [row gap0 pad0,0,0,0 center x-center] 48×48 bg:action r999
        icon:plus
    tab/Chats [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:chat
      "Chats" Label/S muted
    tab/Me [col gap4 pad0,0,0,0 center x-center] 70×56 bg:#ffffff
      icon:user
      "Me" Label/S muted

## M37 · Area picker
M37 · Area picker [col gap0 pad0,0,0,0] 390×844 bg:card
  header [row gap12 pad56,20,12,20 x-center] fill×hug
    icon:chevron-left
    "Search" Heading/H3 ink-strong
  body [col gap16 pad8,20,8,20] fill×fill
    search [row gap8 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r12
      icon:search
      "desk" Body/M ink-strong
      icon:x
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r999
        icon:sliders
        "Filters 2" Label/S ink-strong
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Furniture" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Good or better" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Newest ▾" Label/S ink-strong
    grid [row gap12 pad0,0,0,0] fill×hug
      <ListingCard Size=Mobile Status=Available> 169×hug "Wooden desk chair, solid and comfy" "₩45,000" "12" "Good"
      <ListingCard Size=Mobile Status=Available> 169×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "4" "New"
      <ListingCard Size=Mobile Status=Reserved> 169×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "9"
      <ListingCard Size=Mobile Status=Available> 169×hug "City bike with basket, new tires" "₩60,000" "21" "Good"
  rect 390×844 ink-strong
  sheet [col gap14 pad24,24,32,24] 390×hug bg:card
    head [row gap10 pad0,0,0,0 x-center] fill×hug
      icon:chevron-left
      "Busan" Heading/H2 ink-strong
      icon:x
    search [row gap8 pad0,14,0,14 x-center] fill×44 bg:surface r12
      icon:search
      "Search a district or station" Body/M muted
    current [row gap8 pad0,0,0,0 x-center] hug×hug
      icon:pin
      "Use my current location" Label/M brand
    districts [col gap0 pad0,0,0,0] fill×hug
      row [row gap10 pad14,0,14,0 x-center] fill×hug border:line
        "All of Busan" Body/M ink
      row [row gap10 pad14,0,14,0 x-center] fill×hug border:line
        "Haeundae-gu" Label/M ink-strong
        icon:check
      row [row gap10 pad14,0,14,0 x-center] fill×hug border:line
        "Nam-gu" Body/M ink
      row [row gap10 pad14,0,14,0 x-center] fill×hug border:line
        "Busanjin-gu" Body/M ink
      row [row gap10 pad14,0,14,0 x-center] fill×hug border:line
        "Suyeong-gu" Body/M ink
      row [row gap10 pad14,0,14,0 x-center] fill×hug border:line
        "Geumjeong-gu" Body/M ink
    <Button Type=Primary Size=L> fill×48 "Done"