type Question = { q: string; a: string; home?: boolean }

export const FAQ_GROUPS: { name: string; items: Question[] }[] = [
  {
    name: 'Time and price',
    items: [
      { q: 'How long will my project take?', home: true, a: 'It depends on the size. A small site is quick, and an ERP for several departments takes longer. Quick turnaround is one of our main promises, and you get a date from us before we start.' },
      { q: 'How do you price a project?', home: true, a: 'On quality. We look at what it takes to build your project properly and price that. If the budget is tight, we would rather build less of it well than all of it badly.' },
      { q: 'Do small changes turn into big invoices?', home: true, a: 'No. We do not make a big deal out of small things. A line of text or a small adjustment should not need a negotiation.' },
      { q: 'What does Cloudflare cost me?', a: 'Nothing. We include it, free, on every application we build.' },
    ],
  },
  {
    name: 'After launch',
    items: [
      { q: 'What happens once it is live?', home: true, a: 'Your three-month warranty starts on launch day. We keep looking after the project for that whole time, and the warranty is exclusive to Asyxa.' },
      { q: 'Can you look after it for longer?', a: 'Yes. You can keep a dedicated developer from us by the month, for as long as there is work to do.' },
      { q: 'Can you improve a system someone else built?', a: 'Yes. Send us what you have. We will look at it and tell you whether it is better to improve it or replace it.' },
    ],
  },
  {
    name: 'What we build',
    items: [
      { q: 'Which platform should I choose?', a: 'You do not have to know. Tell us what the business needs to do, and we will suggest a platform and explain why.' },
      { q: 'Do you build iPhone apps?', a: 'Yes, for iPhone, iPad and Android. We can build them natively, or both from one shared codebase.' },
      { q: 'Can you connect the systems I already use?', a: 'Usually, yes. Shops, accounting, ERP, CRM, WhatsApp and most other tools can pass data to each other.' },
      { q: 'Can my project stay confidential?', a: 'Yes. Tell us at the start and leave the details out of your first message. Confidential projects never appear on this site.' },
    ],
  },
  {
    name: 'About Asyxa',
    items: [
      { q: 'Why have I not seen your adverts?', home: true, a: 'Because there are none. We spend $0 on advertising and put the effort into keeping the clients we have happy.' },
      { q: 'Where are your clients?', a: 'In the UAE, USA, UK, India, Malaysia and other countries. We work remotely with all of them.' },
      { q: 'Can I hire one of your developers?', a: 'Yes, by the month. They work on your projects, alongside your team.' },
    ],
  },
]

export const FAQ = FAQ_GROUPS.flatMap((g) => g.items)
