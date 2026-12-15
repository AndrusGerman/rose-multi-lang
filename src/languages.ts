// A missing third field means there is no separate "Te adoro" entry.
const catalog = `
Español|Te amo|Te adoro
Inglés|I love you|I adore you
Francés|Je t’aime|Je t’adore
Italiano|Ti amo|Ti adoro
Portugués|Eu te amo|Eu te adoro
Alemán|Ich liebe dich|Ich verehre dich
Catalán|T’estimo|T’adoro
Gallego|Ámote|Adórote
Euskera|Maite zaitut|Izugarri maite zaitut
Rumano|Te iubesc|Te ador
Neerlandés|Ik hou van je|Ik aanbid je
Sueco|Jag älskar dig|Jag avgudar dig
Danés|Jeg elsker dig|Jeg forguder dig
Noruego|Jeg elsker deg|Jeg forguder deg
Finés|Rakastan sinua|Jumaloin sinua
Islandés|Ég elska þig|Ég dýrka þig
Feroés|Eg elski teg
Frisón occidental|Ik hâld fan dy
Luxemburgués|Ech hunn dech gär
Irlandés|Tá grá agam duit
Gaélico escocés|Tha gaol agam ort
Galés|Dw i’n dy garu di|Dw i’n dy addoli di
Bretón|Me az kar
Córnico|My a’th kar
Manés|Ta graih aym ort
Occitano|T’aimi|T’adòri
Corso|Ti tengu caru
Sardo|T’amo
Siciliano|T’amu
Napolitano|Te voglio bene
Romanche|Jau t’am
Latín|Te amo|Te adoro
Esperanto|Mi amas vin|Mi adoras vin
Interlingua|Io te ama|Io te adora
Maltés|Inħobbok|Nadurak
Griego|Σ’ αγαπώ|Σε λατρεύω
Albanés|Të dua|Të adhuroj
Polaco|Kocham cię|Uwielbiam cię
Checo|Miluji tě|Zbožňuji tě
Eslovaco|Ľúbim ťa|Zbožňujem ťa
Esloveno|Ljubim te|Obožujem te
Croata|Volim te|Obožavam te
Bosnio|Volim te|Obožavam te
Serbio|Волим те|Обожавам те
Macedonio|Те сакам|Те обожавам
Búlgaro|Обичам те|Обожавам те
Ruso|Я тебя люблю|Я тебя обожаю
Ucraniano|Я тебе кохаю|Я тебе обожнюю
Bielorruso|Я цябе кахаю|Я цябе абажаю
Húngaro|Szeretlek|Imádlak
Estonio|Ma armastan sind|Ma jumaldan sind
Letón|Es tevi mīlu|Es tevi dievinu
Lituano|Aš tave myliu|Aš tave dievinu
Georgiano|მიყვარხარ|გაღმერთებ
Armenio|Ես քեզ սիրում եմ|Ես քեզ պաշտում եմ
Turco|Seni seviyorum|Sana bayılıyorum
Azerí|Mən səni sevirəm
Kazajo|Мен сені сүйемін
Kirguís|Мен сени сүйөм
Uzbeko|Men seni sevaman
Turcomano|Men seni söýýärin
Tártaro|Мин сине яратам
Baskir|Мин һине яратам
Mongol|Би чамд хайртай
Tayiko|Ман туро дӯст медорам
Kurdo kurmanji|Ez ji te hez dikim
Persa|دوستت دارم|عاشقتم
Árabe|أحبك|أعشقك
Hebreo|אני אוהב אותך|אני מעריץ אותך
Yidis|איך האָב דיך ליב
Pastún|زه تا سره مینه لرم
Urdu|میں تم سے پیار کرتا ہوں
Hindi|मैं तुमसे प्यार करता हूँ|मैं तुम्हें बहुत चाहता हूँ
Bengalí|আমি তোমাকে ভালোবাসি
Nepalí|म तिमीलाई माया गर्छु
Punyabí|ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ
Guyaratí|હું તને પ્રેમ કરું છું
Maratí|मी तुझ्यावर प्रेम करतो
Tamil|நான் உன்னை காதலிக்கிறேன்
Telugu|నేను నిన్ను ప్రేమిస్తున్నాను
Canarés|ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ
Malayalam|ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു
Cingalés|මම ඔයාට ආදරෙයි
Odia|ମୁଁ ତୁମକୁ ଭଲ ପାଏ
Asamés|মই তোমাক ভাল পাওঁ
Sánscrito|त्वयि स्निह्यामि
Birmano|ချစ်တယ်
Tailandés|ฉันรักคุณ
Lao|ຂ້ອຍຮັກເຈົ້າ
Jemer|ខ្ញុំស្រឡាញ់អ្នក
Vietnamita|Anh yêu em|Anh yêu em rất nhiều
Chino mandarín|我爱你|我好爱你
Cantonés|我愛你
Japonés|愛してる|大好きだよ
Coreano|사랑해|정말 좋아해
Hmong|Kuv hlub koj
Indonesio|Aku cinta kamu|Aku memujamu
Malayo|Saya cinta padamu|Aku memujamu
Javanés|Aku tresna karo kowe
Sundanés|Abdi bogoh ka anjeun
Tagalo|Mahal kita|Sinasamba kita
Cebuano|Gihigugma tika
Ilocano|Ay-ayaten ka
Hiligainón|Palangga ta ka
Waray|Hinigugma ko ikaw
Maorí|Aroha ana ahau ki a koe|Aroha nui ahau ki a koe
Hawaiano|Aloha au iā ʻoe
Samoano|Ou te alofa ia te oe
Tongano|ʻOku ou ʻofa atu
Tahitiano|Ua here au ia oe
Fiyiano|Au domoni iko
Chamorro|Hu guaiya hao
Tok pisin|Mi laikim yu
Bislama|Mi lavem yu
Malgache|Tiako ianao
Suajili|Nakupenda|Nakupenda sana
Afrikáans|Ek het jou lief|Ek aanbid jou
Zulú|Ngiyakuthanda|Ngikuthanda kakhulu
Xhosa|Ndiyakuthanda
Sesotho|Kea u rata
Setsuana|Ke a go rata
Shona|Ndinokuda
Chichewa|Ndimakukonda
Kinyarwanda|Ndagukunda
Kirundi|Ndagukunda
Luganda|Nkwagala
Lingala|Nalingi yo|Nalingi yo mingi
Yoruba|Mo nífẹ̀ẹ́ rẹ
Igbo|A hụrụ m gị n’anya
Hausa|Ina son ki
Somalí|Waan ku jeclahay
Amárico|እወድሻለሁ
Oromo|Sin jaalladha
Wólof|Dama la bëgg
Bambara|N b’i fè
Ewe|Melɔ̃ wò
Twi|Me dɔ wo
Tsonga|Ndza ku randza
Venda|Ndi a ni funa
Suazi|Ngiyakutsandza
Criollo haitiano|Mwen renmen ou|Mwen adore w
Papiamento|Mi stima bo
Guaraní|Rohayhu
Quechua|Kuyayki
Aimara|Munsma
Náhuatl|Nimitztlazohtla
Maya yucateco|In k’áatech
Mapudungun|Inche ayün eymi
Navajo|Ayóó anííníshní
Cheroqui|ᎬᎨᏳᎢ
Inuktitut|ᓇᒡᓕᒋᕙᒋᑦ
Groenlandés|Asavakkit
Ojibwa|Gizaagi’in
Cree|Kisâkihitin
Mohawk|Konoronhkwa
Asturiano|Quiérote
Aragonés|T’aimo
Friulano|Ti vuei ben
Escocés (scots)|A luve ye
Sami septentrional|Mun ráhkistan du
Frisón de Saterland|Iek hääb die ljoo
Limburgués|Ik hald van dich
Arrumano|Ti voi
Uigur|مەن سىزنى سۆيۈمەن
Chuvasio|Эпӗ сана юрататӑп
Yakuto|Мин эйигин таптыыбын
Buriato|Би шамдаа дуратайб
Osetio|Æз дæ уарзын
Udmurto|Мон тонэ яратӥсько
Calmuco|Би чамд дуртав
Lezguio|Заз вун кӏанзава
Kurdo soraní|تۆم خۆش ئەوێ
Balinés|Titiyang tresna sareng ragane
Marshalés|Ij io̧kwe eok
Gilbertés|I tangiriko
Palauano|A kultoir er kau
Tuvaluano|Au e fia fai ki a koe
Efik|Mmema fi
Aleutiano|Txin yaxtakuq
Criollo jamaicano|Mi love yuh
`

export type Mode = 'love' | 'adore' | 'both'
export type Entry = { language: string; message: string; kind: 'love' | 'adore' }

export function cleanName(value: string) {
  return Array.from(value.normalize().trim().replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ')).slice(0, 24).join('')
}

export function phrases(mode: Mode, name: string): Entry[] {
  const result: Entry[] = []
  const recipient = cleanName(name)
  for (const row of catalog.trim().split('\n')) {
    const [language, love, adore] = row.split('|')
    function add(kind: Entry['kind'], text: string) {
      if (mode !== 'both' && kind !== mode) return
      const message = !recipient ? text : language === 'Inglés'
        ? text.replace(/you$/, () => recipient)
        : text + ', ' + recipient
      result.push({ language, message, kind })
    }
    add('love', love)
    if (adore) add('adore', adore)
  }
  return result
}
