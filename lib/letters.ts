import type { Lang } from './i18n.ts'

/** [text] is plain; [text, field, value] is a passage the record was filled from. */
type Part = [string] | [string, string, string]
type Letter = { name: string; to: string; parts: Part[] }

const en: Letter[] = [
  {
    name: 'Supplier invoice',
    to: 'Saved to purchase invoices',
    parts: [
      ['Northgate Paper Ltd', 'Supplier', 'Northgate Paper Ltd'],
      ['\nInvoice number '], ['NP-20817', 'Invoice', 'NP-20817'],
      ['\n\nThank you for your order of '], ['forty boxes of A4 paper', 'Items', '40 × A4 paper, box'],
      [', delivered to your Sharjah office on the 3rd.\n\nThe balance of '], ['AED 2,940.00 including VAT', 'Total', 'AED 2,940.00'],
      [' is payable '], ['within thirty days', 'Payment terms', '30 days'], [' by bank transfer.'],
    ],
  },
  {
    name: 'Customer email',
    to: 'Assigned to after-sales, marked urgent',
    parts: [
      ['Hi there,\n\nWe ordered twelve bar stools in October '], ['(order 7731)', 'Order', '7731'],
      [' and '], ['two of them arrived with cracked legs', 'Problem', '2 items damaged'],
      ['. We '], ['open on Friday', 'Deadline', 'Friday'],
      [' so I would really like '], ['replacements rather than a refund', 'Wants', 'Replacement'],
      [' if you can manage it.\n\nMany thanks,\n'], ['Priya, Salt & Fig', 'Customer', 'Salt & Fig, Priya'],
    ],
  },
  {
    name: 'Job application',
    to: 'Added to candidates for warehouse lead',
    parts: [
      ['Dear hiring team,\n\nI am applying for the '], ['warehouse lead', 'Role', 'Warehouse lead'],
      [' position. I have spent '], ['six years running a cold-storage site', 'Experience', '6 years, cold storage'],
      [' with a team of fourteen, and I hold a '], ['forklift licence', 'Licences', 'Forklift'],
      [' that is valid until 2029.\n\nI could start '], ['from the first of March', 'Available', '1 March'],
      ['.\n\nKind regards,\n'], ['Daniel Osei', 'Name', 'Daniel Osei'],
    ],
  },
]

const fr: Letter[] = [
  {
    name: 'Facture fournisseur',
    to: 'Enregistrée dans les factures d’achat',
    parts: [
      ['Northgate Paper Ltd', 'Fournisseur', 'Northgate Paper Ltd'],
      ['\nFacture numéro '], ['NP-20817', 'Facture', 'NP-20817'],
      ['\n\nMerci pour votre commande de '], ['quarante cartons de papier A4', 'Articles', '40 × papier A4, carton'],
      [', livrée à votre bureau de Sharjah le 3.\n\nLe solde de '], ['AED 2 940,00 TVA comprise', 'Total', 'AED 2 940,00'],
      [' est à régler '], ['sous trente jours', 'Délai de paiement', '30 jours'], [' par virement bancaire.'],
    ],
  },
  {
    name: 'E-mail d’un client',
    to: 'Transmis au service après-vente, marqué urgent',
    parts: [
      ['Bonjour,\n\nNous avons commandé douze tabourets de bar en octobre '], ['(commande 7731)', 'Commande', '7731'],
      [' et '], ['deux d’entre eux sont arrivés avec des pieds fendus', 'Problème', '2 articles abîmés'],
      ['. Nous '], ['ouvrons vendredi', 'Échéance', 'Vendredi'],
      [', j’aimerais donc '], ['un remplacement plutôt qu’un remboursement', 'Souhait', 'Remplacement'],
      [' si c’est possible.\n\nMerci beaucoup,\n'], ['Priya, Salt & Fig', 'Client', 'Salt & Fig, Priya'],
    ],
  },
  {
    name: 'Candidature',
    to: 'Ajoutée aux candidats au poste de chef d’entrepôt',
    parts: [
      ['Madame, Monsieur,\n\nJe postule au poste de '], ['chef d’entrepôt', 'Poste', 'Chef d’entrepôt'],
      ['. J’ai passé '], ['six ans à diriger un entrepôt frigorifique', 'Expérience', '6 ans, entrepôt frigorifique'],
      [' avec une équipe de quatorze personnes, et je possède un '], ['permis cariste', 'Permis', 'Cariste'],
      [' valable jusqu’en 2029.\n\nJe pourrais commencer '], ['dès le premier mars', 'Disponible', '1er mars'],
      ['.\n\nCordialement,\n'], ['Daniel Osei', 'Nom', 'Daniel Osei'],
    ],
  },
]

