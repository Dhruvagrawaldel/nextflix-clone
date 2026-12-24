export interface ArticleBlock {
  type: "h2" | "p" | "ul";
  text?: string;
  items?: string[];
}

export interface Article {
  section: "review" | "ott" | "explained";
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  publishedAt: string;
  updatedAt: string;
  blocks: ArticleBlock[];
}

export const ARTICLES: Article[] = [
  {
    "section": "review",
    "slug": "king-movie-review-hindi",
    "seoTitle": "King Movie Review (Hindi): SRK Ki Film Dekhein Ya Nahi?",
    "metaDescription": "King ka Hindi review — kahani, action, Suhana Khan ka big-screen debut aur kamzoriyan. Critics ki ratings ke saath bina spoiler ke faisla: ticket lo ya OTT ka wait karo.",
    "h1": "King Movie Review: Shah Rukh Khan Ka Show, Kahani Mein Twist Par Twist",
    "publishedAt": "2026-12-25",
    "updatedAt": "2026-12-25",
    "blocks": [
      {
        "type": "p",
        "text": "Shah Rukh Khan Christmas par *King* lekar aaye hain, aur saath mein beti Suhana Khan ka big-screen debut bhi hai. Siddharth Anand ki ye action thriller 24 December 2026 ko theatres mein release hui. Sawal wahi hai jo har SRK film par hota hai — paisa vasool hai ya sirf star power ka khel? Critics ka jawab mila-jula hai, aur wahi is review ki sabse imaandaar line hai."
      },
      {
        "type": "h2",
        "text": "Kahani kya hai (bina spoiler)"
      },
      {
        "type": "p",
        "text": "Vijay, jise duniya \"King\" ke naam se jaanti hai, ek khatarnak assassin hai jiska ateet uska peecha nahi chhodta. Dusri taraf hai Mahek, ek ladki jo apne parivaar ke qaatilon se badla lene ke liye 15 saal se intezaar kar rahi hai. Jab Mahek madad ke liye King ke paas pahunchti hai, toh do badle ki kahaniyan ek ho jaati hain. Film mein Deepika Padukone Ginny ke role mein hain, Abhishek Bachchan, Anil Kapoor, Rani Mukerji, Jackie Shroff aur Jaideep Ahlawat bhi aham kirdaron mein nazar aate hain."
      },
      {
        "type": "h2",
        "text": "Kya accha hai"
      },
      {
        "type": "p",
        "text": "Sabse pehle Shah Rukh Khan. Lagbhag har review mein ek baat common hai — SRK film ko kandhon par uthaye hue hain. Filmfare ne film ko 3.5/5 diye aur likha ki ye purani Abbas-Mustan style ki twist-bhari entertainer hai, jahan har thodi der mein kahani palat jaati hai. Bollywood Hungama ne bhi 3.5/5 diye aur film ko \"King Khan ka celebration\" kaha. Action set-pieces bade hain, scale Siddharth Anand wala hai — *Pathaan* aur *War* dekh chuke logon ko ye duniya jaani-pehchani lagegi."
      },
      {
        "type": "p",
        "text": "Suhana Khan is film ki surprise hain. Ye unki pehli badi screen film hai aur kai critics ne mana hai ki woh *The Archies* se kaafi behtar hain — khaas taur par action aur emotional scenes mein. Mahek ka role sirf sajawat nahi hai; kahani ka bada hissa unhi ke badle ke ird-gird ghoomta hai."
      },
      {
        "type": "h2",
        "text": "Kya kamzor hai"
      },
      {
        "type": "p",
        "text": "Yahin par reviews bante hue hain. Pinkvilla, NDTV aur Mathrubhumi ne 3/5 diye — unki shikayat hai ki kahani predictable hai, cast itni badi hai ki kai kirdar bheed mein kho jaate hain, aur 3 ghante 17 minute ka runtime dusre half mein thaka deta hai. Bollywood Hungama ne kamzor writing, inconsistent VFX aur underwhelming climax ki taraf bhi ishara kiya. Kuch reviews aur sakht hain — The National ne 2.5/5 aur 123telugu ne 2.25/5 diye. Dusri taraf Box Office Worldwide ne 4.5/5 aur Free Press Journal ne 4 stars diye hain. Matlab saaf hai: ye woh film hai jo fans ko pagal karegi aur kahani dhoondhne walon ko nirash."
      },
      {
        "type": "h2",
        "text": "Critics ki ratings ek nazar mein"
      },
      {
        "type": "ul",
        "items": [
          "Box Office Worldwide: 4.5/5",
          "Free Press Journal: 4/5",
          "Filmfare: 3.5/5",
          "Bollywood Hungama: 3.5/5",
          "Pinkvilla: 3/5",
          "NDTV: 3/5",
          "Mathrubhumi: 3/5",
          "The National: 2.5/5"
        ]
      },
      {
        "type": "h2",
        "text": "Final verdict: dekhein ya nahi?"
      },
      {
        "type": "p",
        "text": "Agar aap Shah Rukh Khan ko full star mode mein, badi screen par, Christmas ki bheed ke saath dekhna chahte hain — ticket le lo, film wahi deti hai jiska vaada karti hai. Agar aapko tight kahani aur nayapan chahiye, toh OTT ka intezaar karna zyada samajhdari hai. King OTT par kab aayegi, iski confirmed jaankari humne alag page par di hai."
      }
    ]
  },
  {
    "section": "ott",
    "slug": "king-movie-ott-release-date",
    "seoTitle": "King OTT Release Date: Netflix Par Kab Aayegi? (Latest Update)",
    "metaDescription": "Shah Rukh Khan ki King 24 Dec 2026 ko theatres mein aayi. OTT date abhi announce nahi hui — confirmed, reported aur estimated jaankari alag-alag yahan hai.",
    "h1": "King OTT Release Date: Abhi Tak Kya Confirm Hai?",
    "publishedAt": "2026-12-25",
    "updatedAt": "2026-12-25",
    "blocks": [
      {
        "type": "p",
        "text": "Seedha jawab pehle: **King ki OTT release date abhi announce nahi hui hai.** Jo dates internet par ghoom rahi hain, woh andaze hain. Is page par hum confirmed, reported aur estimated — teeno ko alag-alag rakhte hain, aur jaise hi official ghoshna hogi, yahi page update hoga."
      },
      {
        "type": "h2",
        "text": "Kya confirm hai"
      },
      {
        "type": "ul",
        "items": [
          "King 24 December 2026 ko duniya bhar ke theatres mein release hui — Hindi, Tamil aur Telugu mein.",
          "Film ke official trailer ke aakhir mein Netflix ka logo dikhta hai, jisse Netflix ke streaming partner hone ka sanket milta hai. Times Now aur Indulgexpress ne 22 December ko yahi report kiya tha.",
          "Netflix ya Red Chillies Entertainment ne abhi tak koi streaming date ghoshit nahi ki hai, aur 23 December tak Netflix par film ka koi page bhi nahi tha."
        ]
      },
      {
        "type": "h2",
        "text": "Kya sirf report hai"
      },
      {
        "type": "p",
        "text": "Trade reports ke mutaabiq Netflix ne streaming rights ke liye lagbhag ₹150 crore diye hain. Makers ya Netflix ne is rakam ki pushti nahi ki hai, isliye ise report hi samjhein, tathya nahi."
      },
      {
        "type": "h2",
        "text": "Expected window (estimate, confirm nahi)"
      },
      {
        "type": "p",
        "text": "Badi Hindi filmon mein aam taur par theatre aur OTT ke beech lagbhag 8 hafte ka antar rakha jaata hai. Shah Rukh Khan ki pichhli filmon — *Pathaan*, *Jawan*, *Dunki* — mein bhi yahi pattern raha. Is hisaab se 24 December ke 8 hafte baad **18 February 2027** ke aas-paas ka samay sabse pehle ka sambhavit window banta hai. Ye hamara hisaab hai, ghoshna nahi. Asli date isse aage bhi ja sakti hai, khaas taur par agar film theatres mein lambi chalti hai."
      },
      {
        "type": "h2",
        "text": "Abhi kahan dekhein"
      },
      {
        "type": "p",
        "text": "Abhi King sirf theatres mein hai. Ghar par dekhne ke liye Netflix subscription ki zaroorat padegi, jab film wahan aayegi. Prime Video ya JioHotstar par aane ki koi ghoshna nahi hai."
      },
      {
        "type": "h2",
        "text": "FAQ"
      },
      {
        "type": "p",
        "text": "**King Netflix par kab aayegi?** Date announce nahi hui hai. 8-hafte ke aam antar se February 2027 ke dusre hisse ka andaza hai."
      },
      {
        "type": "p",
        "text": "**Kya King Hindi ke alawa dusri bhashaon mein OTT par aayegi?** Theatres mein film Hindi, Tamil aur Telugu mein aayi hai. OTT par kaunsi audio bhashayein hongi, ye abhi ghoshit nahi hai."
      },
      {
        "type": "p",
        "text": "**Kya ye page update hoga?** Haan. Jaise hi Netflix ya makers date ghoshit karenge, yahi page sabse pehle update hoga."
      }
    ]
  },
  {
    "section": "explained",
    "slug": "king-movie-ending-explained-hindi",
    "seoTitle": "King Movie Ending Explained (Hindi) — Spoiler Ke Saath",
    "metaDescription": "King ke climax ka matlab, Abhishek Bachchan ka double role, Aditya ka sach aur Aryan Khan wale mid-credits scene ka matlab — poora ending Hindi mein.",
    "h1": "King Ending Explained: Aakhri Twist Aur Mid-Credits Scene Ka Matlab",
    "publishedAt": "2026-12-25",
    "updatedAt": "2026-12-25",
    "blocks": [
      {
        "type": "p",
        "text": "**Spoiler warning:** Is page par film ka poora climax khula hai. Film nahi dekhi hai toh yahin ruk jao."
      },
      {
        "type": "h2",
        "text": "Pehle kahani ki jad samjho"
      },
      {
        "type": "p",
        "text": "Vijay kabhi Papa Don (Jackie Shroff) ke liye kaam karne wala assassin tha. Use forensic expert Ginny (Deepika Padukone) se pyaar hua, aur woh ye duniya chhodne wala tha. Lekin shaadi ke din Papa Don ke bete Ronnie (Raghav Juyal) ne garbhavati Ginny ko Vijay ke saamne maar diya. Vijay ne Papa Don aur Ronnie dono ko khatm kiya aur 15 saal jail mein raha. Jail ke dauraan lagi goli ki wajah se use Ginny dikhai deti rehti hai — woh uski kalpana hai, jo use sahi raasta dikhati hai."
      },
      {
        "type": "p",
        "text": "Dusri taraf Mahek (Suhana Khan) hai, jiske mata-pita Samar (Abhishek Bachchan) aur unke parivaar ki hatya 15 saal pehle hui thi. Samar ek vakeel tha jisne ek gair-kanooni drug trial ka sach jaan liya tha — Anantnag ke bachchon ke medical camp mein hue is trial ne sainkadon bachchon ko beemar kiya tha. Is raaz ko dabane ke liye Samar ke apne pita Vikram Raizada (Anil Kapoor) aur judwa bhai Pratap Raizada ne parivaar ko marwa diya."
      },
      {
        "type": "h2",
        "text": "Double role wala twist"
      },
      {
        "type": "p",
        "text": "Abhishek Bachchan film mein do role mein hain — Samar, jo mar chuka hai, aur uska judwa bhai Pratap, jo asal villain hai. Isiliye Mahek ko apne pita ka chehra dushman mein dikhta hai. Film ka sabse bada khulasa yahi hai ki dushman bahar ka nahi, ghar ka hai. Aur ek aur sach: Ginny ki hatya ke peeche bhi Pratap hi tha, kyunki Ginny drug trial wale raaz ke kareeb pahunch rahi thi. Yahan se ladai sirf Mahek ke badle ki nahi rehti — ye Vijay ka bhi badla ban jaati hai."
      },
      {
        "type": "h2",
        "text": "Aditya ka sach"
      },
      {
        "type": "p",
        "text": "Pratap ka beta Aditya (Abhay Verma) climax mein Mahek se ladta hai. Marne se pehle pata chalta hai ki Aditya asal mein Yuvi hai — Mahek ka chhota bhai, jise sab mara hua samajhte the. Mahek use bachane ki koshish karti hai, lekin zakhmon ki wajah se woh nahi bachta. Ye film ka sabse dukh bhara pal hai: badla pura hua, lekin bhai haath se gaya."
      },
      {
        "type": "h2",
        "text": "Climax ka matlab"
      },
      {
        "type": "p",
        "text": "Mahek apna badla pura karti hai aur Vijay ke saath zinda bach nikalti hai. Kahani ka asal sawal ye nahi tha ki woh jeetegi ya nahi — sawal ye tha ki badle ke baad woh aam zindagi mein laut payegi ya nahi. Vijay use ladna sikhata hai, lekin film ye bhi dikhati hai ki hinsa ka raasta apne nishaan chhodta hai."
      },
      {
        "type": "h2",
        "text": "Mid-credits scene: Aryan Khan"
      },
      {
        "type": "p",
        "text": "Credits ke beech mein ek scene hai jismein Jayant — jo gala katne ke baad bhi zinda bach gaya tha — Vijay ke sir par inaam rakhta hai. Aur woh contract lene wala assassin hai Aryan Khan, Shah Rukh Khan ke bete. Sallah (Arshad Warsi) phone karke Vijay ko khabar deta hai ki khatra abhi tala nahi hai."
      },
      {
        "type": "p",
        "text": "Iska matlab saaf hai: makers ne sequel ka darwaza khula rakha hai. Lekin dhyaan rahe — **sequel ki koi official ghoshna ya date abhi nahi hai.** Ye sirf ek sanket hai."
      },
      {
        "type": "h2",
        "text": "Ek line mein ending"
      },
      {
        "type": "p",
        "text": "Mahek ka pehla mission khatm, aur King ke khilaf ek naye shikari ka pehla mission shuru."
      }
    ]
  },
  {
    "section": "ott",
    "slug": "ramayana-part-1-where-to-watch",
    "seoTitle": "Ramayana Part 1 OTT Par Kahan Dekhein? JioHotstar Rent Guide",
    "metaDescription": "Ramayana Part 1 JioHotstar par extended edition mein rent par hai, subscription mein included nahi. Price ₹99/₹199, languages aur 48-hour validity yahan check karo.",
    "h1": "Ramayana Part 1 OTT Par Kahan Dekhein? Rent Wala Poora Guide",
    "publishedAt": "2026-12-25",
    "updatedAt": "2026-12-25",
    "blocks": [
      {
        "type": "p",
        "text": "Ranbir Kapoor, Sai Pallavi aur Yash ki *Ramayana: Part One* ab ghar baithe dekhi ja sakti hai — lekin ek pakad hai jo bahut logon ko confuse kar rahi hai: **ye film JioHotstar subscription mein included nahi hai.** Ye platform ki pehli pay-per-view (TVoD) release hai, matlab subscription hone par bhi alag se rent dena hoga."
      },
      {
        "type": "h2",
        "text": "Kahan aur kab se hai"
      },
      {
        "type": "p",
        "text": "Film 17 December 2026 se JioHotstar par uplabdh hai. Theatres mein ye 5 November 2026 ko aayi thi — matlab sirf 42 din baad OTT par aa gayi, jabki badi Hindi filmon mein aam taur par 8 hafte lagte hain."
      },
      {
        "type": "h2",
        "text": "Price kitna hai"
      },
      {
        "type": "ul",
        "items": [
          "**₹99** — sirf mobile par dekhne ke liye",
          "**₹199** — TV, laptop, web aur phone, sab devices ke liye",
          "Play dabane ke baad **48 ghante** ke andar film khatm karni hoti hai"
        ]
      },
      {
        "type": "p",
        "text": "Film 3 ghante 22 minute lambi hai, isliye 48 ghante ka window do sittings ke liye kaafi hai — bas shuru karne se pehle samay nikaal kar rakhein."
      },
      {
        "type": "h2",
        "text": "Extended edition mein kya extra hai"
      },
      {
        "type": "p",
        "text": "OTT version theatre wale version se lagbhag 7 minute lamba hai. Ismein woh scenes hain jo cinema version se kaat diye gaye the — Mithila ke kuch pal, Lakshman-Urmila ki vidaai wala emotional scene, aur Vishwamitra ke Sita-varnan wala hissa. Kai darshakon ka kehna hai ki ye scenes kahani ko aur gehra banate hain, aur shikayat bhi yahi hai ki itne zaroori pal theatre version se kyun hataye gaye."
      },
      {
        "type": "h2",
        "text": "Kaunsi bhashaon mein hai"
      },
      {
        "type": "p",
        "text": "Saat bhashayein: Hindi, English, Tamil, Telugu, Kannada, Malayalam aur Bhojpuri. Bhojpuri mein film pehli baar uplabdh hai."
      },
      {
        "type": "h2",
        "text": "Subscription mein kab aayegi"
      },
      {
        "type": "p",
        "text": "Is par abhi koi ghoshna nahi hai. Jo log rent nahi dena chahte, unhe regular library mein aane ka intezaar karna hoga, aur uski date kisi ko nahi pata. Jaise hi ghoshna hogi, ye page update hoga."
      },
      {
        "type": "h2",
        "text": "Rent lena chahiye ya nahi"
      },
      {
        "type": "p",
        "text": "Agar parivaar ke saath badi screen par dekhna hai, toh ₹199 wala all-device rent ek theatre ticket se sasta padta hai aur extended scenes bhi milte hain. Akele phone par dekhna hai toh ₹99 kaafi hai. Lekin agar aap pehle hi theatre mein dekh chuke hain aur sirf 7 minute ke extra scenes ke liye soch rahe hain, toh intezaar karna bhi galat nahi hai."
      }
    ]
  },
  {
    "section": "review",
    "slug": "ramayana-part-1-review-hindi",
    "seoTitle": "Ramayana Part 1 Review Hindi: Extended Edition Lena Chahiye?",
    "metaDescription": "Ramayana Part 1 ka Hindi review aur ye bhi ki JioHotstar ka paid extended edition lena paisa vasool hai ya nahi. Critics ki ratings ke saath.",
    "h1": "Ramayana Part 1 Review: Bhavyaata, Yash Ka Ravan, Aur ₹199 Ka Sawal",
    "publishedAt": "2026-12-25",
    "updatedAt": "2026-12-25",
    "blocks": [
      {
        "type": "p",
        "text": "Nitesh Tiwari ki *Ramayana: Part One* is saal ki sabse badi Bharatiya film hai — duniya bhar mein lagbhag ₹1,950 crore ki kamai ke saath. Ranbir Kapoor Ram hain, Sai Pallavi Sita, aur Yash Ravan. Ab film JioHotstar par extended edition mein rent par hai, toh sawal do hain: film kaisi hai, aur ghar par paise dekar dekhna sahi hai ya nahi?"
      },
      {
        "type": "h2",
        "text": "Kahani kahan tak jaati hai"
      },
      {
        "type": "p",
        "text": "Part One mein Ram ke 14 saal ke vanvaas ki shuruaat se lekar Sita-haran tak ki kahani hai. Asli yuddh Part Two ke liye rakha gaya hai, jo Diwali 2028 mein aane ki baat hai. Matlab ye film ek badi kahani ka pehla adhyay hai — isiliye iska ant jeet par nahi, ek bade takraav ki taiyaari par hota hai."
      },
      {
        "type": "h2",
        "text": "Kya accha hai"
      },
      {
        "type": "p",
        "text": "Critics ki raay zyada tar sakaratmak hai. Sacnilk ke critics roundup mein film ko 100 mein se 75 mile — 19 critics mein 14 sakaratmak, 5 mile-jule, aur ek bhi nakaratmak nahi. Times of India ne 4.5/5, Hindustan Times aur The Guardian ne 4/5 diye."
      },
      {
        "type": "p",
        "text": "Sabse zyada tareef do cheezon ki hui hai: **Yash ka Ravan** aur **visual effects**. Lagbhag har review mein Yash ko film ka sabse prabhavshali hissa mana gaya hai. Ravi Dubey Lakshman ke roop mein, Sunny Deol Hanuman ki chhoti lekin yaadgaar upasthiti mein, aur 1987 ke TV Ram Arun Govil Dasharatha ke roop mein — ye casting apne aap mein ek bhavnaatmak pal hai. A. R. Rahman aur Hans Zimmer ka sangeet bhi film ke scale ko uthata hai."
      },
      {
        "type": "h2",
        "text": "Kya kamzor hai"
      },
      {
        "type": "p",
        "text": "Ranbir Kapoor ke Ram par raay banti hui hai. Kuch critics ko unka shaant, sanyamit Ram film ki sabse badi taakat laga; dusron ko woh kam prabhavshali lage. NDTV aur The Indian Express ne 3/5 diye, Outlook ne 2.5/5 — unki shikayat hai ki bhavyaata ke peeche bhavna kabhi-kabhi dab jaati hai. Jo darshak gehri bhavnaatmak kahani chahte hain, unhe film thodi door ki lag sakti hai. Aur 3 ghante 22 minute ka extended version lamba hai — ye ek baithak wali film nahi hai."
      },
      {
        "type": "h2",
        "text": "Extended edition: lena chahiye?"
      },
      {
        "type": "p",
        "text": "Theatre version se 7 minute zyada — Mithila ke pal, Lakshman-Urmila ki vidaai, aur kuch bhavnaatmak scenes jo cinema mein nahi the. Darshakon ka kehna hai ki ye scenes kahani ko pura karte hain. ₹99 mobile aur ₹199 sab devices ke liye, 48 ghante ki validity ke saath."
      },
      {
        "type": "p",
        "text": "Hamari raay: agar film theatre mein nahi dekhi, toh ₹199 wala rent parivaar ke saath dekhne ke liye sahi hai — ek ticket se sasta, aur sabse pura version. Agar theatre mein dekh chuke hain aur sirf extra scenes ke liye soch rahe hain, toh subscription mein aane ka intezaar kar sakte hain, haalaanki uski date ghoshit nahi hai."
      },
      {
        "type": "h2",
        "text": "Final verdict"
      },
      {
        "type": "p",
        "text": "Scale, effects aur Yash ke Ravan ke liye ye film dekhne layak hai. Bhavna ke star par ye sabko ek jaise nahi chhooyegi, lekin Part Two ke liye jo neev rakhi gayi hai, woh mazboot hai."
      }
    ]
  }
];

export function getArticle(section: string, slug: string): Article | undefined {
  return ARTICLES.find((a) => a.section === section && a.slug === slug);
}

export function getArticlesBySection(section: string): Article[] {
  return ARTICLES.filter((a) => a.section === section);
}
