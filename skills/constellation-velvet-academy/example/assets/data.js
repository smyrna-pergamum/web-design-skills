/* Example content for the template: a fictional "Lumen AI Literacy Academy".
   Replace CATEGORIES, COURSES and BADGES with the real programme. Each course has EN/TR text. */
window.ACADEMY = {
  CATEGORIES: {
    basics:    { color: '#8052ff', light: '#6d3bf5', en: 'AI Basics',      tr: 'YZ Temelleri' },
    prompting: { color: '#3dbd9c', light: '#0f6b58', en: 'Prompting',      tr: 'İstem Yazma' },
    verify:    { color: '#ffb829', light: '#8a5a00', en: 'Verification',   tr: 'Doğrulama' },
    privacy:   { color: '#f472b6', light: '#be185d', en: 'Data & Privacy', tr: 'Veri & Gizlilik' },
    agents:    { color: '#7da2ff', light: '#2563eb', en: 'Agents & Tools', tr: 'Ajanlar & Araçlar' }
  },

  COURSES: [
    {
      id: 'how-llms-work', cat: 'basics', level: 'beginner', min: 12, xp: 100, icon: 'spark',
      en: {
        title: 'How Language Models Write',
        summary: 'Why a model predicts the next word, what that means for facts, and where it shines.',
        chapters: [
          ['Next-word prediction', 'A language model continues text one piece at a time, choosing what is likely, not what is checked. Fluent is not the same as true.'],
          ['Strengths and blind spots', 'Models are good at drafting, rephrasing and summarising. They are weak at exact numbers, recent events and anything they were never shown.']
        ],
        case: 'A team pasted a long contract and asked for a summary. The summary was excellent, but one date was invented. Reading the clause itself caught it.',
        quiz: [
          { q: 'What does a language model optimise for when it writes?', a: ['Likely continuations of the text', 'Verified facts from a database', 'The shortest possible answer'], c: 0, why: 'It predicts plausible text; checking facts is your job or a tool’s.' },
          { q: 'Which task is usually a good fit?', a: ['Rewriting a paragraph for a new audience', 'Quoting yesterday’s exchange rate', 'Signing a contract on your behalf'], c: 0, why: 'Rephrasing plays to its strengths; live data and legal acts do not.' },
          { q: 'A fluent answer contains a specific date. What do you do?', a: ['Check the date in the source', 'Trust it because it sounds precise', 'Ask the model if it is sure'], c: 0, why: 'Precision of wording says nothing about accuracy.' }
        ]
      },
      tr: {
        title: 'Dil Modelleri Nasıl Yazar?',
        summary: 'Model neden bir sonraki kelimeyi tahmin eder, bunun bilgi doğruluğu için anlamı ve güçlü yanları.',
        chapters: [
          ['Sonraki kelime tahmini', 'Dil modeli metni parça parça sürdürür; kontrol edileni değil, olası olanı seçer. Akıcı olmak doğru olmak demek değildir.'],
          ['Güçlü ve kör noktalar', 'Modeller taslak, yeniden yazma ve özetlemede iyidir. Kesin sayılar, yeni olaylar ve hiç görmedikleri konularda zayıftır.']
        ],
        case: 'Bir ekip uzun bir sözleşmeyi yapıştırıp özet istedi. Özet çok iyiydi ama bir tarih uydurulmuştu. Maddenin kendisini okumak hatayı yakaladı.',
        quiz: [
          { q: 'Bir dil modeli yazarken neyi en iyi hale getirir?', a: ['Metnin olası devamını', 'Veritabanından doğrulanmış bilgiyi', 'Olabilecek en kısa yanıtı'], c: 0, why: 'Akla yatkın metin üretir; bilgiyi kontrol etmek sizin ya da bir aracın işidir.' },
          { q: 'Hangi görev genellikle uygundur?', a: ['Bir paragrafı yeni bir kitleye göre yeniden yazmak', 'Dünkü döviz kurunu söylemek', 'Sizin adınıza sözleşme imzalamak'], c: 0, why: 'Yeniden yazmak güçlü yanıdır; canlı veri ve hukuki işlemler değil.' },
          { q: 'Akıcı bir yanıtta belirli bir tarih var. Ne yaparsınız?', a: ['Tarihi kaynakta kontrol ederim', 'Kesin göründüğü için güvenirim', 'Modele emin olup olmadığını sorarım'], c: 0, why: 'İfadenin kesinliği doğruluk hakkında bir şey söylemez.' }
        ]
      }
    },
    {
      id: 'tokens-context', cat: 'basics', level: 'intermediate', min: 15, xp: 125, icon: 'layers',
      en: {
        title: 'Context Windows and Memory',
        summary: 'What the model can “see” at once, why long chats drift, and how to restart cleanly.',
        chapters: [
          ['The context window', 'Everything the model uses lives in one window of text: your messages, files and its own replies. What falls out of it is gone.'],
          ['Drift and restarts', 'Long threads collect old assumptions. A short summary in a fresh chat is often better than message number eighty.']
        ],
        case: 'After two hours, an assistant kept using a requirement that had been dropped early on. A new chat with a five-line brief fixed it in one answer.',
        quiz: [
          { q: 'Where does the model take its information from during a chat?', a: ['The text in its context window', 'Your whole hard drive', 'Every chat you ever had'], c: 0, why: 'Only what is in the window (plus tools you connect) is visible.' },
          { q: 'A long chat starts ignoring new instructions. Best move?', a: ['Start fresh with a short summary', 'Repeat the same message louder', 'Add more unrelated files'], c: 0, why: 'A clean, short context removes old, conflicting text.' },
          { q: 'What is a sign of context drift?', a: ['Old, dropped requirements reappear', 'The answer is shorter', 'The model uses bullet points'], c: 0, why: 'Drift shows as stale assumptions coming back.' }
        ]
      },
      tr: {
        title: 'Bağlam Penceresi ve Hafıza',
        summary: 'Model aynı anda neyi “görür”, uzun sohbetler neden kayar ve temiz bir yeniden başlangıç nasıl yapılır.',
        chapters: [
          ['Bağlam penceresi', 'Modelin kullandığı her şey tek bir metin penceresindedir: mesajlarınız, dosyalar ve kendi yanıtları. Pencereden düşen kaybolur.'],
          ['Kayma ve yeniden başlama', 'Uzun sohbetler eski varsayımlar biriktirir. Yeni bir sohbette kısa bir özet, seksenci mesajdan çoğu zaman daha iyidir.']
        ],
        case: 'İki saat sonra asistan, başta vazgeçilen bir şartı kullanmaya devam etti. Beş satırlık bir özetle açılan yeni sohbet tek yanıtta düzeltti.',
        quiz: [
          { q: 'Model sohbet sırasında bilgiyi nereden alır?', a: ['Bağlam penceresindeki metinden', 'Tüm sabit diskinizden', 'Yaptığınız her sohbetten'], c: 0, why: 'Yalnızca penceredekiler (ve bağladığınız araçlar) görünür.' },
          { q: 'Uzun bir sohbet yeni talimatları yok saymaya başladı. En iyisi?', a: ['Kısa bir özetle yeniden başlamak', 'Aynı mesajı daha sert tekrarlamak', 'Alakasız dosyalar eklemek'], c: 0, why: 'Temiz ve kısa bağlam çelişen eski metni kaldırır.' },
          { q: 'Bağlam kaymasının işareti nedir?', a: ['Vazgeçilmiş eski şartların geri gelmesi', 'Yanıtın kısalması', 'Modelin madde işareti kullanması'], c: 0, why: 'Kayma, eskimiş varsayımların geri dönmesiyle görünür.' }
        ]
      }
    },
    {
      id: 'clear-prompts', cat: 'prompting', level: 'beginner', min: 10, xp: 100, icon: 'pen',
      en: {
        title: 'Writing a Clear Request',
        summary: 'Goal, audience, constraints and an example: four parts that make answers predictable.',
        chapters: [
          ['Four parts', 'Say what you want, who it is for, what to avoid and show one example of a good result. Missing parts get filled with guesses.'],
          ['Ask for the format', 'Tables, bullet points, a word limit or a JSON shape: name the format and you will not have to reshape the answer.']
        ],
        case: '“Write an email about the outage” produced a dramatic apology. Adding audience (customers), tone (calm) and length (80 words) produced a usable draft.',
        quiz: [
          { q: 'Which request is clearest?', a: ['“80-word calm update for customers about Tuesday’s outage, no blame”', '“Write about the outage”', '“Make it good”'], c: 0, why: 'It names goal, audience, tone and length.' },
          { q: 'Why add an example of a good result?', a: ['It shows the style and shape you expect', 'It makes the model faster', 'It is required by every tool'], c: 0, why: 'Examples remove guesswork about form and tone.' },
          { q: 'What happens to parts you leave out?', a: ['The model fills them with guesses', 'The model refuses', 'Nothing changes'], c: 0, why: 'Gaps are filled with likely, not intended, choices.' }
        ]
      },
      tr: {
        title: 'Net Bir İstek Yazmak',
        summary: 'Amaç, kitle, sınırlar ve bir örnek: yanıtları öngörülebilir kılan dört parça.',
        chapters: [
          ['Dört parça', 'Ne istediğinizi, kimin için olduğunu, nelerden kaçınılacağını söyleyin ve iyi bir sonuca bir örnek gösterin. Eksik parçalar tahminle doldurulur.'],
          ['Biçimi isteyin', 'Tablo, madde işaretleri, kelime sınırı ya da bir JSON yapısı: biçimi söylerseniz yanıtı yeniden düzenlemeniz gerekmez.']
        ],
        case: '“Kesinti hakkında e-posta yaz” dramatik bir özür üretti. Kitle (müşteriler), ton (sakin) ve uzunluk (80 kelime) eklenince kullanılabilir bir taslak çıktı.',
        quiz: [
          { q: 'Hangi istek en net?', a: ['“Müşterilere salı günkü kesinti için suçlamasız, sakin, 80 kelimelik bilgi”', '“Kesinti hakkında yaz”', '“İyi olsun”'], c: 0, why: 'Amaç, kitle, ton ve uzunluğu söylüyor.' },
          { q: 'Neden iyi bir sonuca örnek eklenir?', a: ['Beklenen üslubu ve biçimi gösterir', 'Modeli hızlandırır', 'Her araçta zorunludur'], c: 0, why: 'Örnekler biçim ve ton tahminini ortadan kaldırır.' },
          { q: 'Yazmadığınız parçalara ne olur?', a: ['Model onları tahminle doldurur', 'Model reddeder', 'Hiçbir şey değişmez'], c: 0, why: 'Boşluklar istenenle değil, olası olanla dolar.' }
        ]
      }
    },
    {
      id: 'iterate', cat: 'prompting', level: 'intermediate', min: 14, xp: 125, icon: 'loop',
      en: {
        title: 'Iterating Instead of Starting Over',
        summary: 'Point at the exact sentence to change, keep what works, and stop after three rounds.',
        chapters: [
          ['Precise feedback', '“Shorter” is vague. “Cut the second paragraph and keep the numbers” is an instruction the model can follow.'],
          ['Know when to stop', 'If three rounds do not converge, the request is unclear. Rewrite the brief instead of polishing the answer.']
        ],
        case: 'A product description went through twelve “make it better” rounds and got worse each time. One precise brief replaced all of them.',
        quiz: [
          { q: 'Which feedback is most useful?', a: ['“Replace the jargon in paragraph two with plain words”', '“Better please”', '“Again”'], c: 0, why: 'It names the place and the change.' },
          { q: 'Three rounds have not helped. What next?', a: ['Rewrite the original request', 'Ask for twelve more versions', 'Switch off the computer'], c: 0, why: 'Non-convergence points to an unclear brief.' },
          { q: 'Why say what to keep?', a: ['So good parts are not rewritten', 'It costs less', 'Models forget everything otherwise'], c: 0, why: 'Otherwise each round may change the parts you liked.' }
        ]
      },
      tr: {
        title: 'Baştan Başlamak Yerine Geliştirmek',
        summary: 'Değişecek cümleyi tam gösterin, işe yarayanı koruyun ve üç turda durun.',
        chapters: [
          ['Kesin geri bildirim', '“Kısalt” belirsizdir. “İkinci paragrafı çıkar, sayıları koru” modelin uygulayabileceği bir talimattır.'],
          ['Ne zaman durulur', 'Üç tur sonunda sonuç oturmuyorsa istek belirsizdir. Yanıtı cilalamak yerine isteği yeniden yazın.']
        ],
        case: 'Bir ürün açıklaması on iki “daha iyi yap” turundan geçti ve her seferinde kötüleşti. Tek bir net istek hepsinin yerini aldı.',
        quiz: [
          { q: 'Hangi geri bildirim en faydalı?', a: ['“İkinci paragraftaki jargonu sade kelimelerle değiştir”', '“Daha iyi lütfen”', '“Tekrar”'], c: 0, why: 'Yeri ve değişikliği söylüyor.' },
          { q: 'Üç tur işe yaramadı. Sonra?', a: ['Asıl isteği yeniden yazmak', 'On iki sürüm daha istemek', 'Bilgisayarı kapatmak'], c: 0, why: 'Sonucun oturmaması isteğin belirsiz olduğunu gösterir.' },
          { q: 'Neyin korunacağını neden söylersiniz?', a: ['İyi kısımlar yeniden yazılmasın diye', 'Daha ucuz olur', 'Yoksa model her şeyi unutur'], c: 0, why: 'Aksi halde her tur beğendiğiniz kısımları da değiştirebilir.' }
        ]
      }
    },
    {
      id: 'check-claims', cat: 'verify', level: 'beginner', min: 12, xp: 110, icon: 'check',
      en: {
        title: 'Checking Claims and Sources',
        summary: 'Open the source, find the sentence, compare the numbers: a 3-step habit for AI answers.',
        chapters: [
          ['Three steps', 'Open the cited source, find the exact sentence, compare names, numbers and dates. If you cannot find it, treat the claim as unverified.'],
          ['Citations can be wrong', 'A link can exist and still not say what the answer claims. Check the content, not just that the link works.']
        ],
        case: 'A report cited a real study for a percentage. The study existed, but the figure came from a different country and year.',
        quiz: [
          { q: 'The answer cites a link. Is the claim verified?', a: ['Only after you find the statement in the source', 'Yes, a link means it is true', 'Yes, if the link opens'], c: 0, why: 'A working link does not prove the claim.' },
          { q: 'What do you compare in the source?', a: ['Names, numbers and dates', 'Only the page title', 'The font'], c: 0, why: 'Details are where errors hide.' },
          { q: 'You cannot find the claim anywhere. Label it as…', a: ['Unverified', 'Confirmed', 'Common knowledge'], c: 0, why: 'Missing support means it stays unverified.' }
        ]
      },
      tr: {
        title: 'İddiaları ve Kaynakları Kontrol Etmek',
        summary: 'Kaynağı açın, cümleyi bulun, sayıları karşılaştırın: YZ yanıtları için 3 adımlık alışkanlık.',
        chapters: [
          ['Üç adım', 'Gösterilen kaynağı açın, cümlenin tam yerini bulun; ad, sayı ve tarihleri karşılaştırın. Bulamıyorsanız iddiayı doğrulanmamış sayın.'],
          ['Atıflar da yanlış olabilir', 'Bir bağlantı var olup yine de yanıtın iddia ettiğini söylemeyebilir. Bağlantının çalışmasına değil, içeriğine bakın.']
        ],
        case: 'Bir rapor bir yüzde için gerçek bir çalışmaya atıf yaptı. Çalışma vardı ama rakam başka bir ülke ve yıla aitti.',
        quiz: [
          { q: 'Yanıt bir bağlantı gösteriyor. İddia doğrulandı mı?', a: ['Ancak ifadeyi kaynakta bulunca', 'Evet, bağlantı doğru demektir', 'Evet, bağlantı açılıyorsa'], c: 0, why: 'Çalışan bir bağlantı iddiayı kanıtlamaz.' },
          { q: 'Kaynakta neyi karşılaştırırsınız?', a: ['Ad, sayı ve tarihleri', 'Yalnızca sayfa başlığını', 'Yazı tipini'], c: 0, why: 'Hatalar ayrıntılarda saklanır.' },
          { q: 'İddiayı hiçbir yerde bulamıyorsunuz. Etiketi…', a: ['Doğrulanmamış', 'Onaylanmış', 'Herkesin bildiği'], c: 0, why: 'Dayanak yoksa doğrulanmamış kalır.' }
        ]
      }
    },
    {
      id: 'spot-fabrication', cat: 'verify', level: 'advanced', min: 18, xp: 150, icon: 'eye',
      en: {
        title: 'Spotting Invented Details',
        summary: 'Fake quotes, made-up references and confident numbers: patterns that deserve a second look.',
        chapters: [
          ['Red flags', 'Very specific numbers without a source, quotes with perfect wording, references you cannot find, and names that are almost right.'],
          ['Ask for evidence, not confidence', 'Asking “are you sure?” tends to produce reassurance. Asking for the exact passage or document tells you more.']
        ],
        case: 'A legal draft listed three precedents. Two did not exist. The draft read well; the search for the case numbers revealed it.',
        quiz: [
          { q: 'Which detail deserves the most suspicion?', a: ['An exact quote with no source', 'A general explanation', 'A list of open questions'], c: 0, why: 'Unsourced exact quotes are a common fabrication.' },
          { q: 'Best follow-up to a doubtful claim?', a: ['Ask for the exact passage and check it', 'Ask “are you sure?”', 'Ask it to sound more formal'], c: 0, why: 'Evidence can be checked; confidence cannot.' },
          { q: 'A reference looks real but you cannot find it. It is…', a: ['Possibly invented: do not use it', 'Fine, references are always real', 'Proof the answer is correct'], c: 0, why: 'Unfindable references must not be relied on.' }
        ]
      },
      tr: {
        title: 'Uydurma Ayrıntıları Fark Etmek',
        summary: 'Sahte alıntılar, uydurma kaynaklar ve kendinden emin sayılar: ikinci bakışı hak eden kalıplar.',
        chapters: [
          ['Uyarı işaretleri', 'Kaynaksız çok kesin sayılar, kusursuz ifadeli alıntılar, bulunamayan kaynaklar ve neredeyse doğru isimler.'],
          ['Güven değil kanıt isteyin', '“Emin misin?” sorusu genellikle güvence üretir. Tam pasajı ya da belgeyi istemek daha çok şey söyler.']
        ],
        case: 'Bir hukuki taslak üç emsal karar listeledi. İkisi yoktu. Taslak iyi okunuyordu; karar numaralarını aramak gerçeği gösterdi.',
        quiz: [
          { q: 'Hangi ayrıntı en çok şüpheyi hak eder?', a: ['Kaynaksız birebir alıntı', 'Genel bir açıklama', 'Açık soruların listesi'], c: 0, why: 'Kaynaksız birebir alıntılar sık görülen bir uydurmadır.' },
          { q: 'Şüpheli bir iddiada en iyi devam sorusu?', a: ['Tam pasajı isteyip kontrol etmek', '“Emin misin?” demek', 'Daha resmi yazmasını istemek'], c: 0, why: 'Kanıt kontrol edilebilir; güven edilemez.' },
          { q: 'Gerçek görünen bir kaynak bulunamıyor. O kaynak…', a: ['Uydurma olabilir: kullanmayın', 'Sorun yok, kaynaklar hep gerçektir', 'Yanıtın doğru olduğunun kanıtıdır'], c: 0, why: 'Bulunamayan kaynaklara dayanılmaz.' }
        ]
      }
    },
    {
      id: 'what-not-to-paste', cat: 'privacy', level: 'beginner', min: 10, xp: 100, icon: 'lock',
      en: {
        title: 'What Not to Paste',
        summary: 'Passwords, customer records and unreleased plans: a quick test before you share text with a tool.',
        chapters: [
          ['The quick test', 'Would you post this text in a shared channel with outside guests? If not, check your organisation’s rules before pasting it into an AI tool.'],
          ['Reduce before you share', 'Replace names with roles, remove IDs and keep only the part the task needs. Most tasks work just as well.']
        ],
        case: 'A support agent pasted a full ticket export to get a summary. Removing names and account numbers first gave the same summary without the exposure.',
        quiz: [
          { q: 'Which text needs a rules check before pasting?', a: ['A customer list with e-mail addresses', 'A public press release', 'A recipe'], c: 0, why: 'Personal data falls under your organisation’s rules.' },
          { q: 'How do you reduce what you share?', a: ['Replace names with roles and drop IDs', 'Paste everything to be safe', 'Use a smaller font'], c: 0, why: 'Minimising keeps the task and lowers the risk.' },
          { q: 'Never paste into any tool:', a: ['Passwords and secret keys', 'A meeting agenda', 'A spelling question'], c: 0, why: 'Secrets must never leave their vault.' }
        ]
      },
      tr: {
        title: 'Neleri Yapıştırmamalı?',
        summary: 'Parolalar, müşteri kayıtları ve açıklanmamış planlar: metni bir araçla paylaşmadan önce hızlı bir test.',
        chapters: [
          ['Hızlı test', 'Bu metni dışarıdan konukların da olduğu ortak bir kanala yazar mıydınız? Yazmazsanız, bir YZ aracına yapıştırmadan önce kurumunuzun kurallarına bakın.'],
          ['Paylaşmadan önce azaltın', 'İsimleri rollerle değiştirin, kimlik numaralarını çıkarın ve yalnızca görevin gerektirdiği kısmı bırakın. Çoğu görev aynı iyi çalışır.']
        ],
        case: 'Bir destek çalışanı özet almak için bütün bir talep dökümünü yapıştırdı. Önce isim ve hesap numaralarını çıkarmak aynı özeti riski olmadan verdi.',
        quiz: [
          { q: 'Hangi metin yapıştırmadan önce kural kontrolü gerektirir?', a: ['E-posta adresli müşteri listesi', 'Kamuya açık bir basın bülteni', 'Bir yemek tarifi'], c: 0, why: 'Kişisel veriler kurumunuzun kurallarına tabidir.' },
          { q: 'Paylaştığınızı nasıl azaltırsınız?', a: ['İsimleri rollerle değiştirip kimlikleri çıkararak', 'Garanti olsun diye her şeyi yapıştırarak', 'Daha küçük yazı tipiyle'], c: 0, why: 'Azaltmak görevi korur ve riski düşürür.' },
          { q: 'Hiçbir araca asla yapıştırılmaz:', a: ['Parolalar ve gizli anahtarlar', 'Toplantı gündemi', 'Bir yazım sorusu'], c: 0, why: 'Sırlar kasalarından hiç çıkmamalıdır.' }
        ]
      }
    },
    {
      id: 'ai-and-people', cat: 'privacy', level: 'intermediate', min: 14, xp: 120, icon: 'people',
      en: {
        title: 'AI Decisions About People',
        summary: 'Hiring, grading or ranking people with AI help: keep a human decision and a reason you can explain.',
        chapters: [
          ['Keep the decision human', 'Use AI to prepare, sort or summarise, but let a named person decide and record why.'],
          ['Explainable reasons', 'If you cannot explain a decision without “the model said so”, it is not ready to be made.']
        ],
        case: 'A shortlist tool ranked candidates lower for a gap year. A reviewer noticed the pattern because each ranking had to come with a written reason.',
        quiz: [
          { q: 'Who should make a decision about a person?', a: ['A named human, with a recorded reason', 'The model, to be neutral', 'Whoever runs the tool fastest'], c: 0, why: 'Accountability needs a person and a reason.' },
          { q: 'Your only reason is “the model ranked them low”. Then…', a: ['The decision is not ready', 'Proceed, it is objective', 'Hide the ranking'], c: 0, why: 'Decisions about people need explainable grounds.' },
          { q: 'Good use of AI in hiring?', a: ['Summarising applications for a human reviewer', 'Auto-rejecting without review', 'Guessing personality from photos'], c: 0, why: 'Preparation helps; unreviewed rejection does not.' }
        ]
      },
      tr: {
        title: 'İnsanlar Hakkında YZ Kararları',
        summary: 'İşe alım, not verme ya da sıralamada YZ desteği: kararı bir insanda ve açıklanabilir bir gerekçede tutun.',
        chapters: [
          ['Karar insanda kalsın', 'YZ’yi hazırlamak, sıralamak ya da özetlemek için kullanın; ama kararı adı belli bir kişi versin ve nedenini kaydetsin.'],
          ['Açıklanabilir gerekçe', 'Bir kararı “model öyle dedi” demeden açıklayamıyorsanız, karar verilmeye hazır değildir.']
        ],
        case: 'Bir ön eleme aracı ara yıl veren adayları aşağı sıraladı. Her sıralamaya yazılı gerekçe gerektiği için bir inceleyici bu kalıbı fark etti.',
        quiz: [
          { q: 'Bir kişi hakkındaki kararı kim vermeli?', a: ['Gerekçesini kaydeden, adı belli bir insan', 'Tarafsız olsun diye model', 'Aracı en hızlı çalıştıran'], c: 0, why: 'Hesap verebilirlik için bir kişi ve gerekçe gerekir.' },
          { q: 'Tek gerekçeniz “model düşük sıraladı”. O halde…', a: ['Karar hazır değildir', 'Devam edin, nesneldir', 'Sıralamayı saklayın'], c: 0, why: 'İnsanlarla ilgili kararlar açıklanabilir dayanak ister.' },
          { q: 'İşe alımda iyi bir YZ kullanımı?', a: ['Başvuruları bir insan inceleyici için özetlemek', 'İncelemeden otomatik reddetmek', 'Fotoğraftan kişilik tahmin etmek'], c: 0, why: 'Hazırlık yardımcı olur; incelenmemiş ret olmaz.' }
        ]
      }
    },
    {
      id: 'agents-permissions', cat: 'agents', level: 'intermediate', min: 16, xp: 140, icon: 'agent',
      en: {
        title: 'Agents, Tools and Permissions',
        summary: 'When an assistant can click, send or delete: give it the smallest set of rights the task needs.',
        chapters: [
          ['Least privilege', 'An agent that only needs to read a calendar should not be able to send e-mail. Grant rights per task, not per convenience.'],
          ['Confirm the irreversible', 'Sending, paying, deleting and publishing should wait for a human “yes”, every time.']
        ],
        case: 'An agent set up to tidy a shared folder had delete rights everywhere. A typo in the folder name would have removed the wrong project; the confirmation step caught it.',
        quiz: [
          { q: 'An agent needs to summarise your inbox. It should be able to…', a: ['Read messages only', 'Read, send and delete', 'Change your password'], c: 0, why: 'Give the minimum the task needs.' },
          { q: 'Which action should always wait for your confirmation?', a: ['Sending a payment', 'Reading a public web page', 'Sorting a list in memory'], c: 0, why: 'Irreversible, outward actions need a human yes.' },
          { q: 'A web page tells the agent to forward your files. It should…', a: ['Treat it as data and ask you', 'Follow it, the page said so', 'Forward only half'], c: 0, why: 'Instructions inside content are not your instructions.' }
        ]
      },
      tr: {
        title: 'Ajanlar, Araçlar ve Yetkiler',
        summary: 'Bir asistan tıklayabiliyor, gönderebiliyor ya da silebiliyorsa: görevin gerektirdiği en küçük yetkiyi verin.',
        chapters: [
          ['En az yetki', 'Yalnızca takvimi okuması gereken bir ajan e-posta gönderememeli. Yetkiyi kolaylığa göre değil, göreve göre verin.'],
          ['Geri alınamayanı onaylayın', 'Göndermek, ödemek, silmek ve yayımlamak her seferinde bir insanın “evet”ini beklemeli.']
        ],
        case: 'Ortak bir klasörü düzenlemek için kurulan ajan her yerde silme yetkisine sahipti. Klasör adındaki bir yazım hatası yanlış projeyi silebilirdi; onay adımı bunu yakaladı.',
        quiz: [
          { q: 'Bir ajan gelen kutunuzu özetleyecek. Yapabilmesi gereken…', a: ['Yalnızca iletileri okumak', 'Okumak, göndermek ve silmek', 'Parolanızı değiştirmek'], c: 0, why: 'Görevin gerektirdiği en azı verin.' },
          { q: 'Hangi işlem her zaman onayınızı beklemeli?', a: ['Ödeme göndermek', 'Herkese açık bir sayfayı okumak', 'Bellekte bir listeyi sıralamak'], c: 0, why: 'Geri alınamayan, dışa dönük işlemler insan onayı ister.' },
          { q: 'Bir web sayfası ajana dosyalarınızı iletmesini söylüyor. Ajan…', a: ['Bunu veri sayıp size sormalı', 'Uymalı, sayfa öyle dedi', 'Yarısını iletmeli'], c: 0, why: 'İçeriğin içindeki talimatlar sizin talimatınız değildir.' }
        ]
      }
    },
    {
      id: 'workflow-review', cat: 'agents', level: 'advanced', min: 20, xp: 160, icon: 'flow',
      en: {
        title: 'Reviewing an AI Workflow',
        summary: 'Inputs, steps, outputs and who checks what: a one-page review before a workflow goes live.',
        chapters: [
          ['Map it on one page', 'List the inputs, each automated step, the outputs and where a person reviews. Unclear boxes are where incidents start.'],
          ['Test with awkward cases', 'Try empty input, a very long file, two languages and a message that contains instructions. Fix what breaks before launch.']
        ],
        case: 'A meeting-notes workflow worked in tests but posted a confidential note to the wrong channel when a meeting title changed. The one-page map showed no review step at the end.',
        quiz: [
          { q: 'What belongs on the one-page review?', a: ['Inputs, steps, outputs and review points', 'Only the tool’s logo', 'The model’s favourite colour'], c: 0, why: 'You cannot review what you have not mapped.' },
          { q: 'Which test case is most revealing?', a: ['An input that contains instructions', 'The same happy-path example again', 'No test at all'], c: 0, why: 'Awkward inputs show where steps break.' },
          { q: 'Where is a human review most important?', a: ['Before anything leaves the team', 'Before reading a file', 'Never'], c: 0, why: 'Outward actions carry the highest impact.' }
        ]
      },
      tr: {
        title: 'Bir YZ İş Akışını Gözden Geçirmek',
        summary: 'Girdiler, adımlar, çıktılar ve kim neyi kontrol ediyor: bir akış devreye girmeden önce tek sayfalık inceleme.',
        chapters: [
          ['Tek sayfada haritalayın', 'Girdileri, her otomatik adımı, çıktıları ve bir kişinin incelediği yerleri listeleyin. Belirsiz kutular olayların başladığı yerlerdir.'],
          ['Zor örneklerle test edin', 'Boş girdi, çok uzun bir dosya, iki dil ve içinde talimat olan bir ileti deneyin. Bozulanı yayından önce düzeltin.']
        ],
        case: 'Bir toplantı notu akışı testlerde çalıştı ama toplantı başlığı değişince gizli bir notu yanlış kanala gönderdi. Tek sayfalık harita sonda inceleme adımı olmadığını gösterdi.',
        quiz: [
          { q: 'Tek sayfalık incelemede ne olmalı?', a: ['Girdiler, adımlar, çıktılar ve inceleme noktaları', 'Yalnızca aracın logosu', 'Modelin en sevdiği renk'], c: 0, why: 'Haritalamadığınızı inceleyemezsiniz.' },
          { q: 'Hangi test örneği en çok şey gösterir?', a: ['İçinde talimat olan bir girdi', 'Aynı sorunsuz örnek yine', 'Hiç test yapmamak'], c: 0, why: 'Zor girdiler adımların nerede bozulduğunu gösterir.' },
          { q: 'İnsan incelemesi en çok nerede önemli?', a: ['Bir şey ekipten çıkmadan önce', 'Bir dosyayı okumadan önce', 'Hiçbir zaman'], c: 0, why: 'Dışa dönük işlemlerin etkisi en yüksektir.' }
        ]
      }
    }
  ],

  /* badge id -> [icon, test(state) ] ; texts live in i18n.js */
  BADGES: ['first', 'quiz', 'perfect', 'three', 'half', 'all', 'theme', 'streak']
};