const ar: Letter[] = [
  {
    name: 'فاتورة مورّد',
    to: 'حُفظت في فواتير المشتريات',
    parts: [
      ['شركة نورثغيت للورق', 'المورّد', 'شركة نورثغيت للورق'],
      ['\nفاتورة رقم '], ['NP-20817', 'الفاتورة', 'NP-20817'],
      ['\n\nشكرًا لطلبكم '], ['أربعين صندوقًا من ورق A4', 'الأصناف', 'ورق A4، 40 صندوقًا'],
      ['، وقد سُلّم إلى مكتبكم في الشارقة يوم 3 من الشهر.\n\nيُسدَّد المبلغ المتبقي وقدره '], ['2,940.00 درهم شاملًا الضريبة', 'الإجمالي', '2,940.00 درهم'],
      [' '], ['خلال ثلاثين يومًا', 'مهلة السداد', '30 يومًا'], [' بتحويل مصرفي.'],
    ],
  },
  {
    name: 'رسالة من عميل',
    to: 'حُوّلت إلى خدمة ما بعد البيع بصفة عاجلة',
    parts: [
      ['مرحبًا،\n\nطلبنا اثني عشر كرسيًا مرتفعًا في أكتوبر '], ['(الطلب 7731)', 'الطلب', '7731'],
      ['، و'], ['وصل اثنان منها بأرجل مكسورة', 'المشكلة', 'قطعتان تالفتان'],
      ['. '], ['سنفتتح يوم الجمعة', 'الموعد النهائي', 'الجمعة'],
      ['، لذلك أفضّل '], ['الاستبدال على استرداد المبلغ', 'المطلوب', 'استبدال'],
      [' إن أمكن.\n\nشكرًا جزيلًا،\n'], ['بريا، مطعم سولت آند فيغ', 'العميل', 'سولت آند فيغ، بريا'],
    ],
  },
  {
    name: 'طلب توظيف',
    to: 'أُضيف إلى المرشحين لوظيفة مشرف مستودع',
    parts: [
      ['السادة فريق التوظيف،\n\nأتقدم لوظيفة '], ['مشرف مستودع', 'الوظيفة', 'مشرف مستودع'],
      ['. أمضيت '], ['ست سنوات في إدارة مستودع تبريد', 'الخبرة', '6 سنوات، مستودعات التبريد'],
      [' مع فريق من أربعة عشر شخصًا، وأحمل '], ['رخصة قيادة رافعة شوكية', 'الرخص', 'رافعة شوكية'],
      [' سارية حتى عام 2029.\n\nيمكنني البدء '], ['من الأول من مارس', 'متاح من', '1 مارس'],
      ['.\n\nمع خالص التحية،\n'], ['دانيال أوسي', 'الاسم', 'دانيال أوسي'],
    ],
  },
]

const it: Letter[] = [
  {
    name: 'Fattura fornitore',
    to: 'Salvata nelle fatture di acquisto',
    parts: [
      ['Northgate Paper Ltd', 'Fornitore', 'Northgate Paper Ltd'],
      ['\nFattura numero '], ['NP-20817', 'Fattura', 'NP-20817'],
      ['\n\nGrazie per il vostro ordine di '], ['quaranta scatole di carta A4', 'Articoli', '40 × carta A4, scatola'],
      [', consegnato al vostro ufficio di Sharjah il giorno 3.\n\nIl saldo di '], ['AED 2.940,00 IVA inclusa', 'Totale', 'AED 2.940,00'],
      [' va pagato '], ['entro trenta giorni', 'Termini di pagamento', '30 giorni'], [' con bonifico bancario.'],
    ],
  },
  {
    name: 'Email di un cliente',
    to: 'Assegnata al servizio post-vendita, urgente',
    parts: [
      ['Salve,\n\na ottobre abbiamo ordinato dodici sgabelli da bar '], ['(ordine 7731)', 'Ordine', '7731'],
      [' e '], ['due sono arrivati con le gambe spezzate', 'Problema', '2 articoli danneggiati'],
      ['. '], ['Apriamo venerdì', 'Scadenza', 'Venerdì'],
      [', quindi preferirei '], ['una sostituzione anziché un rimborso', 'Richiesta', 'Sostituzione'],
      [', se possibile.\n\nGrazie mille,\n'], ['Priya, Salt & Fig', 'Cliente', 'Salt & Fig, Priya'],
    ],
  },
  {
    name: 'Candidatura',
    to: 'Aggiunta ai candidati per responsabile di magazzino',
    parts: [
      ['Gentile team di selezione,\n\nmi candido per il ruolo di '], ['responsabile di magazzino', 'Ruolo', 'Responsabile di magazzino'],
      ['. Ho trascorso '], ['sei anni a gestire un magazzino frigorifero', 'Esperienza', '6 anni, magazzino frigorifero'],
      [' con un team di quattordici persone, e ho il '], ['patentino per carrelli elevatori', 'Patentini', 'Carrelli elevatori'],
      [' valido fino al 2029.\n\nPotrei iniziare '], ['dal primo marzo', 'Disponibile', '1 marzo'],
      ['.\n\nCordiali saluti,\n'], ['Daniel Osei', 'Nome', 'Daniel Osei'],
    ],
  },
]

export const LETTERS: Record<Lang, Letter[]> = { ar, en, fr, it }
