# Figma spec: 03 Desktop (1440)
Exported from "Bozor — C2C Marketplace UI (v1)". Read with docs/design-tokens.css and docs/design-map.md.

Legend:
- Frame line: Name [row|col gapN padTop,Right,Bottom,Left align x-crossAlign] W×H bg:token border:token rN
- W×H: number = fixed px, fill = fill parent, hug = fit content
- "text" TextStyle colorToken
- <Component Prop=Value> W×H "texts inside" = instance of a component from 01 Foundations
- icon:name = icon component; img = photo; colours are variable names from design-tokens.css (hex if unbound)

## D1 · Home
D1 · Home [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap12 pad48,120,40,120] fill×hug
    "Second-hand across Korea" Meta muted
    "Good things, second time around" Display/L ink-strong
    "Buy and sell with people all over Korea, in yo…" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    filters [col gap32 pad0,0,0,0] 240×hug
      filter/Location [col gap8 pad0,0,0,0] fill×hug
        "Location" Label/M ink-strong
        select [row gap8 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
          icon:pin
          "All of Korea" Body/M ink
          icon:chevron-down
      filter/Category [col gap8 pad0,0,0,0] fill×hug
        "Category" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 bg:surface r8
          "All items" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Furniture" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Electronics" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Kitchen" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Clothing" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Bikes" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Books" Body/M ink
      filter/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/M ink-strong
        range [row gap8 pad0,0,0,0] fill×hug
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Min ₩"   15 muted
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Max ₩"   15 muted
      filter/Condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "New" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Good" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Fair" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "For parts" Label/M ink-strong
    results [col gap24 pad0,0,0,0] fill×hug
      toolbar [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "Recently added" Heading/H2 ink-strong
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Newest first" Label/S ink
          icon:chevron-down
      grid [row gap24 pad0,0,0,0] fill×hug
        <ListingCard Size=Desktop Status=Available> 210×hug "Wooden desk chair, solid and comfy" "₩45,000" "7" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "15" "New"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "3"
        <ListingCard Size=Desktop Status=Available> 210×hug "City bike with basket, new tires" "₩60,000" "18" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket, size M" "₩70,000" "12" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + English textbooks" "₩25,000" "4" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Desk chair, light wood" "₩35,000" "9" "Good"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Commuter bike, 7 speed" "₩55,000" "21"
      load more [col gap10 pad24,0,8,0 x-center] fill×hug
        <Button Type=Secondary Size=M> 220×40 "Load more items"
        "New listings are added every few minutes" Body/S muted
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Meta muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D2 · Listing detail
D2 · Listing detail [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  breadcrumb [row gap8 pad24,120,24,120 x-center] fill×hug
    "Home" Body/S muted
    icon:chevron-right
    "Furniture" Body/S muted
    icon:chevron-right
    "Chairs" Body/S ink
  main [row gap48 pad0,120,64,120] fill×hug
    gallery [col gap16 pad0,0,0,0] 664×hug
      photo 664×560 bg:image r16
        btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:share
        btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:heart
        counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
          "1 / 5" Body/S inv-ink
      thumbs [row gap16 pad0,0,0,0] hug×hug
        photo 154×116 bg:image border:brand r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
    panel [col gap24 pad0,0,0,0] fill×hug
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
        "Wooden desk chair, solid and comfy" Heading/H1 ink-strong
        price row [row gap16 pad0,0,0,0 x-baseline] hug×hug
          "₩45,000"   32 ink-strong
          offer group [row gap12 pad0,0,0,0] hug×hug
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
      about [col gap8 pad0,0,0,0] fill×hug
        "About this item" Heading/H3 ink-strong
        "Bought last spring for my one-room. Solid pine…" Body/L ink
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
      actions [row gap12 pad0,0,0,0 x-center] fill×hug
        <Button Type=Primary Size=L> fill×48 "Chat with seller"
        btn/heart [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
          icon:heart
      condition [row gap16 pad16,16,16,16 x-center] fill×hug bg:surface r12
        icon:shield-filled
        label [col gap2 pad0,0,0,0] hug×hug
          "Condition" Body/S muted
          <Condition Level=Good> hug×hug "Good"
        rect 1×36 line
        "Used but works perfectly. Light signs of wear." Body/M ink
      meet group [col gap10 pad0,0,0,0] fill×hug
        meet [row gap16 pad12,12,12,16 x-center] fill×hug bg:card border:line r12
          icon:pin
          text [col gap2 pad0,0,0,0] fill×hug
            "Meet near Hapjeong Station" Label/M ink-strong
            "Mapo-gu, Seoul" Body/S muted
            "Weekday evenings or weekends" Body/S brand
          map 120×80 bg:brand-soft r12
            rect 180×10 card
            rect 180×8 card
            rect 10×140 card
            rect 8×140 card
            rect 24×24 brand
          icon:chevron-right
        report link [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:flag
          "Report this listing" Body/S muted
  more [col gap24 pad0,120,96,120] fill×hug
    head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
      "More from Minji" Heading/H2 ink-strong
      view all [row gap4 pad0,0,0,0 x-center] hug×hug
        "View all" Label/M ink-strong
        icon:chevron-right
    grid [row gap24 pad0,0,0,0] hug×hug
      <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + textbooks" "₩25,000" "7" "Good"
      <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket" "₩70,000" "15" "Good"
      <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set" "₩30,000" "3"
      <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM" "₩380,000" "18" "New"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D3 · Chat
D3 · Chat [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap0 pad0,120,0,120] fill×fill bg:bg
    inbox [row gap0 pad0,0,0,0] fill×fill bg:card border:line
      conversations [col gap0 pad0,0,0,0] 360×fill bg:card border:line
        head [col gap12 pad20,20,16,20] fill×hug
          "Chats" Heading/H2 ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×40 bg:bg border:line r999
            icon:search
            "Search chats" Body/M muted
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug bg:surface
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Minji K." Label/M ink-strong
              spacer fill×1
              "14:08" Body/S muted
            "₩42,000 and it's yours. Saturday at 2?"   13 ink-strong
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Jae S." Label/M ink-strong
              spacer fill×1
              "Yesterday" Body/S muted
            "Is the bike still available?" Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Linh T." Label/M ink-strong
              spacer fill×1
              "Nov 26" Body/S muted
            "Thanks! Picked it up." Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Daniel P." Label/M ink-strong
              spacer fill×1
              "Nov 24" Body/S muted
            "Could you send one more photo?" Body/S muted
          photo 40×40 bg:image r8
      thread [col gap0 pad0,0,0,0] fill×fill bg:bg
        thread head [row gap12 pad16,20,16,24 x-center] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            name row [row gap6 pad0,0,0,0 x-center] hug×hug
              "Minji K." Label/M ink-strong
              icon:verified
            "Usually replies within an hour" Body/S muted
          btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 r20
            icon:more
        item strip [row gap12 pad12,24,12,24 x-center] fill×hug border:line
          photo 48×48 bg:image r8
          item text [col gap2 pad0,0,0,0] fill×hug
            "Wooden desk chair, solid and comfy" Label/M ink-strong
            "₩45,000"   18 ink-strong
          <Button Type=Secondary Size=M> 120×40 "View item"
        messages [col gap8 pad24,24,24,24] fill×fill
          date [row gap0 pad0,0,0,0 center] fill×hug
            "Today 14:02" Body/S muted
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Hi! Is the chair still available?" Body/M action-ink
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "Yes, it is. You can pick it up this weekend." Body/M ink
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Great. Would you take ₩40,000?"   15 action-ink
            "Read 14:06" Body/S muted
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "₩42,000 and it's yours. Saturday at 2?"   15 ink
        composer [row gap12 pad16,24,16,24 x-center] fill×hug border:line
          btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:plus
          input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
            "Write a message…" Body/M muted
          btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
            icon:send
      details [col gap24 pad28,24,28,24] 320×fill bg:card border:line
        seller [col gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 64×64 bg:surface r32
            icon:user
          name row [row gap6 pad0,0,0,0 x-center] hug×hug
            "Minji K." Heading/H3 ink-strong
            icon:verified
          rating [row gap6 pad0,0,0,0 x-center] hug×hug
            icon:star
            "4.9 · 23 reviews" Body/S muted
          stats [row gap0 pad12,0,12,0] fill×hug bg:surface r12
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "18" Label/M ink-strong
              "Sales" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "~1 hr" Label/M ink-strong
              "Replies" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "2025" Label/M ink-strong
              "Joined" Meta muted
          <Button Type=Secondary Size=M> fill×40 "View profile"
        rect fill×1 line
        safety [col gap12 pad0,0,0,0] fill×hug
          head [row gap8 pad0,0,0,0 x-center] hug×hug
            icon:shield-check
            "Stay safe" Label/M ink-strong
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Meet in a busy public place, like a station." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Check the item before you pay." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Never send money in advance." Body/S ink
        rect fill×1 line
        chat actions [col gap14 pad0,0,0,0] hug×hug
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:bell
            "Mute notifications" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:x
            "Block Minji" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:flag
            "Report Minji" Body/M danger

## D4 · New listing
D4 · New listing [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap8 pad48,120,32,120] fill×hug
    "New listing" Heading/H1 ink-strong
    "Meet in person only. Buyers chat with you befo…" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    form [col gap24 pad0,0,0,0] fill×hug
      photos [col gap12 pad0,0,0,0] fill×hug
        label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
          "Photos" Label/M ink-strong
          "Up to 5 · first one is the cover" Body/S muted
        tiles [row gap16 pad0,0,0,0] hug×hug
          add photo [col gap6 pad0,0,0,0 center x-center] 120×120 bg:card border:muted r12
            icon:camera
            "Add photos" Label/S ink
            "2 / 5" Body/S muted
          photo 120×120 bg:image r12
          photo 120×120 bg:image r12
      field/Title [col gap8 pad0,0,0,0] fill×hug
        "Title" Label/S ink-strong
        input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
          "Wooden desk chair, solid and comfy" Body/M ink
      row [row gap16 pad0,0,0,0] fill×hug
        field/Category [col gap8 pad0,0,0,0] fill×hug
          "Category" Label/S ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
            "Furniture › Chairs" Body/M ink
            icon:chevron-down
        field/Price [col gap8 pad0,0,0,0] fill×hug
          "Price" Label/S ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
            "₩" Inter Semi Bold 15 muted
            "45,000" Body/M ink
          "Similar chairs sold for ₩35,000–₩55,000"   13 muted
      accept offers [row gap12 pad14,16,14,16 x-center] fill×hug bg:card border:line r12
        text [col gap2 pad0,0,0,0] fill×hug
          "Accept price offers" Label/M ink-strong
          "Buyers see a “Make offer” link on your listing." Body/S muted
        switch/on 44×26 bg:action r13
      condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/S ink-strong
        options [row gap8 pad0,0,0,0] hug×hug
          <Chip State=Default> hug×36 "New"
          <Chip State=Selected> hug×36 "Good"
          <Chip State=Default> hug×36 "Fair"
          <Chip State=Default> hug×36 "For parts"
        "Used but works perfectly. Light signs of wear." Body/S muted
      field/Description [col gap8 pad0,0,0,0] fill×hug
        "Description" Label/S ink-strong
        textarea [col gap0 pad14,16,14,16] fill×140 bg:card border:line r8
          "Size, how long you used it, any marks or fault…" Body/M muted
    side [col gap24 pad0,0,0,0] 440×hug
      meet spot [col gap12 pad20,20,20,20] fill×hug bg:card border:line r16
        label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
          "Meet-up spot" Heading/H3 ink-strong
          "In person only" Body/S muted
        input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
          icon:search
          "Search a station or neighborhood" Body/M muted
        map fill×240 bg:brand-soft r12
          rect 460×10 card
          rect 460×8 card
          rect 10×300 card
          rect 8×300 card
          rect 24×24 brand
          place label [row gap6 pad6,12,6,10 x-center] hug×hug bg:card r999
            icon:pin
            "Hapjeong Station, Mapo-gu" Label/S ink-strong
        use location [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:pin
          "Use my current location" Label/S brand
        "Buyers see the area, never your exact address." Body/S muted
      post [col gap12 pad0,0,0,0] fill×hug
        <Button Type=Primary Size=L> fill×48 "Post listing"
        <Button Type=Secondary Size=L> fill×48 "Save draft"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D5 · Leave a review
D5 · Leave a review [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [col gap0 pad48,120,96,120 x-center] fill×hug
    review card [col gap24 pad32,32,32,32] 640×hug bg:card border:line r20
      head [row gap0 pad0,0,0,0 x-center] fill×hug
        "Leave a review" Heading/H2 ink-strong
        spacer fill×1
        btn/x [row gap0 pad0,0,0,0 center x-center] 40×40 r20
          icon:x
      deal [row gap12 pad12,12,12,12 x-center] fill×hug bg:surface r12
        photo 56×56 bg:image r8
        text [col gap2 pad0,0,0,0] fill×hug
          "Wooden desk chair, solid and comfy" Label/M ink-strong
          "₩42,000 · Bought from Minji K."   13 muted
          done [row gap4 pad0,0,0,0 x-center] hug×hug
            icon:verified
            "Deal completed · Nov 28" Body/S brand
      rating [col gap16 pad8,0,8,0 x-center] fill×hug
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
        textarea [col gap0 pad14,16,12,16 space_between] fill×120 bg:card border:line r8
          "Chair was exactly like the photos and Minji he…" Body/M ink
          "86 / 300" Body/S muted
        note [row gap8 pad0,0,0,0 x-center] fill×hug
          icon:shield-check
          "Your review is public and shows on Minji's pro…" Body/S muted
      footer actions [row gap12 pad0,0,0,0 max] fill×hug
        <Button Type=Secondary Size=L> 120×48 "Cancel"
        <Button Type=Primary Size=L> 120×48 "Submit review"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D6 · Seller reviews
D6 · Seller reviews [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap48 pad48,120,96,120] fill×hug
    profile [col gap24 pad24,24,24,24] 360×hug bg:card border:line r16
      who [col gap8 pad0,0,0,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
        name row [row gap6 pad0,0,0,0 x-center] hug×hug
          "Minji K." Heading/H3 ink-strong
          icon:verified
        "Member since 2025 · Seoul" Body/S muted
      trust [row gap12 pad0,0,0,0 center x-center] fill×hug
        sales [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:bag
          "18 sales" Body/S ink
        rect 1×16 line
        verified [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:shield-check
          "Verified member" Body/S ink
      rect fill×1 line
      score [row gap12 pad0,0,0,0 x-center] fill×hug
        "4.9" Display/L ink-strong
        text [col gap4 pad0,0,0,0] hug×hug
          stars [row gap2 pad0,0,0,0] hug×hug
            icon:star
            icon:star
            icon:star
            icon:star
            icon:star
          "23 reviews" Body/S muted
      bars [col gap12 pad0,0,0,0] fill×hug
        bar/Item as described [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Item as described" Body/S ink
            "21" Body/S muted
          track fill×6 bg:surface r3
            rect 285×6 r3 brand
        bar/On time [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "On time" Body/S ink
            "19" Body/S muted
          track fill×6 bg:surface r3
            rect 258×6 r3 brand
        bar/Friendly [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Friendly" Body/S ink
            "17" Body/S muted
          track fill×6 bg:surface r3
            rect 231×6 r3 brand
        bar/Fair price [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Fair price" Body/S ink
            "14" Body/S muted
          track fill×6 bg:surface r3
            rect 190×6 r3 brand
        bar/Quick replies [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Quick replies" Body/S ink
            "12" Body/S muted
          track fill×6 bg:surface r3
            rect 163×6 r3 brand
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this user" Body/S muted
    reviews [col gap16 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 x-center] fill×hug
        "Reviews" Heading/H1 ink-strong
        spacer fill×1
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Most recent" Label/S ink
          icon:chevron-down
      filter [row gap8 pad0,0,0,0] hug×hug
        <Chip State=Selected> hug×36 "All"
        <Chip State=Default> hug×36 "As seller"
        <Chip State=Default> hug×36 "As buyer"
      list [col gap0 pad0,0,0,0] fill×hug
        review [row gap16 pad20,0,20,0] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Cookie A." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Nov 28" Body/S muted
            "Chair was exactly like the photos and Minji he…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Item as described" Label/S brand
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Friendly" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Wooden desk chair" Body/S muted
        review [row gap16 pad20,0,20,0] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Jae S." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Nov 21" Body/S muted
            "Replied fast and was on time at the station. W…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "On time" Label/S brand
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Quick replies" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Floor lamp + textbooks" Body/S muted
        review [row gap16 pad20,0,20,0] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Linh T." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Nov 9" Body/S muted
            "Jacket was clean and warm. Small stain she tol…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Item as described" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Winter puffer jacket" Body/S muted
        review [row gap16 pad20,0,20,0] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Daniel P." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Oct 30" Body/S muted
            "Fair price and the laptop works perfectly. Met…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Fair price" Label/S brand
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "On time" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Laptop 13"" Body/S muted
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D7 · Make offer
D7 · Make offer [col gap0 pad0,0,0,0] 1440×1024 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  breadcrumb [row gap8 pad24,120,24,120 x-center] fill×hug
    "Home" Body/S muted
    icon:chevron-right
    "Furniture" Body/S muted
    icon:chevron-right
    "Chairs" Body/S ink
  main [row gap48 pad0,120,64,120] fill×hug
    gallery [col gap16 pad0,0,0,0] 664×hug
      photo 664×560 bg:image r16
        btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:share
        btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:heart
        counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
          "1 / 5" Body/S inv-ink
      thumbs [row gap16 pad0,0,0,0] hug×hug
        photo 154×116 bg:image border:brand r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
    panel [col gap24 pad0,0,0,0] fill×hug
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
        "Wooden desk chair, solid and comfy" Heading/H1 ink-strong
        price row [row gap16 pad0,0,0,0 x-baseline] hug×hug
          "₩45,000"   32 ink-strong
          offer group [row gap12 pad0,0,0,0] hug×hug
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
      about [col gap8 pad0,0,0,0] fill×hug
        "About this item" Heading/H3 ink-strong
        "Bought last spring for my one-room. Solid pine…" Body/L ink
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
      actions [row gap12 pad0,0,0,0 x-center] fill×hug
        <Button Type=Primary Size=L> fill×48 "Chat with seller"
        btn/heart [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
          icon:heart
      condition [row gap16 pad16,16,16,16 x-center] fill×hug bg:surface r12
        icon:shield-filled
        label [col gap2 pad0,0,0,0] hug×hug
          "Condition" Body/S muted
          <Condition Level=Good> hug×hug "Good"
        rect 1×36 line
        "Used but works perfectly. Light signs of wear." Body/M ink
      meet group [col gap10 pad0,0,0,0] fill×hug
        meet [row gap16 pad12,12,12,16 x-center] fill×hug bg:card border:line r12
          icon:pin
          text [col gap2 pad0,0,0,0] fill×hug
            "Meet near Hapjeong Station" Label/M ink-strong
            "Mapo-gu, Seoul" Body/S muted
            "Weekday evenings or weekends" Body/S brand
          map 120×80 bg:brand-soft r12
            rect 180×10 card
            rect 180×8 card
            rect 10×140 card
            rect 8×140 card
            rect 24×24 brand
          icon:chevron-right
        report link [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:flag
          "Report this listing" Body/S muted
  more [col gap24 pad0,120,96,120] fill×hug
    head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
      "More from Minji" Heading/H2 ink-strong
      view all [row gap4 pad0,0,0,0 x-center] hug×hug
        "View all" Label/M ink-strong
        icon:chevron-right
    grid [row gap24 pad0,0,0,0] hug×hug
      <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + textbooks" "₩25,000" "12" "Good"
      <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket" "₩70,000" "4" "Good"
      <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set" "₩30,000" "9"
      <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM" "₩380,000" "21" "New"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted
  rect 1440×1024 #0a0f0d@45%
  offer modal [col gap20 pad28,28,28,28] 520×hug bg:card r20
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

## D8 · Offer in chat
D8 · Offer in chat [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap0 pad0,120,0,120] fill×fill bg:bg
    inbox [row gap0 pad0,0,0,0] fill×fill bg:card border:line
      conversations [col gap0 pad0,0,0,0] 360×fill bg:card border:line
        head [col gap12 pad20,20,16,20] fill×hug
          "Chats" Heading/H2 ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×40 bg:bg border:line r999
            icon:search
            "Search chats" Body/M muted
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug bg:surface
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Minji K." Label/M ink-strong
              spacer fill×1
              "14:08" Body/S muted
            "₩42,000 and it's yours. Saturday at 2?"   13 ink-strong
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Jae S." Label/M ink-strong
              spacer fill×1
              "Yesterday" Body/S muted
            "Is the bike still available?" Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Linh T." Label/M ink-strong
              spacer fill×1
              "Nov 26" Body/S muted
            "Thanks! Picked it up." Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Daniel P." Label/M ink-strong
              spacer fill×1
              "Nov 24" Body/S muted
            "Could you send one more photo?" Body/S muted
          photo 40×40 bg:image r8
      thread [col gap0 pad0,0,0,0] fill×fill bg:bg
        thread head [row gap12 pad16,20,16,24 x-center] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            name row [row gap6 pad0,0,0,0 x-center] hug×hug
              "Minji K." Label/M ink-strong
              icon:verified
            "Usually replies within an hour" Body/S muted
          btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 r20
            icon:more
        item strip [row gap12 pad12,24,12,24 x-center] fill×hug border:line
          photo 48×48 bg:image r8
          item text [col gap2 pad0,0,0,0] fill×hug
            "Wooden desk chair, solid and comfy" Label/M ink-strong
            "₩45,000"   18 ink-strong
          <Button Type=Secondary Size=M> 120×40 "View item"
        messages [col gap8 pad24,24,24,24] fill×fill
          date [row gap0 pad0,0,0,0 center] fill×hug
            "Today 14:02" Body/S muted
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Hi! Is the chair still available?" Body/M action-ink
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "Yes, it is. You can pick it up this weekend." Body/M ink
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            offer card [col gap12 pad16,16,16,16] 320×hug bg:card border:brand r16
              top [row gap8 pad0,0,0,0 x-center] fill×hug
                tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                  "Your offer" Label/S brand
                "Expires in 23h" Body/S muted
              price [col gap2 pad0,0,0,0] hug×hug
                "₩40,000"   32 ink-strong
                "Listed at ₩45,000 · 11% lower"   13 muted
              "“I can pick it up this Saturday near Hapjeong.”" Body/M ink
              status [row gap8 pad10,12,10,12 x-center] fill×hug bg:surface r8
                icon:clock
                "Waiting for Minji to reply" Body/S ink
                "Cancel offer" Label/S muted
            "Sent 14:10" Body/S muted
        composer [row gap12 pad16,24,16,24 x-center] fill×hug border:line
          btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:plus
          input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
            "Write a message…" Body/M muted
          btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
            icon:send
      details [col gap24 pad28,24,28,24] 320×fill bg:card border:line
        seller [col gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 64×64 bg:surface r32
            icon:user
          name row [row gap6 pad0,0,0,0 x-center] hug×hug
            "Minji K." Heading/H3 ink-strong
            icon:verified
          rating [row gap6 pad0,0,0,0 x-center] hug×hug
            icon:star
            "4.9 · 23 reviews" Body/S muted
          stats [row gap0 pad12,0,12,0] fill×hug bg:surface r12
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "18" Label/M ink-strong
              "Sales" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "~1 hr" Label/M ink-strong
              "Replies" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "2025" Label/M ink-strong
              "Joined" Meta muted
          <Button Type=Secondary Size=M> fill×40 "View profile"
        rect fill×1 line
        safety [col gap12 pad0,0,0,0] fill×hug
          head [row gap8 pad0,0,0,0 x-center] hug×hug
            icon:shield-check
            "Stay safe" Label/M ink-strong
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Meet in a busy public place, like a station." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Check the item before you pay." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Never send money in advance." Body/S ink
        rect fill×1 line
        chat actions [col gap14 pad0,0,0,0] hug×hug
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:bell
            "Mute notifications" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:x
            "Block Minji" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:flag
            "Report Minji" Body/M danger

## D9 · Chat — edit & delete
D9 · Chat — edit & delete [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap0 pad0,120,0,120] fill×fill bg:bg
    inbox [row gap0 pad0,0,0,0] fill×fill bg:card border:line
      conversations [col gap0 pad0,0,0,0] 360×fill bg:card border:line
        head [col gap12 pad20,20,16,20] fill×hug
          "Chats" Heading/H2 ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×40 bg:bg border:line r999
            icon:search
            "Search chats" Body/M muted
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug bg:surface
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Minji K." Label/M ink-strong
              spacer fill×1
              "14:08" Body/S muted
            "₩42,000 and it's yours. Saturday at 2?"   13 ink-strong
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Jae S." Label/M ink-strong
              spacer fill×1
              "Yesterday" Body/S muted
            "Is the bike still available?" Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Linh T." Label/M ink-strong
              spacer fill×1
              "Nov 26" Body/S muted
            "Thanks! Picked it up." Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Daniel P." Label/M ink-strong
              spacer fill×1
              "Nov 24" Body/S muted
            "Could you send one more photo?" Body/S muted
          photo 40×40 bg:image r8
      thread [col gap0 pad0,0,0,0] fill×fill bg:bg
        thread head [row gap12 pad16,20,16,24 x-center] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            name row [row gap6 pad0,0,0,0 x-center] hug×hug
              "Minji K." Label/M ink-strong
              icon:verified
            "Usually replies within an hour" Body/S muted
          btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 r20
            icon:more
        item strip [row gap12 pad12,24,12,24 x-center] fill×hug border:line
          photo 48×48 bg:image r8
          item text [col gap2 pad0,0,0,0] fill×hug
            "Wooden desk chair, solid and comfy" Label/M ink-strong
            "₩45,000"   18 ink-strong
          <Button Type=Secondary Size=M> 120×40 "View item"
        messages [col gap8 pad24,24,24,24] fill×fill
          date [row gap0 pad0,0,0,0 center] fill×hug
            "Today 14:02" Body/S muted
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Hi! Is the chair still available?" Body/M action-ink
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "Yes, it is. You can pick it up this weekend." Body/M ink
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Great. Would you take ₩38,000?"   15 action-ink
            "Edited · 14:06" Body/S muted
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble/deleted [row gap0 pad10,14,10,14] hug×hug border:line
              "This message was deleted" Body/S muted
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "₩42,000 and it's yours. Saturday at 2?"   15 ink
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            hover row [row gap8 pad0,0,0,0 x-center] hug×hug
              hover actions [row gap2 pad2,2,2,2] hug×hug bg:card border:line r10
                act/pencil [row gap0 pad0,0,0,0 center x-center] 32×32 r8
                  icon:pencil
                act/trash [row gap0 pad0,0,0,0 center x-center] 32×32 r8
                  icon:trash
                act/more [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r8
                  icon:more
              bubble [row gap0 pad10,14,10,14] hug×hug bg:action
                "Ok, see you at Hapjeong exit 7 :)" Body/M action-ink
            "14:12" Body/S muted
        editing bar [row gap10 pad10,24,10,24 x-center] fill×hug bg:brand-soft
          icon:pencil
          text [col gap0 pad0,0,0,0] fill×hug
            "Edit message" Label/S brand
            "Great. Would you take ₩40,000?"   13 muted
          icon:x
        composer [row gap12 pad16,24,16,24 x-center] fill×hug border:line
          btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:plus
          input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:brand r999
            "Great. Would you take ₩38,000?"   15 ink
          btn/save [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
            icon:check
      details [col gap24 pad28,24,28,24] 320×fill bg:card border:line
        seller [col gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 64×64 bg:surface r32
            icon:user
          name row [row gap6 pad0,0,0,0 x-center] hug×hug
            "Minji K." Heading/H3 ink-strong
            icon:verified
          rating [row gap6 pad0,0,0,0 x-center] hug×hug
            icon:star
            "4.9 · 23 reviews" Body/S muted
          stats [row gap0 pad12,0,12,0] fill×hug bg:surface r12
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "18" Label/M ink-strong
              "Sales" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "~1 hr" Label/M ink-strong
              "Replies" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "2025" Label/M ink-strong
              "Joined" Meta muted
          <Button Type=Secondary Size=M> fill×40 "View profile"
        rect fill×1 line
        safety [col gap12 pad0,0,0,0] fill×hug
          head [row gap8 pad0,0,0,0 x-center] hug×hug
            icon:shield-check
            "Stay safe" Label/M ink-strong
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Meet in a busy public place, like a station." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Check the item before you pay." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Never send money in advance." Body/S ink
        rect fill×1 line
        chat actions [col gap14 pad0,0,0,0] hug×hug
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:bell
            "Mute notifications" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:x
            "Block Minji" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:flag
            "Report Minji" Body/M danger
  message menu [col gap0 pad6,6,6,6] 220×hug bg:card border:line r14
    menu/Edit [row gap12 pad0,12,0,12 x-center] fill×44 r8
      icon:pencil
      "Edit" Label/M ink-strong
    menu/Copy text [row gap12 pad0,12,0,12 x-center] fill×44 r8
      icon:copy
      "Copy text" Label/M ink-strong
    menu/Delete for everyone [row gap12 pad0,12,0,12 x-center] fill×44 r8
      icon:trash
      "Delete for everyone" Label/M danger

## D10 · Report user
D10 · Report user [col gap0 pad0,0,0,0] 1440×1024 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap48 pad48,120,96,120] fill×hug
    profile [col gap24 pad24,24,24,24] 360×hug bg:card border:line r16
      who [col gap8 pad0,0,0,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
        name row [row gap6 pad0,0,0,0 x-center] hug×hug
          "Minji K." Heading/H3 ink-strong
          icon:verified
        "Member since 2025 · Seoul" Body/S muted
      trust [row gap12 pad0,0,0,0 center x-center] fill×hug
        sales [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:bag
          "18 sales" Body/S ink
        rect 1×16 line
        verified [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:shield-check
          "Verified member" Body/S ink
      rect fill×1 line
      score [row gap12 pad0,0,0,0 x-center] fill×hug
        "4.9" Display/L ink-strong
        text [col gap4 pad0,0,0,0] hug×hug
          stars [row gap2 pad0,0,0,0] hug×hug
            icon:star
            icon:star
            icon:star
            icon:star
            icon:star
          "23 reviews" Body/S muted
      bars [col gap12 pad0,0,0,0] fill×hug
        bar/Item as described [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Item as described" Body/S ink
            "21" Body/S muted
          track fill×6 bg:surface r3
            rect 285×6 r3 brand
        bar/On time [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "On time" Body/S ink
            "19" Body/S muted
          track fill×6 bg:surface r3
            rect 258×6 r3 brand
        bar/Friendly [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Friendly" Body/S ink
            "17" Body/S muted
          track fill×6 bg:surface r3
            rect 231×6 r3 brand
        bar/Fair price [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Fair price" Body/S ink
            "14" Body/S muted
          track fill×6 bg:surface r3
            rect 190×6 r3 brand
        bar/Quick replies [col gap6 pad0,0,0,0] fill×hug
          label [row gap0 pad0,0,0,0 space_between] fill×hug
            "Quick replies" Body/S ink
            "12" Body/S muted
          track fill×6 bg:surface r3
            rect 163×6 r3 brand
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this user" Body/S muted
    reviews [col gap16 pad0,0,0,0] fill×hug
      head [row gap0 pad0,0,0,0 x-center] fill×hug
        "Reviews" Heading/H1 ink-strong
        spacer fill×1
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Most recent" Label/S ink
          icon:chevron-down
      filter [row gap8 pad0,0,0,0] hug×hug
        <Chip State=Selected> hug×36 "All"
        <Chip State=Default> hug×36 "As seller"
        <Chip State=Default> hug×36 "As buyer"
      list [col gap0 pad0,0,0,0] fill×hug
        review [row gap16 pad20,0,20,0] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Cookie A." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Nov 28" Body/S muted
            "Chair was exactly like the photos and Minji he…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Item as described" Label/S brand
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Friendly" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Wooden desk chair" Body/S muted
        review [row gap16 pad20,0,20,0] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Jae S." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Nov 21" Body/S muted
            "Replied fast and was on time at the station. W…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "On time" Label/S brand
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Quick replies" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Floor lamp + textbooks" Body/S muted
        review [row gap16 pad20,0,20,0] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Linh T." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Nov 9" Body/S muted
            "Jacket was clean and warm. Small stain she tol…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Item as described" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Winter puffer jacket" Body/S muted
        review [row gap16 pad20,0,20,0] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          content [col gap8 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Daniel P." Label/M ink-strong
              stars [row gap2 pad0,0,0,0] hug×hug
                icon:star
                icon:star
                icon:star
                icon:star
                icon:star
              spacer fill×1
              "Oct 30" Body/S muted
            "Fair price and the laptop works perfectly. Met…" Body/L ink
            tags [row gap6 pad0,0,0,0] hug×hug
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "Fair price" Label/S brand
              tag [row gap0 pad4,10,4,10] hug×hug bg:brand-soft r999
                "On time" Label/S brand
            item [row gap8 pad0,0,0,0 x-center] hug×hug
              photo 28×28 bg:image r6
              "Bought: Laptop 13"" Body/S muted
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted
  rect 1440×1024 #0a0f0d@45%
  report modal [col gap16 pad28,28,28,28] 520×hug bg:card r20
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

## D11 · Report listing
D11 · Report listing [col gap0 pad0,0,0,0] 1440×1024 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  breadcrumb [row gap8 pad24,120,24,120 x-center] fill×hug
    "Home" Body/S muted
    icon:chevron-right
    "Furniture" Body/S muted
    icon:chevron-right
    "Chairs" Body/S ink
  main [row gap48 pad0,120,64,120] fill×hug
    gallery [col gap16 pad0,0,0,0] 664×hug
      photo 664×560 bg:image r16
        btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:share
        btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:heart
        counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
          "1 / 5" Body/S inv-ink
      thumbs [row gap16 pad0,0,0,0] hug×hug
        photo 154×116 bg:image border:brand r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
    panel [col gap24 pad0,0,0,0] fill×hug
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
        "Wooden desk chair, solid and comfy" Heading/H1 ink-strong
        price row [row gap16 pad0,0,0,0 x-baseline] hug×hug
          "₩45,000"   32 ink-strong
          offer group [row gap12 pad0,0,0,0] hug×hug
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
      about [col gap8 pad0,0,0,0] fill×hug
        "About this item" Heading/H3 ink-strong
        "Bought last spring for my one-room. Solid pine…" Body/L ink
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
      actions [row gap12 pad0,0,0,0 x-center] fill×hug
        <Button Type=Primary Size=L> fill×48 "Chat with seller"
        btn/heart [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
          icon:heart
      condition [row gap16 pad16,16,16,16 x-center] fill×hug bg:surface r12
        icon:shield-filled
        label [col gap2 pad0,0,0,0] hug×hug
          "Condition" Body/S muted
          <Condition Level=Good> hug×hug "Good"
        rect 1×36 line
        "Used but works perfectly. Light signs of wear." Body/M ink
      meet group [col gap10 pad0,0,0,0] fill×hug
        meet [row gap16 pad12,12,12,16 x-center] fill×hug bg:card border:line r12
          icon:pin
          text [col gap2 pad0,0,0,0] fill×hug
            "Meet near Hapjeong Station" Label/M ink-strong
            "Mapo-gu, Seoul" Body/S muted
            "Weekday evenings or weekends" Body/S brand
          map 120×80 bg:brand-soft r12
            rect 180×10 card
            rect 180×8 card
            rect 10×140 card
            rect 8×140 card
            rect 24×24 brand
          icon:chevron-right
        report link [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:flag
          "Report this listing" Body/S muted
  more [col gap24 pad0,120,96,120] fill×hug
    head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
      "More from Minji" Heading/H2 ink-strong
      view all [row gap4 pad0,0,0,0 x-center] hug×hug
        "View all" Label/M ink-strong
        icon:chevron-right
    grid [row gap24 pad0,0,0,0] hug×hug
      <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + textbooks" "₩25,000" "7" "Good"
      <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket" "₩70,000" "15" "Good"
      <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set" "₩30,000" "3"
      <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM" "₩380,000" "18" "New"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted
  rect 1440×1024 #0a0f0d@45%
  report modal [col gap16 pad28,28,28,28] 520×hug bg:card r20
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

## D12 · Seller profile
D12 · Seller profile [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap48 pad48,120,96,120] fill×hug
    profile [col gap24 pad24,24,24,24] 360×hug bg:card border:line r16
      who [col gap8 pad0,0,0,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
        name row [row gap6 pad0,0,0,0 x-center] hug×hug
          "Minji K." Heading/H3 ink-strong
          icon:verified
        "Member since 2025 · Seoul" Body/S muted
      trust [row gap12 pad0,0,0,0 center x-center] fill×hug
        sales [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:bag
          "18 sales" Body/S ink
        rect 1×16 line
        verified [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:shield-check
          "Verified member" Body/S ink
      rect fill×1 line
      score [row gap12 pad0,0,0,0 x-center] fill×hug
        "4.9" Display/L ink-strong
        text [col gap4 pad0,0,0,0] hug×hug
          stars [row gap2 pad0,0,0,0] hug×hug
            icon:star
            icon:star
            icon:star
            icon:star
            icon:star
          "23 reviews" Body/S muted
      report link [row gap6 pad0,0,0,0 x-center] hug×hug
        icon:flag
        "Report this user" Body/S muted
    listings [col gap24 pad0,0,0,0] 792×hug
      head [row gap0 pad0,0,0,0] fill×hug
        "Minji's listings" Heading/H2 ink-strong
      tabs [row gap28 pad0,0,0,0] fill×hug border:line
        tab [col gap0 pad4,0,12,0] hug×hug border:ink-strong
          "Listings 4" Label/M ink-strong
        tab [col gap0 pad4,0,12,0] hug×hug
          "Reviews 23" Body/M muted
      grid [row gap24 pad0,0,0,0] fill×hug
        <ListingCard Size=Desktop Status=Available> 180×hug "Floor lamp + textbooks" "₩25,000" "12" "Good"
        <ListingCard Size=Desktop Status=Available> 180×hug "Winter puffer jacket" "₩70,000" "4" "Good"
        <ListingCard Size=Desktop Status=Reserved> 180×hug "Reserved" "Rice cooker + kettle set" "₩30,000" "9"
        <ListingCard Size=Desktop Status=Available> 180×hug "Laptop 13", 8GB RAM" "₩380,000" "21" "New"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D13 · Sign in
D13 · Sign in [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap0 pad20,120,20,120 x-center] fill×hug
    "bozor" Heading/H2 ink-strong
    sp [row gap0 pad0,0,0,0] fill×hug
  main [col gap0 pad0,0,72,0 center x-center] fill×fill
    card [col gap20 pad40,40,40,40] 440×hug bg:card border:line r20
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

## D14 · Email code
D14 · Email code [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap0 pad20,120,20,120 x-center] fill×hug
    "bozor" Heading/H2 ink-strong
    sp [row gap0 pad0,0,0,0] fill×hug
    "Back" Label/M muted
  main [col gap0 pad0,0,72,0 center x-center] fill×fill
    card [col gap20 pad40,40,40,40] 440×hug bg:card border:line r20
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

## D15 · Finish profile
D15 · Finish profile [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap0 pad20,120,20,120 x-center] fill×hug
    "bozor" Heading/H2 ink-strong
    sp [row gap0 pad0,0,0,0] fill×hug
    "Back" Label/M muted
  main [col gap0 pad0,0,72,0 center x-center] fill×fill
    card [col gap20 pad40,40,40,40] 440×hug bg:card border:line r20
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

## D16 · Link Kakao to sell
D16 · Link Kakao to sell [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap12 pad48,120,40,120] fill×hug
    "Second-hand across Korea" Meta muted
    "Good things, second time around" Display/L ink-strong
    "Buy and sell with people all over Korea, in yo…" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    filters [col gap32 pad0,0,0,0] 240×hug
      filter/Location [col gap8 pad0,0,0,0] fill×hug
        "Location" Label/M ink-strong
        select [row gap8 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
          icon:pin
          "All of Korea" Body/M ink
          icon:chevron-down
      filter/Category [col gap8 pad0,0,0,0] fill×hug
        "Category" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 bg:surface r8
          "All items" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Furniture" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Electronics" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Kitchen" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Clothing" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Bikes" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Books" Body/M ink
      filter/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/M ink-strong
        range [row gap8 pad0,0,0,0] fill×hug
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Min ₩"   15 muted
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Max ₩"   15 muted
      filter/Condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "New" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Good" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Fair" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "For parts" Label/M ink-strong
    results [col gap24 pad0,0,0,0] fill×hug
      toolbar [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "Recently added" Heading/H2 ink-strong
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Newest first" Label/S ink
          icon:chevron-down
      grid [row gap24 pad0,0,0,0] fill×hug
        <ListingCard Size=Desktop Status=Available> 210×hug "Wooden desk chair, solid and comfy" "₩45,000" "7" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "15" "New"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "3"
        <ListingCard Size=Desktop Status=Available> 210×hug "City bike with basket, new tires" "₩60,000" "18" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket, size M" "₩70,000" "12" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + English textbooks" "₩25,000" "4" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Desk chair, light wood" "₩35,000" "9" "Good"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Commuter bike, 7 speed" "₩55,000" "21"
      loading next page [row gap24 pad8,0,0,0] hug×hug
        skeleton card [col gap12 pad0,0,0,0] 210×hug
          rect 210×262 r12 surface
          info [col gap8 pad0,0,0,0] hug×hug
            rect 170×14 r4 surface
            rect 90×18 r4 surface
            rect 110×10 r4 surface
        skeleton card [col gap12 pad0,0,0,0] 210×hug
          rect 210×262 r12 surface
          info [col gap8 pad0,0,0,0] hug×hug
            rect 170×14 r4 surface
            rect 90×18 r4 surface
            rect 110×10 r4 surface
        skeleton card [col gap12 pad0,0,0,0] 210×hug
          rect 210×262 r12 surface
          info [col gap8 pad0,0,0,0] hug×hug
            rect 170×14 r4 surface
            rect 90×18 r4 surface
            rect 110×10 r4 surface
        skeleton card [col gap12 pad0,0,0,0] 210×hug
          rect 210×262 r12 surface
          info [col gap8 pad0,0,0,0] hug×hug
            rect 170×14 r4 surface
            rect 90×18 r4 surface
            rect 110×10 r4 surface
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Meta muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted
  rect 1440×1635 ink-strong
  modal [col gap20 pad36,36,36,36] 440×hug bg:card r20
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

## D17 · Account settings
D17 · Account settings [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap64 pad48,120,96,120] fill×hug
    sidebar [col gap4 pad0,0,0,0] 240×10
      item [row gap0 pad10,14,10,14] fill×hug bg:card r10
        "Profile & account" Label/M ink-strong
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Notifications" Body/M muted
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Blocked users" Body/M muted
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Safety tips" Body/M muted
    content [col gap28 pad40,40,40,40] fill×hug bg:card border:line r20
      "Profile & account" Heading/H1 ink-strong
      photo [row gap16 pad0,0,0,0 x-center] hug×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 88×88 bg:surface r44
          icon:user
          cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
            icon:camera
        txt [col gap6 pad0,0,0,0] hug×hug
          "Cookie" Heading/H2 ink-strong
          badges [row gap6 pad0,0,0,0] hug×hug
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
              icon:logo/kakao-symbol
              "Kakao verified" Label/S #191919
          btns [row gap12 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 120×40 "Upload photo"
            "Remove" Label/M muted
          "JPG or PNG, up to 5 MB" Body/S muted
      section/Profile [col gap0 pad0,0,0,0] fill×hug
        "Profile" Heading/H3 ink-strong
        sp [row gap0 pad0,0,0,0] 1×8
        row editing [col gap8 pad14,0,14,0] fill×hug border:line
          "Display name" Body/S muted
          edit [row gap10 pad0,0,0,0 x-center] fill×hug
            input [row gap0 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r10
              "Cookie Aslanov" Body/M ink-strong
              "14/30" Meta muted
            <Button Type=Primary Size=M> 120×40 "Save"
            "Cancel" Label/M muted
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

## D19 · Account – warned
D19 · Account – warned [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap64 pad48,120,96,120] fill×hug
    sidebar [col gap4 pad0,0,0,0] 240×10
      item [row gap0 pad10,14,10,14] fill×hug bg:card r10
        "Profile & account" Label/M ink-strong
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Notifications" Body/M muted
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Blocked users" Body/M muted
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Safety tips" Body/M muted
    content [col gap28 pad40,40,40,40] fill×hug bg:card border:line r20
      "Profile & account" Heading/H1 ink-strong
      status/warn [col gap10 pad16,16,16,16] fill×hug bg:cond/fair-bg r14
        head [row gap10 pad0,0,0,0 x-center] fill×hug
          icon:flag
          "You received a warning" Label/M cond/fair-ink
        "Reason: rude or harassing messages (Nov 29). P…" Body/S ink
        links [row gap16 pad0,0,0,0 x-center] hug×hug
          "Appeal this decision" Label/M ink-strong
          "Community rules" Label/M muted
      photo [row gap16 pad0,0,0,0 x-center] hug×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 88×88 bg:surface r44
          icon:user
          cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
            icon:camera
        txt [col gap6 pad0,0,0,0] hug×hug
          "Cookie" Heading/H2 ink-strong
          badges [row gap6 pad0,0,0,0] hug×hug
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
              icon:logo/kakao-symbol
              "Kakao verified" Label/S #191919
          btns [row gap12 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 120×40 "Upload photo"
            "Remove" Label/M muted
          "JPG or PNG, up to 5 MB" Body/S muted
      section/Profile [col gap0 pad0,0,0,0] fill×hug
        "Profile" Heading/H3 ink-strong
        sp [row gap0 pad0,0,0,0] 1×8
        row editing [col gap8 pad14,0,14,0] fill×hug border:line
          "Display name" Body/S muted
          edit [row gap10 pad0,0,0,0 x-center] fill×hug
            input [row gap0 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r10
              "Cookie Aslanov" Body/M ink-strong
              "14/30" Meta muted
            <Button Type=Primary Size=M> 120×40 "Save"
            "Cancel" Label/M muted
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

## D20 · Account – suspended
D20 · Account – suspended [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap64 pad48,120,96,120] fill×hug
    sidebar [col gap4 pad0,0,0,0] 240×10
      item [row gap0 pad10,14,10,14] fill×hug bg:card r10
        "Profile & account" Label/M ink-strong
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Notifications" Body/M muted
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Blocked users" Body/M muted
      item [row gap0 pad10,14,10,14] fill×hug r10
        "Safety tips" Body/M muted
    content [col gap28 pad40,40,40,40] fill×hug bg:card border:line r20
      "Profile & account" Heading/H1 ink-strong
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
        avatar [row gap0 pad0,0,0,0 center x-center] 88×88 bg:surface r44
          icon:user
          cam [row gap0 pad0,0,0,0 center x-center] 30×30 bg:card border:line r15
            icon:camera
        txt [col gap6 pad0,0,0,0] hug×hug
          "Cookie" Heading/H2 ink-strong
          badges [row gap6 pad0,0,0,0] hug×hug
            chip [row gap4 pad2,8,2,6 x-center] hug×hug bg:#fee500 r999
              icon:logo/kakao-symbol
              "Kakao verified" Label/S #191919
          btns [row gap12 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 120×40 "Upload photo"
            "Remove" Label/M muted
          "JPG or PNG, up to 5 MB" Body/S muted
      section/Profile [col gap0 pad0,0,0,0] fill×hug
        "Profile" Heading/H3 ink-strong
        sp [row gap0 pad0,0,0,0] 1×8
        row editing [col gap8 pad14,0,14,0] fill×hug border:line
          "Display name" Body/S muted
          edit [row gap10 pad0,0,0,0 x-center] fill×hug
            input [row gap0 pad0,14,0,14 x-center] fill×44 bg:card border:ink-strong r10
              "Cookie Aslanov" Body/M ink-strong
              "14/30" Meta muted
            <Button Type=Primary Size=M> 120×40 "Save"
            "Cancel" Label/M muted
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

## D21 · Suspended – can't chat
D21 · Suspended – can't chat [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  breadcrumb [row gap8 pad24,120,24,120 x-center] fill×hug
    "Home" Body/S muted
    icon:chevron-right
    "Furniture" Body/S muted
    icon:chevron-right
    "Chairs" Body/S ink
  main [row gap48 pad0,120,64,120] fill×hug
    gallery [col gap16 pad0,0,0,0] 664×hug
      photo 664×560 bg:image r16
        btn/share [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:share
        btn/heart [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card r20
          icon:heart
        counter [row gap0 pad4,10,4,10] hug×hug bg:#000000@55% r999
          "1 / 5" Body/S inv-ink
      thumbs [row gap16 pad0,0,0,0] hug×hug
        photo 154×116 bg:image border:brand r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
        photo 154×116 bg:image r12
    panel [col gap24 pad0,0,0,0] fill×hug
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
        "Wooden desk chair, solid and comfy" Heading/H1 ink-strong
        price row [row gap16 pad0,0,0,0 x-baseline] hug×hug
          "₩45,000"   32 ink-strong
          offer group [row gap12 pad0,0,0,0] hug×hug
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
      about [col gap8 pad0,0,0,0] fill×hug
        "About this item" Heading/H3 ink-strong
        "Bought last spring for my one-room. Solid pine…" Body/L ink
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
      actions [row gap12 pad0,0,0,0 x-center] fill×hug
        <Button Type=Primary Size=L> fill×48 "Chat with seller"
        btn/heart [row gap0 pad0,0,0,0 center x-center] 48×48 bg:card border:line r12
          icon:heart
      condition [row gap16 pad16,16,16,16 x-center] fill×hug bg:surface r12
        icon:shield-filled
        label [col gap2 pad0,0,0,0] hug×hug
          "Condition" Body/S muted
          <Condition Level=Good> hug×hug "Good"
        rect 1×36 line
        "Used but works perfectly. Light signs of wear." Body/M ink
      meet group [col gap10 pad0,0,0,0] fill×hug
        meet [row gap16 pad12,12,12,16 x-center] fill×hug bg:card border:line r12
          icon:pin
          text [col gap2 pad0,0,0,0] fill×hug
            "Meet near Hapjeong Station" Label/M ink-strong
            "Mapo-gu, Seoul" Body/S muted
            "Weekday evenings or weekends" Body/S brand
          map 120×80 bg:brand-soft r12
            rect 180×10 card
            rect 180×8 card
            rect 10×140 card
            rect 8×140 card
            rect 24×24 brand
          icon:chevron-right
        report link [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:flag
          "Report this listing" Body/S muted
  more [col gap24 pad0,120,96,120] fill×hug
    head [row gap0 pad0,0,0,0 space_between x-center] fill×hug
      "More from Minji" Heading/H2 ink-strong
      view all [row gap4 pad0,0,0,0 x-center] hug×hug
        "View all" Label/M ink-strong
        icon:chevron-right
    grid [row gap24 pad0,0,0,0] hug×hug
      <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + textbooks" "₩25,000" "7" "Good"
      <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket" "₩70,000" "15" "Good"
      <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set" "₩30,000" "3"
      <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM" "₩380,000" "18" "New"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted
  rect 1440×1521 ink-strong
  modal [col gap16 pad28,32,32,32] 440×hug bg:card r20
    icon [row gap0 pad0,0,0,0 center x-center] 56×56 bg:#fde8e8 r28
      icon:shield
    "You can't chat right now" Heading/H2 ink-strong
    "Your account is suspended until Dec 6 (6 days …" Body/M muted
    <Button Type=Primary Size=L> fill×48 "Got it"
    links [row gap16 pad0,0,0,0 center] fill×hug
      "Appeal this decision" Label/M ink-strong

## D22 · My listings
D22 · My listings [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap32 pad40,120,96,120] fill×hug
    profile card [col gap16 pad28,28,28,28] 320×hug bg:card border:line r20
      profile [col gap10 pad0,0,0,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
        t [col gap4 pad0,0,0,0 x-center] hug×hug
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
    listings [col gap20 pad32,32,32,32] fill×hug bg:card border:line r20
      h [row gap0 pad0,0,0,0 x-center] fill×hug
        "My listings" Heading/H1 ink-strong
        <Button Type=Primary Size=M> 120×40 "Sell an item"
      tabs [row gap24 pad0,0,0,0] fill×hug border:line
        tab [col gap0 pad0,0,12,0] hug×hug border:ink-strong
          "Active 2" Label/M ink-strong
        tab [col gap0 pad0,0,12,0] hug×hug
          "Reserved 1" Body/M muted
        tab [col gap0 pad0,0,12,0] hug×hug
          "Sold 3" Body/M muted
      list [col gap0 pad0,0,0,0] fill×hug
        my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
          img 72×72 r10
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
          actions [row gap8 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 72×40 "Edit"
            <Button Type=Secondary Size=M> 156×40 "Mark as reserved"
            btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card border:line r12
              icon:more
        my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
          img 72×72 r10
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
          actions [row gap8 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 72×40 "Edit"
            <Button Type=Secondary Size=M> 156×40 "Mark as reserved"
            btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card border:line r12
              icon:more
        my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
          img 72×72 r10
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:cond/good-bg r999
                "Reserved" Label/S cond/good-ink
              "Rice cooker + kettle set" Label/M ink-strong
            "₩30,000" Price/M ink-strong
            stats [row gap12 pad0,0,0,0] hug×hug
              s [row gap4 pad0,0,0,0 x-center] hug×hug
                icon:eye
                "64" Meta muted
              s [row gap4 pad0,0,0,0 x-center] hug×hug
                icon:chat
                "3" Meta muted
              s [row gap4 pad0,0,0,0 x-center] hug×hug
                icon:heart
                "2" Meta muted
          actions [row gap8 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 72×40 "Edit"
            <Button Type=Secondary Size=M> 156×40 "Mark as sold"
            btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card border:line r12
              icon:more

## D23 · Who bought it
D23 · Who bought it [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap32 pad40,120,96,120] fill×hug
    profile card [col gap16 pad28,28,28,28] 320×hug bg:card border:line r20
      profile [col gap10 pad0,0,0,0 x-center] fill×hug
        avatar [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
        t [col gap4 pad0,0,0,0 x-center] hug×hug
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
    listings [col gap20 pad32,32,32,32] fill×hug bg:card border:line r20
      h [row gap0 pad0,0,0,0 x-center] fill×hug
        "My listings" Heading/H1 ink-strong
        <Button Type=Primary Size=M> 120×40 "Sell an item"
      tabs [row gap24 pad0,0,0,0] fill×hug border:line
        tab [col gap0 pad0,0,12,0] hug×hug border:ink-strong
          "Active 2" Label/M ink-strong
        tab [col gap0 pad0,0,12,0] hug×hug
          "Reserved 1" Body/M muted
        tab [col gap0 pad0,0,12,0] hug×hug
          "Sold 3" Body/M muted
      list [col gap0 pad0,0,0,0] fill×hug
        my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
          img 72×72 r10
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
          actions [row gap8 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 72×40 "Edit"
            <Button Type=Secondary Size=M> 156×40 "Mark as reserved"
            btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card border:line r12
              icon:more
        my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
          img 72×72 r10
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
          actions [row gap8 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 72×40 "Edit"
            <Button Type=Secondary Size=M> 156×40 "Mark as reserved"
            btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card border:line r12
              icon:more
        my listing [row gap14 pad14,0,14,0 x-center] fill×hug border:line
          img 72×72 r10
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:cond/good-bg r999
                "Reserved" Label/S cond/good-ink
              "Rice cooker + kettle set" Label/M ink-strong
            "₩30,000" Price/M ink-strong
            stats [row gap12 pad0,0,0,0] hug×hug
              s [row gap4 pad0,0,0,0 x-center] hug×hug
                icon:eye
                "64" Meta muted
              s [row gap4 pad0,0,0,0 x-center] hug×hug
                icon:chat
                "3" Meta muted
              s [row gap4 pad0,0,0,0 x-center] hug×hug
                icon:heart
                "2" Meta muted
          actions [row gap8 pad0,0,0,0 x-center] hug×hug
            <Button Type=Secondary Size=M> 72×40 "Edit"
            <Button Type=Secondary Size=M> 156×40 "Mark as sold"
            btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 bg:card border:line r12
              icon:more
  rect 1440×900 ink-strong
  modal [col gap16 pad28,32,32,32] 480×hug bg:card r20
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

## D24 · Chat – deal done
D24 · Chat – deal done [col gap0 pad0,0,0,0] 1440×900 bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [row gap0 pad0,120,0,120] fill×fill bg:bg
    inbox [row gap0 pad0,0,0,0] fill×fill bg:card border:line
      conversations [col gap0 pad0,0,0,0] 360×fill bg:card border:line
        head [col gap12 pad20,20,16,20] fill×hug
          "Chats" Heading/H2 ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×40 bg:bg border:line r999
            icon:search
            "Search chats" Body/M muted
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug bg:surface
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Minji K." Label/M ink-strong
              spacer fill×1
              "14:08" Body/S muted
            "₩42,000 and it's yours. Saturday at 2?"   13 ink-strong
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Jae S." Label/M ink-strong
              spacer fill×1
              "Yesterday" Body/S muted
            "Is the bike still available?" Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Linh T." Label/M ink-strong
              spacer fill×1
              "Nov 26" Body/S muted
            "Thanks! Picked it up." Body/S muted
          photo 40×40 bg:image r8
        conversation [row gap12 pad14,20,14,20 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:user
          text [col gap2 pad0,0,0,0] fill×hug
            top [row gap8 pad0,0,0,0 x-center] fill×hug
              "Daniel P." Label/M ink-strong
              spacer fill×1
              "Nov 24" Body/S muted
            "Could you send one more photo?" Body/S muted
          photo 40×40 bg:image r8
      thread [col gap0 pad0,0,0,0] fill×fill bg:bg
        thread head [row gap12 pad16,20,16,24 x-center] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 40×40 bg:surface r20
            icon:user
          who [col gap2 pad0,0,0,0] fill×hug
            name row [row gap6 pad0,0,0,0 x-center] hug×hug
              "Minji K." Label/M ink-strong
              icon:verified
            "Usually replies within an hour" Body/S muted
          btn/more [row gap0 pad0,0,0,0 center x-center] 40×40 r20
            icon:more
        item strip [row gap12 pad12,24,12,24 x-center] fill×hug border:line
          photo 48×48 bg:image r8
          item text [col gap2 pad0,0,0,0] fill×hug
            "Wooden desk chair, solid and comfy" Label/M ink-strong
            "₩45,000"   18 ink-strong
          <Button Type=Secondary Size=M> 120×40 "View item"
        deal done [col gap10 pad14,16,14,16] fill×hug bg:cond/new-bg
          title row [row gap8 pad0,0,0,0 x-center] hug×hug
            icon:check
            "Deal done · Sold to Jae S." Label/M cond/new-ink
          "How did it go? Your review helps others trade …" Body/S ink
          <Button Type=Primary Size=M> 120×40 "Leave a review"
        messages [col gap8 pad24,24,24,24] fill×fill
          date [row gap0 pad0,0,0,0 center] fill×hug
            "Today 14:02" Body/S muted
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Hi! Is the chair still available?" Body/M action-ink
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "Yes, it is. You can pick it up this weekend." Body/M ink
          out [col gap4 pad0,0,0,0 x-max] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:action
              "Great. Would you take ₩40,000?"   15 action-ink
            "Read 14:06" Body/S muted
          in [col gap4 pad0,0,0,0] fill×hug
            bubble [row gap0 pad10,14,10,14] hug×hug bg:surface
              "₩42,000 and it's yours. Saturday at 2?"   15 ink
        composer [row gap12 pad16,24,16,24 x-center] fill×hug border:line
          btn/plus [row gap0 pad0,0,0,0 center x-center] 44×44 bg:surface r22
            icon:plus
          input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
            "Write a message…" Body/M muted
          btn/send [row gap0 pad0,0,0,0 center x-center] 44×44 bg:action r22
            icon:send
      details [col gap24 pad28,24,28,24] 320×fill bg:card border:line
        seller [col gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 64×64 bg:surface r32
            icon:user
          name row [row gap6 pad0,0,0,0 x-center] hug×hug
            "Minji K." Heading/H3 ink-strong
            icon:verified
          rating [row gap6 pad0,0,0,0 x-center] hug×hug
            icon:star
            "4.9 · 23 reviews" Body/S muted
          stats [row gap0 pad12,0,12,0] fill×hug bg:surface r12
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "18" Label/M ink-strong
              "Sales" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "~1 hr" Label/M ink-strong
              "Replies" Meta muted
            stat [col gap2 pad0,0,0,0 x-center] fill×hug
              "2025" Label/M ink-strong
              "Joined" Meta muted
          <Button Type=Secondary Size=M> fill×40 "View profile"
        rect fill×1 line
        safety [col gap12 pad0,0,0,0] fill×hug
          head [row gap8 pad0,0,0,0 x-center] hug×hug
            icon:shield-check
            "Stay safe" Label/M ink-strong
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Meet in a busy public place, like a station." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Check the item before you pay." Body/S ink
          tip [row gap10 pad0,0,0,0] fill×hug
            dot [row gap0 pad8,0,0,0] hug×hug
            "Never send money in advance." Body/S ink
        rect fill×1 line
        chat actions [col gap14 pad0,0,0,0] hug×hug
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:bell
            "Mute notifications" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:x
            "Block Minji" Body/M ink
          action [row gap10 pad0,0,0,0 x-center] hug×hug
            icon:flag
            "Report Minji" Body/M danger

## D25 · Edit listing
D25 · Edit listing [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    input [row gap8 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap8 pad48,120,32,120] fill×hug
    "Edit listing" Heading/H1 ink-strong
    "Meet in person only. Buyers chat with you befo…" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    form [col gap24 pad0,0,0,0] fill×hug
      photos [col gap12 pad0,0,0,0] fill×hug
        label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
          "Photos" Label/M ink-strong
          "Up to 5 · first one is the cover" Body/S muted
        tiles [row gap16 pad0,0,0,0] hug×hug
          add photo [col gap6 pad0,0,0,0 center x-center] 120×120 bg:card border:muted r12
            icon:camera
            "Add photos" Label/S ink
            "2 / 5" Body/S muted
          photo 120×120 bg:image r12
          photo 120×120 bg:image r12
      field/Title [col gap8 pad0,0,0,0] fill×hug
        "Title" Label/S ink-strong
        input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
          "Wooden desk chair, solid and comfy" Body/M ink
      row [row gap16 pad0,0,0,0] fill×hug
        field/Category [col gap8 pad0,0,0,0] fill×hug
          "Category" Label/S ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
            "Furniture › Chairs" Body/M ink
            icon:chevron-down
        field/Price [col gap8 pad0,0,0,0] fill×hug
          "Price" Label/S ink-strong
          input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
            "₩" Inter Semi Bold 15 muted
            "45,000" Body/M ink
          "Similar chairs sold for ₩35,000–₩55,000"   13 muted
      accept offers [row gap12 pad14,16,14,16 x-center] fill×hug bg:card border:line r12
        text [col gap2 pad0,0,0,0] fill×hug
          "Accept price offers" Label/M ink-strong
          "Buyers see a “Make offer” link on your listing." Body/S muted
        switch/on 44×26 bg:action r13
      condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/S ink-strong
        options [row gap8 pad0,0,0,0] hug×hug
          <Chip State=Default> hug×36 "New"
          <Chip State=Selected> hug×36 "Good"
          <Chip State=Default> hug×36 "Fair"
          <Chip State=Default> hug×36 "For parts"
        "Used but works perfectly. Light signs of wear." Body/S muted
      field/Description [col gap8 pad0,0,0,0] fill×hug
        "Description" Label/S ink-strong
        textarea [col gap0 pad14,16,14,16] fill×140 bg:card border:line r8
          "Size, how long you used it, any marks or fault…" Body/M muted
    side [col gap24 pad0,0,0,0] 440×hug
      meet spot [col gap12 pad20,20,20,20] fill×hug bg:card border:line r16
        label [row gap0 pad0,0,0,0 space_between x-baseline] fill×hug
          "Meet-up spot" Heading/H3 ink-strong
          "In person only" Body/S muted
        input [row gap8 pad0,16,0,16 x-center] fill×48 bg:card border:line r8
          icon:search
          "Search a station or neighborhood" Body/M muted
        map fill×240 bg:brand-soft r12
          rect 460×10 card
          rect 460×8 card
          rect 10×300 card
          rect 8×300 card
          rect 24×24 brand
          place label [row gap6 pad6,12,6,10 x-center] hug×hug bg:card r999
            icon:pin
            "Hapjeong Station, Mapo-gu" Label/S ink-strong
        use location [row gap6 pad0,0,0,0 x-center] hug×hug
          icon:pin
          "Use my current location" Label/S brand
        "Buyers see the area, never your exact address." Body/S muted
      post [col gap12 pad0,0,0,0] fill×hug
        <Button Type=Primary Size=L> fill×48 "Save changes"
        <Button Type=Secondary Size=L> fill×48 "Save draft"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Body/S muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D26 · Search results
D26 · Search results [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "desk" Body/M ink-strong
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap12 pad48,120,40,120] fill×hug
    "Second-hand across Korea" Meta muted
    "Results for “desk”" Display/L ink-strong
    "Furniture · Good or better · All of Korea" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    filters [col gap32 pad0,0,0,0] 240×hug
      filter/Location [col gap8 pad0,0,0,0] fill×hug
        "Location" Label/M ink-strong
        select [row gap8 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
          icon:pin
          "All of Korea" Body/M ink
          icon:chevron-down
      filter/Category [col gap8 pad0,0,0,0] fill×hug
        "Category" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 bg:surface r8
          "All items" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Furniture" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Electronics" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Kitchen" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Clothing" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Bikes" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Books" Body/M ink
      filter/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/M ink-strong
        range [row gap8 pad0,0,0,0] fill×hug
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Min ₩"   15 muted
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Max ₩"   15 muted
      filter/Condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "New" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Good" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Fair" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "For parts" Label/M ink-strong
    results [col gap24 pad0,0,0,0] fill×hug
      toolbar [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "Newest listings" Heading/H2 ink-strong
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Newest first" Label/S ink
          icon:chevron-down
      grid [row gap24 pad0,0,0,0] fill×hug
        <ListingCard Size=Desktop Status=Available> 210×hug "Wooden desk chair, solid and comfy" "₩45,000" "12" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "4" "New"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "9"
        <ListingCard Size=Desktop Status=Available> 210×hug "City bike with basket, new tires" "₩60,000" "21" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket, size M" "₩70,000" "7" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + English textbooks" "₩25,000" "15" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Desk chair, light wood" "₩35,000" "3" "Good"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Commuter bike, 7 speed" "₩55,000" "18"
      load more [col gap10 pad24,0,8,0 x-center] fill×hug
        <Button Type=Secondary Size=M> 220×40 "Load more items"
        "New listings are added every few minutes" Body/S muted
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Meta muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D27 · Search – no results
D27 · Search – no results [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "standing desk walnut" Body/M ink-strong
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap12 pad48,120,40,120] fill×hug
    "Second-hand across Korea" Meta muted
    "No results for “standing desk walnut”" Display/L ink-strong
    "Furniture · Good or better · All of Korea" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    filters [col gap32 pad0,0,0,0] 240×hug
      filter/Location [col gap8 pad0,0,0,0] fill×hug
        "Location" Label/M ink-strong
        select [row gap8 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
          icon:pin
          "All of Korea" Body/M ink
          icon:chevron-down
      filter/Category [col gap8 pad0,0,0,0] fill×hug
        "Category" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 bg:surface r8
          "All items" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Furniture" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Electronics" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Kitchen" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Clothing" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Bikes" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Books" Body/M ink
      filter/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/M ink-strong
        range [row gap8 pad0,0,0,0] fill×hug
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Min ₩"   15 muted
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Max ₩"   15 muted
      filter/Condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "New" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Good" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Fair" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "For parts" Label/M ink-strong
    results fill×380
      toolbar [row gap0 pad0,0,0,0 space_between x-center] 912×30
        "Newest listings" Heading/H2 ink-strong
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Newest first" Label/S ink
          icon:chevron-down
      grid 912×326
        empty state [col gap14 pad80,8,40,8 x-center] 560×hug
          circle [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
            icon:search
          "Nothing matches your search" Heading/H2 ink-strong
          "Try fewer words, check the spelling, or remove…" Body/M muted
          <Button Type=Primary Size=M> 120×40 "Clear filters"
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Meta muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted

## D28 · Saved
D28 · Saved [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  main [col gap20 pad40,120,96,120] fill×588
    "Saved" Heading/H1 ink-strong
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:ink-strong r999
        "Available" Label/S card
      chip [row gap6 pad8,14,8,14 x-center] hug×hug bg:card border:line r999
        "Sold" Label/S ink-strong
    grid [row gap24 pad0,0,0,0] fill×hug
      <ListingCard Size=Desktop Status=Available> 210×hug "Wooden desk chair, solid and comfy" "₩45,000" "12" "Good"
      <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "4" "New"
      <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "9"
      <ListingCard Size=Desktop Status=Available> 210×hug "City bike with basket, new tires" "₩60,000" "21" "Good"

## D29 · Notifications
D29 · Notifications [col gap0 pad0,0,0,0] 1440×hug bg:bg
  top nav [row gap32 pad0,120,0,120 x-center] fill×72 bg:card border:line
    "bozor" Heading/H2 ink-strong
    search [row gap12 pad0,16,0,16 x-center] fill×44 bg:bg border:line r999
      icon:search
      "Search bikes, desks, phones…" Body/M muted
    actions [row gap8 pad0,0,0,0 x-center] hug×hug
      btn/heart [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:heart
      btn/chat [row gap0 pad0,0,0,0 center x-center] 44×44 r22
        icon:chat
      <Button Type=Primary Size=M> 120×40 "Sell an item"
      avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:surface r18
        icon:user
  page head [col gap12 pad48,120,40,120] fill×hug
    "Second-hand across Korea" Meta muted
    "Good things, second time around" Display/L ink-strong
    "Buy and sell with people all over Korea, in yo…" Body/L muted
  main [row gap48 pad0,120,96,120] fill×hug
    filters [col gap32 pad0,0,0,0] 240×hug
      filter/Location [col gap8 pad0,0,0,0] fill×hug
        "Location" Label/M ink-strong
        select [row gap8 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
          icon:pin
          "All of Korea" Body/M ink
          icon:chevron-down
      filter/Category [col gap8 pad0,0,0,0] fill×hug
        "Category" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 bg:surface r8
          "All items" Label/M ink-strong
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Furniture" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Electronics" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Kitchen" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Clothing" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Bikes" Body/M ink
        cat [row gap0 pad0,12,0,12 x-center] fill×36 r8
          "Books" Body/M ink
      filter/Price [col gap8 pad0,0,0,0] fill×hug
        "Price" Label/M ink-strong
        range [row gap8 pad0,0,0,0] fill×hug
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Min ₩"   15 muted
          input [row gap0 pad0,12,0,12 x-center] fill×44 bg:card border:line r8
            "Max ₩"   15 muted
      filter/Condition [col gap8 pad0,0,0,0] fill×hug
        "Condition" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "New" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Good" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "Fair" Label/M ink-strong
        checkbox [row gap12 pad0,0,0,0 x-center] hug×44
          box [row gap0 pad0,0,0,0 center x-center] 22×22 bg:card border:line r6
          "For parts" Label/M ink-strong
    results [col gap24 pad0,0,0,0] fill×hug
      toolbar [row gap0 pad0,0,0,0 space_between x-center] fill×hug
        "Recently added" Heading/H2 ink-strong
        sort [row gap6 pad0,0,0,0 x-center] hug×hug
          "Newest first" Label/S ink
          icon:chevron-down
      grid [row gap24 pad0,0,0,0] fill×hug
        <ListingCard Size=Desktop Status=Available> 210×hug "Wooden desk chair, solid and comfy" "₩45,000" "7" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Laptop 13", 8GB RAM, charger included" "₩380,000" "15" "New"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Rice cooker + kettle set, moving out" "₩30,000" "3"
        <ListingCard Size=Desktop Status=Available> 210×hug "City bike with basket, new tires" "₩60,000" "18" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Winter puffer jacket, size M" "₩70,000" "12" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Floor lamp + English textbooks" "₩25,000" "4" "Good"
        <ListingCard Size=Desktop Status=Available> 210×hug "Desk chair, light wood" "₩35,000" "9" "Good"
        <ListingCard Size=Desktop Status=Reserved> 210×hug "Reserved" "Commuter bike, 7 speed" "₩55,000" "21"
      load more [col gap10 pad24,0,8,0 x-center] fill×hug
        <Button Type=Secondary Size=M> 220×40 "Load more items"
        "New listings are added every few minutes" Body/S muted
  footer [row gap32 pad32,120,48,120 space_between x-center] fill×hug border:line
    "© 2026 Bozor" Meta muted
    links [row gap24 pad0,0,0,0] hug×hug
      "How it works" Body/S muted
      "Safety tips" Body/S muted
      "Prohibited items" Body/S muted
      "Help" Body/S muted
  notifications panel [col gap12 pad20,20,20,20] 400×hug bg:card border:line r16
    head [row gap0 pad0,0,0,0 x-center] fill×hug
      "Notifications" Heading/H3 ink-strong
      "Mark all read" Label/S brand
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