# Figma spec: 04 Admin (1440)
Exported from "Bozor — C2C Marketplace UI (v1)". Read with docs/design-tokens.css and docs/design-map.md.

Legend:
- Frame line: Name [row|col gapN padTop,Right,Bottom,Left align x-crossAlign] W×H bg:token border:token rN
- W×H: number = fixed px, fill = fill parent, hug = fit content
- "text" TextStyle colorToken
- <Component Prop=Value> W×H "texts inside" = instance of a component from 01 Foundations
- icon:name = icon component; img = photo; colours are variable names from design-tokens.css (hex if unbound)

## A1 · Dashboard
A1 · Dashboard [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:home
      "Dashboard" Label/M ink-strong
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:flag
      "Reports" Body/M ink
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:tag
      "Listings" Body/M ink
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:user
      "Users" Body/M ink
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:star
      "Reviews" Body/M ink
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:clock
      "Audit log" Body/M ink
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Good evening, Cookie" Heading/H1 ink-strong
        "Monday, 30 November · here's what needs you to…" Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    kpis [row gap16 pad0,0,0,0] fill×hug
      kpi/reports [col gap8 pad24,24,24,24] fill×hug bg:#fde8e8 r16
        "Open reports" Label/M danger
        "12" Display/L danger
        "3 listings auto-hidden, waiting for review" Body/S danger
        <Button Type=Primary Size=M> 120×40 "Review now"
      kpi [col gap6 pad24,24,24,24] fill×hug bg:card border:line r16
        "New users today" Body/S muted
        "42" Display/L ink-strong
        "+12% vs last Monday" Meta brand
      kpi [col gap6 pad24,24,24,24] fill×hug bg:card border:line r16
        "New listings" Body/S muted
        "128" Display/L ink-strong
        "+8%" Meta brand
      kpi [col gap6 pad24,24,24,24] fill×hug bg:card border:line r16
        "Active chats" Body/S muted
        "356" Display/L ink-strong
        "−3%" Meta danger
      kpi [col gap6 pad24,24,24,24] fill×hug bg:card border:line r16
        "Deals completed" Body/S muted
        "37" Display/L ink-strong
        "+21%" Meta brand
    row [row gap16 pad0,0,0,0] fill×hug
      chart [col gap20 pad24,24,24,24] fill×hug bg:card border:line r16
        h [row gap0 pad0,0,0,0] fill×hug
          "New listings · last 30 days" Heading/H3 ink-strong
          chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
            "30 days" Label/S muted
        bars [row gap6 pad0,0,0,0 x-max] fill×200
          rect fill×87 brand-soft
          rect fill×98 brand-soft
          rect fill×81 brand-soft
          rect fill×113 brand-soft
          rect fill×108 brand-soft
          rect fill×126 brand-soft
          rect fill×119 brand-soft
          rect fill×101 brand-soft
          rect fill×123 brand-soft
          rect fill×133 brand-soft
          rect fill×141 brand-soft
          rect fill×130 brand-soft
          rect fill×122 brand-soft
          rect fill×139 brand-soft
          rect fill×154 brand-soft
          rect fill×146 brand-soft
          rect fill×137 brand-soft
          rect fill×161 brand-soft
          rect fill×169 brand-soft
          rect fill×151 brand-soft
          rect fill×164 brand-soft
          rect fill×175 brand-soft
          rect fill×167 brand-soft
          rect fill×182 brand-soft
          rect fill×178 brand-soft
          rect fill×171 brand-soft
          rect fill×189 brand-soft
          rect fill×181 brand-soft
          rect fill×196 brand-soft
          rect fill×179 brand
      attention [col gap14 pad24,24,24,24] 380×hug bg:card border:line r16
        "Needs attention" Heading/H3 ink-strong
        item [row gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:#fde8e8 r18
            icon:flag
          t [col gap2 pad0,0,0,0] fill×hug
            "3 listings auto-hidden" Label/M ink-strong
            "Hidden after 3+ reports" Meta muted
          icon:chevron-right
        item [row gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:cond/fair-bg r18
            icon:user
          t [col gap2 pad0,0,0,0] fill×hug
            "2 users with 3+ reports" Label/M ink-strong
            "Jae S., Daniel P." Meta muted
          icon:chevron-right
        item [row gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:cond/fair-bg r18
            icon:star
          t [col gap2 pad0,0,0,0] fill×hug
            "1 possible review swap" Label/M ink-strong
            "Two accounts reviewing each other" Meta muted
          icon:chevron-right
        item [row gap12 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 36×36 bg:cond/good-bg r18
            icon:tag
          t [col gap2 pad0,0,0,0] fill×hug
            "5 listings in wrong category" Label/M ink-strong
            "Flagged by keyword list" Meta muted
          icon:chevron-right
    recent [col gap12 pad24,24,24,24] fill×hug bg:card border:line r16
      "Recent admin actions" Heading/H3 ink-strong
      a [row gap12 pad0,0,0,0 x-center] fill×hug
        icon:clock
        "Cookie hid “iPhone 15 Pro – ₩300,000”" Body/M ink
        "Looks like a scam · 12 min ago" Meta muted
      a [row gap12 pad0,0,0,0 x-center] fill×hug
        icon:clock
        "Cookie suspended Daniel P. for 7 days" Body/M ink
        "No-show twice · 1 h ago" Meta muted
      a [row gap12 pad0,0,0,0 x-center] fill×hug
        icon:clock
        "Cookie dismissed a report on “Desk chair”" Body/M ink
        "Report not valid · 3 h ago" Meta muted

## A2 · Reports
A2 · Reports [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:home
      "Dashboard" Body/M ink
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:flag
      "Reports" Label/M ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:tag
      "Listings" Body/M ink
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:user
      "Users" Body/M ink
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:star
      "Reviews" Body/M ink
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:clock
      "Audit log" Body/M ink
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Reports" Heading/H1 ink-strong
        "Sorted by number of reports, then oldest first" Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    filters [row gap8 pad0,0,0,0] hug×hug
      chip [row gap4 pad6,12,6,12] hug×hug bg:ink-strong r999
        "All 12" Label/S card
      chip [row gap4 pad6,12,6,12] hug×hug bg:surface r999
        "Listings 8" Label/S muted
      chip [row gap4 pad6,12,6,12] hug×hug bg:surface r999
        "Users 4" Label/S muted
      chip [row gap4 pad6,12,6,12] hug×hug bg:#fde8e8 r999
        "Auto-hidden 3" Label/S danger
    split [row gap16 pad0,0,0,0] fill×hug
      queue [col gap0 pad0,0,0,0] 420×hug bg:card border:line r16
        report [row gap12 pad16,20,16,20] fill×hug bg:surface border:line
          img 48×48 r8
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
                "Listing" Label/S muted
              chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
                "Auto-hidden" Label/S danger
            "iPhone 15 Pro – ₩300,000" Label/M ink-strong
            "Looks like a scam or fake" Body/S danger
            "5 reports · 2 h ago" Meta muted
        report [row gap12 pad16,20,16,20] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
            icon:user
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
                "User" Label/S muted
            "Daniel P." Label/M ink-strong
            "Didn't show up to the meet-up" Body/S cond/fair-ink
            "3 reports · 5 h ago" Meta muted
        report [row gap12 pad16,20,16,20] fill×hug border:line
          img 48×48 r8
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
                "Listing" Label/S muted
            "Cheap medicine, cash only" Label/M ink-strong
            "Prohibited item" Body/S danger
            "3 reports · 6 h ago" Meta muted
        report [row gap12 pad16,20,16,20] fill×hug border:line
          avatar [row gap0 pad0,0,0,0 center x-center] 48×48 bg:surface r24
            icon:user
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
                "User" Label/S muted
            "Jae S." Label/M ink-strong
            "Rude or harassing messages" Body/S cond/fair-ink
            "2 reports · 1 d ago" Meta muted
        report [row gap12 pad16,20,16,20] fill×hug border:line
          img 48×48 r8
          t [col gap4 pad0,0,0,0] fill×hug
            top [row gap6 pad0,0,0,0 x-center] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
                "Listing" Label/S muted
            "Bike – brand new" Label/M ink-strong
            "Wrong category or misleading photos" Body/S cond/good-ink
            "1 report · 1 d ago" Meta muted
      detail [col gap20 pad24,24,24,24] fill×hug bg:card border:line r16
        head [row gap16 pad0,0,0,0] fill×hug
          img 96×96 r8
          t [col gap6 pad0,0,0,0] fill×hug
            tags [row gap6 pad0,0,0,0] hug×hug
              chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
                "Listing" Label/S muted
              chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
                "Auto-hidden" Label/S danger
            "iPhone 15 Pro – ₩300,000" Heading/H2 ink-strong
            "Electronics · Posted 1 d ago · 214 views · 9 c…" Body/S muted
            "Seller: newseller2026 · joined 2 days ago · no…" Body/S ink
        reasons [col gap10 pad0,0,0,0] fill×hug
          "Why people reported it" Heading/H3 ink-strong
          r [row gap8 pad0,0,0,0] fill×hug
            "Looks like a scam or fake" Body/M ink
            chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
              "×3" Label/S danger
          r [row gap8 pad0,0,0,0] fill×hug
            "Asked to pay outside the app" Body/M ink
            chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
              "×1" Label/S muted
          r [row gap8 pad0,0,0,0] fill×hug
            "Prohibited item" Body/M ink
            chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
              "×1" Label/S muted
        notes [col gap8 pad0,0,0,0] fill×hug
          "Reporter notes" Heading/H3 ink-strong
          q [col gap0 pad12,14,12,14] fill×hug bg:surface r10
            "“Price is way too low and he asked me to send …" Body/S ink
          q [col gap0 pad12,14,12,14] fill×hug bg:surface r10
            "“Same photos are on another site with a differ…" Body/S ink
        note [col gap8 pad0,0,0,0] fill×hug
          "Internal note" Label/S ink-strong
          input [row gap0 pad12,14,12,14] fill×72 bg:card border:line r10
            "Only admins can see this. Why are you taking t…" Body/S muted
        actions [row gap10 pad0,0,0,0 x-center] fill×hug
          <Button Type=Secondary Size=M> 120×40 "Dismiss"
          <Button Type=Secondary Size=M> 120×40 "Warn seller"
          <Button Type=Secondary Size=M> 120×40 "Suspend 7 days"
          sp [row gap0 pad0,0,0,0] fill×hug
          "Ban user" Label/M danger
          <Button Type=Primary Size=M> 120×40 "Keep hidden"

## A3 · Listings
A3 · Listings [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:home
      "Dashboard" Body/M ink
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:flag
      "Reports" Body/M ink
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:tag
      "Listings" Label/M ink-strong
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:user
      "Users" Body/M ink
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:star
      "Reviews" Body/M ink
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:clock
      "Audit log" Body/M ink
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Listings" Heading/H1 ink-strong
        "All listings across Korea" Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    filters [row gap8 pad0,0,0,0] hug×hug
      select [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r10
        "Status: All" Body/S ink
        icon:chevron-down
      select [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r10
        "Category: All" Body/S ink
        icon:chevron-down
      select [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r10
        "Condition: All" Body/S ink
        icon:chevron-down
      select [row gap6 pad8,12,8,12 x-center] hug×hug bg:card border:line r10
        "Posted: Any time" Body/S ink
        icon:chevron-down
    table [col gap0 pad0,0,0,0] fill×hug bg:card border:line r16
      thead [row gap16 pad12,20,12,20 x-center] fill×hug bg:surface
        th [row gap0 pad0,0,0,0] fill×hug
          "Item" Meta muted
        th [row gap0 pad0,0,0,0] 140×16
          "Seller" Meta muted
        th [row gap0 pad0,0,0,0] 110×16
          "Category" Meta muted
        th [row gap0 pad0,0,0,0] 110×16
          "Condition" Meta muted
        th [row gap0 pad0,0,0,0] 100×16
          "Price" Meta muted
        th [row gap0 pad0,0,0,0] 100×16
          "Status" Meta muted
        th [row gap0 pad0,0,0,0] 70×16
          "Reports" Meta muted
        th [row gap0 pad0,0,0,0] 70×16
          "Posted" Meta muted
        th [row gap0 pad0,0,0,0] 24×16
          "" Meta muted
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "Wooden desk chair" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Minji K." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Furniture" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=Good> hug×hug "Good"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩45,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Available" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "2h ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "Laptop 13", 8GB RAM" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Minji K." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Electronics" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=New> hug×hug "New"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩380,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Available" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "1w ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "Rice cooker + kettle set" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Minji K." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Kitchen" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=Fair> hug×hug "Fair"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩30,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/good-bg r999
            "Reserved" Label/S cond/good-ink
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "5d ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "City bike with basket" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Linh T." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Bikes" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=Good> hug×hug "Good"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩60,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
            "Sold" Label/S muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "2d ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "iPhone 15 Pro" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "newseller2026" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Electronics" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=New> hug×hug "New"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩300,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Hidden" Label/S danger
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "5" Label/M danger
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "1d ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "Winter puffer jacket" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Minji K." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Clothing" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=Good> hug×hug "Good"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩70,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Available" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "3d ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "Floor lamp + textbooks" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Minji K." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Furniture" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=Good> hug×hug "Good"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩25,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Available" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "1" Label/M danger
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "1d ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          img 40×40 r8
          it [col gap0 pad0,0,0,0] hug×hug
            "Broken monitor 27"" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Jae S." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          "Electronics" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 110×20
          <Condition Level=For parts> hug×hug "For parts"
        td [row gap10 pad0,0,0,0 x-center] 100×20
          "₩10,000" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 100×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Available" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 70×20
          "4h ago" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more

## A4 · Users
A4 · Users [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:home
      "Dashboard" Body/M ink
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:flag
      "Reports" Body/M ink
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:tag
      "Listings" Body/M ink
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:user
      "Users" Label/M ink-strong
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:star
      "Reviews" Body/M ink
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:clock
      "Audit log" Body/M ink
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Users" Heading/H1 ink-strong
        "1,284 accounts" Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    table [col gap0 pad0,0,0,0] fill×hug bg:card border:line r16
      thead [row gap16 pad12,20,12,20 x-center] fill×hug bg:surface
        th [row gap0 pad0,0,0,0] fill×hug
          "User" Meta muted
        th [row gap0 pad0,0,0,0] 170×16
          "Area" Meta muted
        th [row gap0 pad0,0,0,0] 120×16
          "Verified" Meta muted
        th [row gap0 pad0,0,0,0] 80×16
          "Listings" Meta muted
        th [row gap0 pad0,0,0,0] 80×16
          "Reports" Meta muted
        th [row gap0 pad0,0,0,0] 170×16
          "Status" Meta muted
        th [row gap0 pad0,0,0,0] 90×16
          "Joined" Meta muted
        th [row gap0 pad0,0,0,0] 24×16
          "" Meta muted
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
            icon:user
          u [col gap0 pad0,0,0,0] hug×hug
            "Minji K." Label/M ink-strong
            "minji@gmail.com" Meta muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          "Seoul · Mapo-gu" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 120×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Kakao" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "6" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Active" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 90×20
          "Mar 2025" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
            icon:user
          u [col gap0 pad0,0,0,0] hug×hug
            "Jae S." Label/M ink-strong
            "jae.s@naver.com" Meta muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          "Busan · Haeundae-gu" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 120×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Kakao" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "3" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "2" Label/M danger
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/fair-bg r999
            "Warned" Label/S cond/fair-ink
        td [row gap10 pad0,0,0,0 x-center] 90×20
          "Jun 2025" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
            icon:user
          u [col gap0 pad0,0,0,0] hug×hug
            "Daniel P." Label/M ink-strong
            "daniel.p@gmail.com" Meta muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          "Incheon" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "—" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "1" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "3" Label/M danger
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Suspended · 6 d left" Label/S danger
        td [row gap10 pad0,0,0,0 x-center] 90×20
          "Sep 2026" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
            icon:user
          u [col gap0 pad0,0,0,0] hug×hug
            "Linh T." Label/M ink-strong
            "linh.t@gmail.com" Meta muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          "Daejeon" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 120×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Kakao" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "4" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Active" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 90×20
          "Jan 2026" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
            icon:user
          u [col gap0 pad0,0,0,0] hug×hug
            "newseller2026" Label/M ink-strong
            "ns2026@mail.com" Meta muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          "Seoul" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "—" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "1" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "5" Label/M danger
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Banned" Label/S danger
        td [row gap10 pad0,0,0,0 x-center] 90×20
          "Nov 2026" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
            icon:user
          u [col gap0 pad0,0,0,0] hug×hug
            "Cookie" Label/M ink-strong
            "cookie@gmail.com" Meta muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          "Busan · Haeundae-gu" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 120×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Kakao" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "2" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 80×20
          "0" Label/M muted
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/new-bg r999
            "Active" Label/S cond/new-ink
        td [row gap10 pad0,0,0,0 x-center] 90×20
          "Nov 2026" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 24×20
          icon:more

## A5 · User detail
A5 · User detail [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:home
      "Dashboard" Body/M ink
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:flag
      "Reports" Body/M ink
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:tag
      "Listings" Body/M ink
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:user
      "Users" Label/M ink-strong
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:star
      "Reviews" Body/M ink
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:clock
      "Audit log" Body/M ink
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Daniel P." Heading/H1 ink-strong
        "Users / Daniel P." Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    split [row gap16 pad0,0,0,0] fill×hug
      profile [col gap14 pad24,24,24,24] 340×hug bg:card border:line r16
        avatar [row gap0 pad0,0,0,0 center x-center] 72×72 bg:surface r36
          icon:user
        "Daniel P." Heading/H2 ink-strong
        tags [row gap6 pad0,0,0,0] hug×hug
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Suspended · 6 d left" Label/S danger
          chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
            "Not verified" Label/S muted
        kv [row gap0 pad0,0,0,0] fill×hug
          "Email" Body/S muted
          "daniel.p@gmail.com" Label/M ink-strong
        kv [row gap0 pad0,0,0,0] fill×hug
          "Area" Body/S muted
          "Incheon" Label/M ink-strong
        kv [row gap0 pad0,0,0,0] fill×hug
          "Joined" Body/S muted
          "Sep 2026 · Google" Label/M ink-strong
        kv [row gap0 pad0,0,0,0] fill×hug
          "Listings" Body/S muted
          "1 active · 4 sold" Label/M ink-strong
        kv [row gap0 pad0,0,0,0] fill×hug
          "Rating" Body/S muted
          "3.1 ★ (7 reviews)" Label/M ink-strong
        actions [col gap8 pad0,0,0,0] fill×hug
          <Button Type=Secondary Size=M> fill×40 "Lift suspension"
          <Button Type=Secondary Size=M> fill×40 "Warn user"
          "Ban user" Label/M danger
      right [col gap16 pad0,0,0,0] fill×hug
        tabs [row gap28 pad0,0,0,0] fill×hug border:line
          tab [col gap0 pad0,0,12,0] hug×hug border:ink-strong
            "Reports 3" Label/M ink-strong
          tab [col gap0 pad0,0,12,0] hug×hug
            "Listings 5" Body/M muted
          tab [col gap0 pad0,0,12,0] hug×hug
            "Reviews 7" Body/M muted
          tab [col gap0 pad0,0,12,0] hug×hug
            "Admin actions 2" Body/M muted
        report [col gap8 pad24,24,24,24] fill×hug bg:card border:line r16
          h [row gap8 pad0,0,0,0 x-center] fill×hug
            "Didn't show up to the meet-up" Label/M ink-strong
            "Nov 28" Meta muted
          "Reported by Linh T." Body/S muted
          "“Waited 40 minutes at Bupyeong station, no rep…" Body/S ink
        report [col gap8 pad24,24,24,24] fill×hug bg:card border:line r16
          h [row gap8 pad0,0,0,0 x-center] fill×hug
            "Didn't show up to the meet-up" Label/M ink-strong
            "Nov 21" Meta muted
          "Reported by Cookie" Body/S muted
          "“Cancelled 5 minutes before, second time.”" Body/S ink
        report [col gap8 pad24,24,24,24] fill×hug bg:card border:line r16
          h [row gap8 pad0,0,0,0 x-center] fill×hug
            "Rude or harassing messages" Label/M ink-strong
            "Nov 12" Meta muted
          "Reported by Jae S." Body/S muted
          "No note" Body/S ink

## A6 · Reviews
A6 · Reviews [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:home
      "Dashboard" Body/M ink
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:flag
      "Reports" Body/M ink
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:tag
      "Listings" Body/M ink
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:user
      "Users" Body/M ink
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:star
      "Reviews" Label/M ink-strong
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:clock
      "Audit log" Body/M ink
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Reviews" Heading/H1 ink-strong
        "Hide abusive or fake reviews" Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    table [col gap0 pad0,0,0,0] fill×hug bg:card border:line r16
      thead [row gap16 pad12,20,12,20 x-center] fill×hug bg:surface
        th [row gap0 pad0,0,0,0] 220×16
          "Review" Meta muted
        th [row gap0 pad0,0,0,0] 80×16
          "Rating" Meta muted
        th [row gap0 pad0,0,0,0] fill×hug
          "Text" Meta muted
        th [row gap0 pad0,0,0,0] 180×16
          "Flag" Meta muted
        th [row gap0 pad0,0,0,0] 80×16
          "" Meta muted
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 220×20
          "Jae S. → Minji K." Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 80×20
          icon:star
          "5.0" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Chair was exactly as described, friendly!" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 180×20
          "—" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 80×20
          "Hide" Label/M muted
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 220×20
          "Acc_A1 → Acc_B2" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 80×20
          icon:star
          "5.0" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Great seller!!!" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 180×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/fair-bg r999
            "Possible review swap" Label/S cond/fair-ink
        td [row gap10 pad0,0,0,0 max x-center] 80×20
          "Hide" Label/M danger
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 220×20
          "Acc_B2 → Acc_A1" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 80×20
          icon:star
          "5.0" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Great buyer!!!" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 180×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/fair-bg r999
            "Possible review swap" Label/S cond/fair-ink
        td [row gap10 pad0,0,0,0 max x-center] 80×20
          "Hide" Label/M danger
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 220×20
          "Daniel P. → Linh T." Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 80×20
          icon:star
          "1.0" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "[abusive language]" Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 180×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Abusive words" Label/S danger
        td [row gap10 pad0,0,0,0 max x-center] 80×20
          "Hide" Label/M danger
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 220×20
          "Linh T. → Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 80×20
          icon:star
          "4.5" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Quick replies, easy meet-up." Body/S ink
        td [row gap10 pad0,0,0,0 x-center] 180×20
          "—" Body/S muted
        td [row gap10 pad0,0,0,0 max x-center] 80×20
          "Hide" Label/M muted

## A7 · Audit log
A7 · Audit log [row gap0 pad0,0,0,0] 1440×900 bg:bg
  sidebar [col gap4 pad24,16,24,16] 248×fill bg:card border:line
    brand [row gap8 pad0,0,20,8 x-center] hug×hug
      "bozor" Heading/H2 ink-strong
      chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
        "Admin" Label/S muted
    nav/Dashboard [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:home
      "Dashboard" Body/M ink
    nav/Reports [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:flag
      "Reports" Body/M ink
      chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
        "12" Label/S danger
    nav/Listings [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:tag
      "Listings" Body/M ink
    nav/Users [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:user
      "Users" Body/M ink
    nav/Reviews [row gap10 pad10,12,10,12 x-center] fill×hug r10
      icon:star
      "Reviews" Body/M ink
    nav/Audit log [row gap10 pad10,12,10,12 x-center] fill×hug bg:surface r10
      icon:clock
      "Audit log" Label/M ink-strong
    sp [col gap0 pad0,0,0,0] hug×fill
    me [row gap10 pad8,8,8,8 x-center] fill×hug
      avatar [row gap0 pad0,0,0,0 center x-center] 32×32 bg:surface r16
        icon:user
      t [col gap0 pad0,0,0,0] hug×hug
        "Cookie" Label/M ink-strong
        "Owner" Meta muted
  main [col gap24 pad32,40,48,40] fill×fill
    header [row gap16 pad0,0,0,0 x-center] fill×hug
      title [col gap4 pad0,0,0,0] fill×hug
        "Audit log" Heading/H1 ink-strong
        "Every admin action, who did it and why" Body/M muted
      search [row gap8 pad0,14,0,14 x-center] 300×40 bg:card border:line r10
        icon:search
        "Search users, listings, IDs…" Body/S muted
    table [col gap0 pad0,0,0,0] fill×hug bg:card border:line r16
      thead [row gap16 pad12,20,12,20 x-center] fill×hug bg:surface
        th [row gap0 pad0,0,0,0] 140×16
          "Time" Meta muted
        th [row gap0 pad0,0,0,0] 120×16
          "Admin" Meta muted
        th [row gap0 pad0,0,0,0] 170×16
          "Action" Meta muted
        th [row gap0 pad0,0,0,0] 200×16
          "Target" Meta muted
        th [row gap0 pad0,0,0,0] fill×hug
          "Note" Meta muted
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Nov 30, 23:12" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Hid listing" Label/S danger
        td [row gap10 pad0,0,0,0 x-center] 200×20
          "iPhone 15 Pro" Body/S ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Looks like a scam, 5 reports" Body/S ink
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Nov 30, 22:05" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:#fde8e8 r999
            "Suspended 7 days" Label/S danger
        td [row gap10 pad0,0,0,0 x-center] 200×20
          "Daniel P." Body/S ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Second no-show" Body/S ink
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Nov 30, 20:41" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:surface r999
            "Dismissed report" Label/S muted
        td [row gap10 pad0,0,0,0 x-center] 200×20
          "Wooden desk chair" Body/S ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Report not valid" Body/S ink
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Nov 30, 18:10" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/good-bg r999
            "Changed category" Label/S cond/good-ink
        td [row gap10 pad0,0,0,0 x-center] 200×20
          "Bike – brand new" Body/S ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Kitchen → Bikes" Body/S ink
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Nov 29, 14:32" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/fair-bg r999
            "Warned user" Label/S cond/fair-ink
        td [row gap10 pad0,0,0,0 x-center] 200×20
          "Jae S." Body/S ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Rude messages" Body/S ink
      row [row gap16 pad12,20,12,20 x-center] fill×hug border:line
        td [row gap10 pad0,0,0,0 x-center] 140×20
          "Nov 29, 09:03" Body/S muted
        td [row gap10 pad0,0,0,0 x-center] 120×20
          "Cookie" Label/M ink-strong
        td [row gap10 pad0,0,0,0 x-center] 170×20
          chip [row gap4 pad3,8,3,8] hug×hug bg:cond/fair-bg r999
            "Hid review" Label/S cond/fair-ink
        td [row gap10 pad0,0,0,0 x-center] 200×20
          "Daniel P. → Linh T." Body/S ink-strong
        td [row gap10 pad0,0,0,0 x-center] fill×hug
          "Abusive words" Body/S ink