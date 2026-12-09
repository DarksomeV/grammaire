// Grammaire A1–A2 — дані правил (45 уроків)
const SECTIONS=[
{id:'pres',ua:'Презентативи',fr:'Les présentatifs'},
{id:'noms',ua:'Іменники',fr:'Les noms'},
{id:'det',ua:'Артиклі й детермінанти',fr:'Les déterminants'},
{id:'adj',ua:'Прикметники',fr:'Les adjectifs'},
{id:'pron',ua:'Займенники',fr:'Les pronoms'},
{id:'temps',ua:'Часи',fr:'Les temps'},
{id:'modes',ua:'Способи',fr:'Les modes'},
{id:'prep',ua:'Прийменники',fr:'Les prépositions'},
{id:'adv',ua:'Прислівники',fr:'Les adverbes'},
{id:'phr',ua:'Типи речень',fr:'Les types de phrases'},
{id:'cplx',ua:'Складні речення',fr:'Les phrases complexes'}];
const L=[];
L.push({n:1,s:'pres',page:10,forms:"voici, voilà, c'est, ce sont, il y a, il est, elle est",
title:{ua:"Презентативи: voilà, c'est, il y a, il est",fr:"Les présentatifs : voilà, c'est, il y a, il est"},
short:{ua:"Як представити людину чи річ і що ставити після кожного презентатива.",fr:"Quel présentatif choisir pour présenter une personne ou une chose."},
blocks:[
{t:'rule',h:{ua:"Voici / Voilà",fr:"Voici / Voilà"},p:{ua:"Після **voici / voilà** — ім'я або детермінант + іменник. Дієслова після них немає.",fr:"**Voici / voilà** + prénom, ou + déterminant + nom. Pas de verbe après."},
ex:[["==Voici== Pedro. / ==Voilà== Xinwen.","Ось Педро. / А ось Сіньвень."],["==Voilà== mes collègues.","Ось мої колеги."]]},
{t:'rule',h:{ua:"Il y a",fr:"Il y a"},p:{ua:"**Il y a** + детермінант + іменник — «є, існує, тут є». Форма не змінюється в множині.",fr:"**Il y a** + déterminant + nom. Invariable au pluriel."},
ex:[["==Il y a== une réunion. / ==Il y a== des réunions.","Є (буде) нарада. / Є наради."]]},
{t:'rule',h:{ua:"C'est / Ce sont",fr:"C'est / Ce sont"},p:{ua:"**C'est** + детермінант + іменник в однині або + ім'я. **Ce sont** + детермінант + іменник у множині.",fr:"**C'est** + déterminant + nom singulier, ou + prénom. **Ce sont** + déterminant + nom pluriel."},
ex:[["==C'est== une interprète.","Це перекладачка."],["==C'est== Xinwen. / ==C'est== Mme Yang.","Це Сіньвень. / Це пані Ян."],["==Ce sont== des étudiantes.","Це студентки."]]},
{t:'rule',h:{ua:"Il est / Elle est, Ils sont / Elles sont",fr:"Il est / Elle est, Ils sont / Elles sont"},p:{ua:"Після **il est / elle est** — іменник **без артикля** (професія, національність) або прикметник. У множині — **ils sont / elles sont**.",fr:"**Il est / elle est** + nom **sans déterminant** ou + adjectif. Au pluriel : **ils sont / elles sont**."},
ex:[["==Elle est== interprète. / ==Il est== espagnol.","Вона перекладачка. / Він іспанець."],["==Elles sont== interprètes. / ==Elles sont== chinoises.","Вони перекладачки. / Вони китаянки."]]},
{t:'note',p:{ua:"**Пастка:** з артиклем — тільки c'est. *C'est ==un== acteur*, але *Il est acteur*. Не кажуть «il est un acteur».",fr:"**Attention :** avec un déterminant, on utilise c'est. *C'est ==un== acteur*, mais *Il est acteur*."}}
],see:[4,13]});

L.push({n:2,s:'noms',page:14,forms:"un étudiant → une étudiante",
title:{ua:"Чоловічий і жіночий рід іменників",fr:"Le masculin et le féminin des noms"},
short:{ua:"Як утворити жіночий рід: +e, -ère, -enne, -euse, -trice і винятки.",fr:"Former le féminin : -e, -ère, -enne, -euse, -trice et exceptions."},
blocks:[
{t:'table',h:{ua:"Як змінюється закінчення",fr:"Transformation du nom masculin"},head:{ua:["Чоловічий рід закінчується на…","Жіночий рід"],fr:["Le masculin se termine par…","Le féminin"]},
rows:[
[{ua:"**-e** — *un pianiste*",fr:"**-e** — *un pianiste*"},{ua:"нічого не змінюємо — *une pianiste*",fr:"on ne change rien — *une pianiste*"}],
[{ua:"приголосну — *un étudiant*",fr:"une consonne — *un étudiant*"},{ua:"зазвичай **+e** — *une étudiant==e==*",fr:"en général **+e** — *une étudiant==e==*"}],
[{ua:"голосну, крім -e — *un ami, un invité*",fr:"une voyelle autre que -e — *un ami, un invité*"},{ua:"**+e** — *une ami==e==, une invité==e==*",fr:"**+e** — *une ami==e==, une invité==e==*"}],
[{ua:"**-(i)er** — *un boulanger, un infirmier*",fr:"**-(i)er** — *un boulanger, un infirmier*"},{ua:"**-(i)ère** — *une boulang==ère==, une infirm==ière==*",fr:"**-(i)ère** — *une boulang==ère==, une infirm==ière==*"}],
[{ua:"**-(i)en, -(i)on** — *un informaticien, un Breton*",fr:"**-(i)en, -(i)on** — *un informaticien, un Breton*"},{ua:"**-(i)enne, -(i)onne** — *une informatici==enne==, une Bret==onne==*",fr:"**-(i)enne, -(i)onne** — *une informatici==enne==, une Bret==onne==*"}],
[{ua:"**-eur** — *un danseur*",fr:"**-eur** — *un danseur*"},{ua:"**-euse** — *une dans==euse==*",fr:"**-euse** — *une dans==euse==*"}],
[{ua:"**-teur** — *un directeur*",fr:"**-teur** — *un directeur*"},{ua:"**-trice** — *une direc==trice==*",fr:"**-trice** — *une direc==trice==*"}]
]},
{t:'note',p:{ua:"**Винятки:** *un prince → une princesse, un hôte → une hôtesse, un maître → une maîtresse*; *un chanteur → une chanteuse, un acheteur → une acheteuse* (а не -trice).",fr:"**Exceptions :** *un prince → une princesse, un hôte → une hôtesse, un maître → une maîtresse* ; *un chanteur → une chanteuse, un acheteur → une acheteuse*."}},
{t:'note',p:{ua:"**Вимова:** кінцева приголосна, яку в чоловічому роді не чути, у жіночому вимовляється: *étudian(t)* → *étudian==te==*.",fr:"**Prononciation :** la consonne finale muette du masculin se prononce au féminin : *étudian==te==*."}},
{t:'rule',h:{ua:"Зовсім різні слова",fr:"Des noms très différents"},p:{ua:"Деякі пари треба просто запам'ятати.",fr:"Certains noms changent complètement."},
ex:[["un homme → une femme · un garçon → une fille","чоловік → жінка · хлопець → дівчина"],["un frère → une sœur · un oncle → une tante","брат → сестра · дядько → тітка"],["un neveu → une nièce · un père → une mère","племінник → племінниця · батько → мати"]]}
],see:[3,11]});

L.push({n:3,s:'noms',page:18,forms:"un fruit → des fruits, un gâteau → des gâteaux",
title:{ua:"Однина і множина іменників",fr:"Le singulier et le pluriel des noms"},
short:{ua:"Множина: +s, -x, -aux, незмінні слова й особливі форми.",fr:"Le pluriel : -s, -x, -aux, noms invariables et formes particulières."},
blocks:[
{t:'rule',h:{ua:"Загальне правило",fr:"La règle générale"},p:{ua:"До більшості іменників додаємо **-s**. Його не вимовляють.",fr:"On ajoute **-s**. Il ne se prononce pas."},
ex:[["un fruit → des fruit==s== · un cou → des cou==s==","фрукт → фрукти · шия → шиї"]]},
{t:'note',p:{ua:"**Винятки на -ou → -oux:** *un bijou → des bijoux, un chou → des choux, un genou → des genoux*. Слово *œuf* у множині звучить інакше: *un œuf [œf] → des œufs [ø]*.",fr:"**Exceptions :** *un bijou → des bijoux, un chou → des choux, un genou → des genoux*. *Œuf* change de prononciation : *des œufs [ø]*."}},
{t:'table',h:{ua:"Особливі випадки",fr:"Les cas particuliers"},head:{ua:["Однина закінчується на…","Множина"],fr:["Le singulier se termine par…","Le pluriel"]},
rows:[
[{ua:"**-au, -eau, -eu** — *un gâteau, un feu*",fr:"**-au, -eau, -eu** — *un gâteau, un feu*"},{ua:"**+x** — *des gâteau==x==, des feu==x==*",fr:"**+x** — *des gâteau==x==, des feu==x==*"}],
[{ua:"**-al, -ail** — *un cheval, un travail*",fr:"**-al, -ail** — *un cheval, un travail*"},{ua:"**-aux** — *des chev==aux==, des trav==aux==*",fr:"**-aux** — *des chev==aux==, des trav==aux==*"}],
[{ua:"**-s, -z, -x** — *un bras, un nez, un prix*",fr:"**-s, -z, -x** — *un bras, un nez, un prix*"},{ua:"не змінюється — *des bras, des nez, des prix*",fr:"on ne change rien — *des bras, des nez, des prix*"}]
]},
{t:'note',p:{ua:"**Винятки на -al:** *un bal → des bals, un festival → des festivals*.",fr:"**Exceptions :** *un bal → des bals, un festival → des festivals*."}},
{t:'rule',h:{ua:"Особливі форми",fr:"Formes très différentes"},p:{ua:"Ці множини треба запам'ятати.",fr:"À retenir."},
ex:[["monsieur → messieurs · madame → mesdames","пан → панове · пані → пані (мн.)"],["mademoiselle → mesdemoiselles · un œil → des yeux","панночка → панночки · око → очі"]]}
],see:[2,4]});
L.push({n:4,s:'det',page:22,forms:"un, une, des, le, la, l', les",
title:{ua:"Означений і неозначений артикль",fr:"Articles définis et indéfinis"},
short:{ua:"Коли un / une / des, а коли le / la / les.",fr:"Quand utiliser un, une, des ou le, la, les."},
blocks:[
{t:'rule',h:{ua:"Неозначений артикль: un, une, des",fr:"L'article indéfini : un, une, des"},p:{ua:"Для предмета, людини чи тварини, **яку не уточнюють** — «якийсь, один із».",fr:"Pour un objet, une personne ou un animal **non déterminés**."},
ex:[["Je cherche ==un== livre d'Anna Moï.","Я шукаю (якусь) книжку Анни Моі — назва невідома."],["Il y a ==des== livres partout.","Скрізь (якісь) книжки."]]},
{t:'table',h:{ua:"Форми неозначеного артикля",fr:"Formes de l'article indéfini"},head:{ua:["","однина","множина"],fr:["","singulier","pluriel"]},
rows:[[{ua:"ч. р.",fr:"masculin"},"**un** — *un livre*",{ua:"**des** — *des livres, des BD*",fr:"**des** — *des livres, des BD*"}],[{ua:"ж. р.",fr:"féminin"},"**une** — *une BD*",{ua:"**des**",fr:"**des**"}]]},
{t:'rule',h:{ua:"Означений артикль: le, la, l', les",fr:"L'article défini : le, la, l', les"},p:{ua:"1) Для **конкретного, відомого** предмета чи людини. 2) Для **загального поняття** — особливо після *adorer, aimer, préférer, détester*.",fr:"1) Pour un objet, une personne **en particulier**. 2) Pour une **notion générale**, surtout après *adorer, aimer, préférer, détester*."},
ex:[["Je cherche ==le== livre d'Étienne Davodeau.","Я шукаю ту саму (конкретну) книжку Даводо."],["Tu as lu ==les== nouvelles d'Anna Gavalda ?","Ти читав новели Анни Гавальди?"],["J'adore ==la== lecture !","Обожнюю читання (взагалі)."]]},
{t:'table',h:{ua:"Форми означеного артикля",fr:"Formes de l'article défini"},head:{ua:["","однина","множина"],fr:["","singulier","pluriel"]},
rows:[[{ua:"ч. р.",fr:"masculin"},"**le / l'** — *le livre, l'argent*","**les** — *les livres*"],[{ua:"ж. р.",fr:"féminin"},"**la / l'** — *la BD, l'image*","**les** — *les BD*"]]},
{t:'note',p:{ua:"**l'** ставимо перед голосною (a, e, i, o, u, y) або німим h: *l'argent, l'hôtel*.",fr:"**l'** devant une voyelle (a, e, i, o, u, y) ou un h muet : *l'argent, l'hôtel*."}},
{t:'note',p:{ua:"**Вимова:** зв'язування (liaison) після *un, des, les* перед голосною: *un‿écrivain, des‿albums, les‿images*.",fr:"**Prononciation :** liaison après *un, des, les* devant une voyelle : *un‿écrivain, des‿albums, les‿images*."}}
],see:[5,6,7]});

L.push({n:5,s:'det',page:26,forms:"du, de la, de l'",
title:{ua:"Частковий артикль",fr:"Les articles partitifs"},
short:{ua:"du, de la, de l' — для частини чогось, незлічуваного, з дієсловом faire.",fr:"du, de la, de l' : une partie, une quantité non comptable, avec faire."},
blocks:[
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["чоловічий рід","жіночий рід"],fr:["masculin","féminin"]},
rows:[["**du** — *du thé, du soleil, du courage*","**de la** — *de la pluie, de la tendresse, de la chance*"],["**de l'** — *de l'humour*","**de l'** — *de l'eau*"]]},
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Частковий артикль позначає **частину цілого**, кількість, яку не рахують, або **незлічуване поняття** — те, що українською зазвичай без артикля («п'єш чай», «тобі щастить»).",fr:"Il désigne **une partie d'un ensemble**, une quantité qu'on ne peut pas compter, une notion non comptable."},
ex:[["Tu bois ==du== thé le matin ?","Ти п'єш чай зранку?"],["Il a ==de la== chance.","Йому щастить."]]},
{t:'rule',h:{ua:"З прикметником → un / une",fr:"Avec un adjectif → un / une"},p:{ua:"Якщо при іменнику є прикметник, частковий артикль замінюють на **un / une**.",fr:"Si le nom est accompagné d'un adjectif, on utilise **un / une**."},
ex:[["Il a bu du thé. → Il a bu ==un== excellent thé du Japon.","Він випив чаю. → Він випив чудовий японський чай."]]},
{t:'rule',h:{ua:"Faire + частковий артикль",fr:"Faire + partitif"},p:{ua:"Про спорт, заняття та музичні інструменти з **faire**.",fr:"Souvent avec le verbe **faire** (sports, activités)."},
ex:[["Il fait ==du== judo ? Non, ==de l'==équitation.","Він займається дзюдо? Ні, верховою їздою."]]}
],see:[4,6,10]});

L.push({n:6,s:'det',page:30,forms:"pas de, pas d', ce n'est pas un",
title:{ua:"Артиклі в запереченні",fr:"Articles et négation"},
short:{ua:"Після ne… pas: un/une/des/du/de la → de (d'). Але не після c'est.",fr:"Après ne… pas : un, une, des, du, de la → de (d'). Sauf avec c'est."},
blocks:[
{t:'rule',h:{ua:"У запереченні (ne… pas)",fr:"À la forme négative (ne… pas)"},p:{ua:"Неозначені **un, une, des** і часткові **du, de l', de la** перетворюються на **de** (перед голосною **d'**).",fr:"**Un, une, des** et **du, de l', de la** deviennent **de** (ou **d'**)."},
ex:[["Ils ont une voiture. → Ils n'ont pas ==de== voiture.","У них є машина. → У них немає машини."],["Ils ont des amis. → Ils n'ont pas ==d'==amis.","У них є друзі. → У них немає друзів."],["Il a de l'argent. → Il n'a pas ==d'==argent.","У нього є гроші. → У нього немає грошей."]]},
{t:'rule',h:{ua:"Означені артиклі не змінюються",fr:"Les articles définis ne changent pas"},p:{ua:"**le, la, l', les** лишаються: *pas le, pas la, pas les*.",fr:"**le, la, l', les** restent : *pas le, pas la, pas les*."},
ex:[["Elle aime les roses, mais pas ==les== tulipes.","Вона любить троянди, але не тюльпани."]]},
{t:'rule',h:{ua:"Після c'est / ce sont — без змін",fr:"Avec c'est / ce sont — on garde l'article"},p:{ua:"З презентативами **c'est, ce sont** артикль не змінюється.",fr:"Avec **c'est** et **ce sont**, on garde un, une, des, du, de l', de la."},
ex:[["C'est un chat. → Ce n'est pas ==un== chat.","Це кіт. → Це не кіт."],["C'est du lait. → Ce n'est pas ==du== lait.","Це молоко. → Це не молоко."],["Ce sont des pommes. → Ce ne sont pas ==des== pommes.","Це яблука. → Це не яблука."]]},
{t:'note',p:{ua:"**Множина лишається множиною:** *Ils mangent des hamburgers → Ils ne mangent pas de hamburger==s==*.",fr:"**Le pluriel reste :** *Ils ne mangent pas de hamburger==s==*."}},
{t:'note',p:{ua:"**У розмовній мові** *ne* часто випадає, а *e* в *de* не вимовляють: *J'ai pas d'argent. Je n'ai pas d'chance.*",fr:"**À l'oral familier,** on supprime souvent *ne* : *J'ai pas d'argent*."}}
],see:[5,39]});

L.push({n:7,s:'det',page:34,forms:"au, aux, du, des",
title:{ua:"Злиті артиклі",fr:"Les articles contractés"},
short:{ua:"à + le = au, à + les = aux, de + le = du, de + les = des.",fr:"à + le = au, à + les = aux, de + le = du, de + les = des."},
blocks:[
{t:'rule',h:{ua:"Як утворюються",fr:"Leur formation"},p:{ua:"Означені артиклі **le, les** зливаються з прийменниками **à** і **de**. Форма залежить від прийменника, роду та числа.",fr:"Les articles **le, les** se contractent avec **à** et **de**. Cela dépend de la préposition, du genre et du nombre."},
ex:[["à + le → ==au== · à + les → ==aux==","до / в"],["de + le → ==du== · de + les → ==des==","з / від / про"]]},
{t:'table',h:{ua:"Таблиця",fr:"Tableau"},head:{ua:["","чоловічий рід","жіночий рід"],fr:["","masculin","féminin"]},
rows:[[{ua:"однина",fr:"singulier"},"**au / du** — *On va ==au== cinéma. Le programme ==du== centre.*",{ua:"без злиття: *à la, de la* — *à la plage*",fr:"pas de contraction : *à la, de la*"}],
[{ua:"множина",fr:"pluriel"},"**aux / des** — *J'en parle ==aux== enfants. On fait ==des== sports nautiques.*","**aux / des** — *J'en parle ==aux== filles. On fait ==des== activités.*"]]},
{t:'note',p:{ua:"**Перед голосною** le стає l' і не зливається: *Je vais ==à l'==hôpital. Il sort ==de l'==hôtel.*",fr:"**Devant une voyelle,** *l'* ne se contracte pas : *Je vais ==à l'==hôpital.*"}}
],see:[4,35,36]});
L.push({n:8,s:'det',page:38,forms:"ce, cet, cette, ces",
title:{ua:"Вказівні прикметники",fr:"Les adjectifs démonstratifs"},
short:{ua:"ce / cet / cette / ces — «цей, ця, ці»; cet перед голосною.",fr:"ce, cet, cette, ces : montrer un objet ; cet devant une voyelle."},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Щоб **показати** предмет: «цей, ця, ці». Форма залежить від роду й числа іменника.",fr:"Pour **montrer** un objet. Le choix dépend du genre et du nombre du nom."},
ex:[["Regarde ==ces== bijoux !","Подивись на ці прикраси!"]]},
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["ч. р. однина","ж. р. однина","множина"],fr:["masculin singulier","féminin singulier","pluriel"]},
rows:[["**ce** — *ce bracelet*","**cette** — *cette robe*","**ces** — *ces bijoux*"],["**cet** — *cet‿adorable chemisier*","**cette** — *cette adorable veste*","**ces** — *ces‿adorables jupes*"]]},
{t:'note',p:{ua:"**cet** — перед іменником або прикметником чоловічого роду, що починається з голосної чи німого h: *cet homme, cet hôtel, cet ami*. Звучить так само, як *cette*.",fr:"**cet** devant un nom ou adjectif masculin singulier commençant par une voyelle ou un h muet : *cet homme, cet hôtel*."}}
],see:[16,9]});

L.push({n:9,s:'det',page:42,forms:"mon, ma, mes, ton, ta, tes, son, sa, ses, notre, votre, leur",
title:{ua:"Присвійні прикметники",fr:"Les adjectifs possessifs"},
short:{ua:"mon / ma / mes… — узгоджуються з тим, ЩО належить, а не з власником.",fr:"mon, ma, mes… s'accordent avec le nom possédé."},
blocks:[
{t:'rule',h:{ua:"Головне",fr:"L'essentiel"},p:{ua:"Присвійний прикметник узгоджується в роді й числі з **предметом, що належить**, а не з власником. Тому *son père* — і «його батько», і «її батько».",fr:"L'adjectif possessif s'accorde en genre et en nombre avec **le nom possédé**."},
ex:[["Marie et ==son== frère.","Марі та її брат (frère — ч. р.)."],["Paul et ==sa== sœur.","Поль і його сестра (sœur — ж. р.)."]]},
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["власник","ч. р. однина","ж. р. однина","множина"],fr:["possesseur","masculin","féminin","pluriel"]},
rows:[[{ua:"я",fr:"à moi"},"**mon** père","**ma** mère","**mes** enfants"],[{ua:"ти",fr:"à toi"},"**ton** père","**ta** mère","**tes** enfants"],[{ua:"він / вона",fr:"à lui / à elle"},"**son** père","**sa** mère","**ses** enfants"],[{ua:"ми",fr:"à nous"},"**notre** père","**notre** mère","**nos** enfants"],[{ua:"ви",fr:"à vous"},"**votre** père","**votre** mère","**vos** enfants"],[{ua:"вони",fr:"à eux / à elles"},"**leur** père","**leur** mère","**leurs** enfants"]]},
{t:'note',p:{ua:"**Пастка:** перед жіночим словом на голосну — **mon, ton, son**, а не ma/ta/sa: *==mon== amie, ==ton== école, ==son== histoire*.",fr:"**Attention :** devant un nom féminin commençant par une voyelle : **mon, ton, son** : *==mon== amie*."}},
{t:'note',p:{ua:"**Вимова:** зв'язування перед голосною: *mes‿enfants, mon‿amie, leurs‿enfants*.",fr:"**Prononciation :** liaison devant une voyelle : *mes‿enfants, mon‿amie*."}}
],see:[8,14]});

L.push({n:10,s:'det',page:46,forms:"chaque, beaucoup de, plusieurs, quelques, tout, aucun, autre, même",
title:{ua:"Невизначена кількість",fr:"La quantité indéterminée"},
short:{ua:"chaque, tout, aucun, plusieurs, quelques, beaucoup de, un autre, le même.",fr:"chaque, tout, aucun, plusieurs, quelques, beaucoup de, autre, même."},
blocks:[
{t:'rule',h:{ua:"З одниною",fr:"Au singulier"},p:{ua:"Коли точна кількість невідома.",fr:"Quand on ne connaît pas la quantité précise."},
ex:[["==un peu de== temps · ==beaucoup de== travail · ==chaque== jour","трохи часу · багато роботи · щодня"],["==le même== jour / ==la même== heure","того ж дня / о тій самій годині"],["==tout le== monde / ==toute la== matinée","усі / увесь ранок"],["==l'autre== soir / ==une autre== fois","того вечора / іншим разом"],["==aucun== problème / ==aucune== erreur","жодної проблеми / жодної помилки"]]},
{t:'note',p:{ua:"**aucun(e)** завжди з **ne**: *Je ne connais aucune étudiante. Aucune étudiante n'est sympa.*",fr:"**Aucun(e)** est toujours accompagné de **ne** : *Je ne connais aucune étudiante.*"}},
{t:'rule',h:{ua:"З множиною",fr:"Au pluriel"},p:{ua:"",fr:""},
ex:[["==beaucoup de== courriels · ==plusieurs== questions","багато листів · кілька питань"],["==quelques== jours · ==quelques== minutes","кілька днів · кілька хвилин"],["==les autres== jours · ==d'autres== activités","інші (ті) дні · (якісь) інші заняття"],["==les mêmes== jours / semaines","ті самі дні / тижні"],["==tous les== jours · ==toutes les== semaines","щодня · щотижня"]]},
{t:'note',p:{ua:"**d'autres** — множина від *un / une autre*.",fr:"**d'autres** est le pluriel de *un / une autre*."}}
],see:[5,6]});

L.push({n:11,s:'adj',page:50,forms:"heureux, française, sportifs, nouvelles",
title:{ua:"Узгодження прикметників",fr:"L'accord des adjectifs qualificatifs"},
short:{ua:"Жіночий рід і множина прикметників: -e, -ne, -le, -euse, -ive, -aux, винятки.",fr:"Féminin et pluriel des adjectifs : -e, -ne, -le, -euse, -ive, -aux."},
blocks:[
{t:'rule',h:{ua:"Головне",fr:"L'essentiel"},p:{ua:"Прикметник узгоджується з іменником у **роді** та **числі**.",fr:"L'adjectif s'accorde en **genre** et en **nombre** avec le nom."},ex:[]},
{t:'table',h:{ua:"Жіночий рід",fr:"Le féminin"},head:{ua:["Ч. р. закінчується на…","Ж. р."],fr:["Le masculin se termine par…","Le féminin"]},
rows:[["**-e** — *jeune*",{ua:"без змін — *jeune*",fr:"on ne change rien — *jeune*"}],[{ua:"приголосну — *allemand*",fr:"une consonne — *allemand*"},"**+e** — *allemand==e==*"],["**-ien, -éen** — *italien, coréen*","**+ne** — *italien==ne==, coréen==ne==*"],["**-el** — *exceptionnel*","**+le** — *exceptionnel==le==*"],["**-on** — *mignon*","**+ne** — *mignon==ne==*"],["**-(i)er** — *fier, étranger*","**-(i)ère** — *f==ière==, étrang==ère==*"],["**-eux** — *heureux*","**-euse** — *heur==euse==*"],["**-if** — *sportif*","**-ive** — *sport==ive==*"]]},
{t:'note',p:{ua:"**Винятки:** *nouveau → nouvelle, beau → belle, vieux → vieille, gentil → gentille, gros → grosse, fou → folle, blanc → blanche*.",fr:"**Exceptions :** *nouveau → nouvelle, beau → belle, vieux → vieille, gentil → gentille, gros → grosse, fou → folle, blanc → blanche*."}},
{t:'table',h:{ua:"Множина",fr:"Le pluriel"},head:{ua:["Однина","Множина"],fr:["Singulier","Pluriel"]},
rows:[[{ua:"загальне правило — *jeune, allemand*",fr:"règle générale — *jeune, allemand*"},"**+s** — *jeune==s==, allemand==s==*"],["**-eau** — *nouveau*","**+x** — *nouveau==x==*"],["**-al** — *génial*","**-aux** — *géni==aux==*"],["**-s, -x** — *français, vieux*",{ua:"без змін",fr:"on ne change rien"}]]}
],see:[12,2]});
L.push({n:12,s:'adj',page:54,forms:"un bon gâteau, une robe longue, un bel arbre",
title:{ua:"Місце прикметника",fr:"La place de l'adjectif"},
short:{ua:"Зазвичай після іменника; короткі часті (petit, grand, beau, bon…) — перед.",fr:"En général après le nom ; les adjectifs courts et fréquents avant."},
blocks:[
{t:'rule',h:{ua:"Зазвичай — після іменника",fr:"En général, après le nom"},p:{ua:"Більшість прикметників, а також кольори й національності, стоять **після** іменника.",fr:"La plupart des adjectifs (couleurs, nationalités…) se placent **après** le nom."},
ex:[["une robe ==longue== · des volets ==verts== · des danseurs ==argentins==","довга сукня · зелені віконниці · аргентинські танцюристи"]]},
{t:'rule',h:{ua:"Короткі й часті — перед іменником",fr:"Les adjectifs courts et fréquents, avant"},p:{ua:"**petit, grand, gros, beau, joli, bon, mauvais, vieux, autre, nouveau…**",fr:"**petit, grand, gros, beau, joli, bon, mauvais, vieux, autre, nouveau…**"},
ex:[["une ==jolie== femme · un ==bon== gâteau","гарна жінка · смачний торт"]]},
{t:'rule',h:{ua:"Порядок і числівники — перед іменником",fr:"Le classement, avant le nom"},p:{ua:"Прикметники, що вказують на порядок, і числівники стоять **перед** іменником.",fr:"Les adjectifs de classement et les numéraux se placent **avant** le nom."},
ex:[["le ==premier== étage · le ==dernier== exercice · ==trente== jours","перший поверх · остання вправа · тридцять днів"]]},
{t:'note',p:{ua:"**Але:** *la semaine dernière, le mois dernier* — «минулого тижня / місяця» — після іменника.",fr:"**Attention :** on dit *la semaine dernière, le mois dernier*."}},
{t:'note',p:{ua:"**bel, vieil, nouvel:** перед чоловічим словом в однині на голосну чи німе h: *un ==bel== arbre* (але *trois beaux arbres*), *un ==vieil== homme, un ==nouvel== étudiant*.",fr:"**beau, vieux, nouveau** → *bel, vieil, nouvel* devant un nom masculin singulier commençant par une voyelle ou un h muet : *un bel arbre, un vieil homme, un nouvel étudiant*."}},
{t:'note',p:{ua:"**des → de** перед прикметником: *des bijoux → ==de== nouveaux bijoux*.",fr:"**des → de** quand l'adjectif est avant le nom : *de nouveaux bijoux*."}}
],see:[11]});

L.push({n:13,s:'pron',page:58,forms:"je, tu, il, elle, on, nous, vous, ils, elles",
title:{ua:"Особові займенники-підмети",fr:"Les pronoms sujets"},
short:{ua:"je, tu, il, elle, on, nous, vous, ils, elles; j' перед голосною; on = nous / хтось / люди.",fr:"je, tu, il, elle, on, nous, vous, ils, elles ; on = nous, quelqu'un, les gens."},
blocks:[
{t:'rule',h:{ua:"Головне",fr:"L'essentiel"},p:{ua:"Займенник-підмет означає людину, річ або ідею. Дієслово узгоджується з ним. У французькій підмет **обов'язковий** — не можна сказати просто «regarde».",fr:"Le pronom sujet représente un être vivant, une chose ou une idée. Le verbe s'accorde avec lui."},ex:[]},
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["","однина","множина"],fr:["","singulier","pluriel"]},
rows:[[{ua:"1 особа",fr:"1re personne"},"**je / j'** — *Je regarde la télévision.*","**nous** — *Nous allons à l'école.*"],[{ua:"2 особа",fr:"2e personne"},"**tu** — *Qu'est-ce que tu fais ?*","**vous** — *Vous allez où ?*"],[{ua:"3 особа",fr:"3e personne"},"**il / elle / on** — *Il chante. Elle danse. On va à l'école.*","**ils / elles** — *Ils étudient. Elles lisent un livre.*"]]},
{t:'note',p:{ua:"**j'** — перед голосною або німим h: *==J'==aime, ==j'==habite*.",fr:"**je → j'** devant une voyelle ou un h muet : *J'aime, j'habite*."}},
{t:'rule',h:{ua:"Займенник on",fr:"Le pronom on"},p:{ua:"**on** + дієслово 3 ос. однини може означати **nous** (у розмові), **quelqu'un** (хтось) або **les gens** (люди взагалі).",fr:"**On** peut remplacer **nous**, **quelqu'un** ou **les gens**."},
ex:[["Nous allons à l'école. → ==On== va à l'école.","Ми йдемо до школи."],["Quelqu'un a sonné. → ==On== a sonné à la porte.","Хтось подзвонив у двері."],["Les gens parlent français en Suisse. → ==On== parle français en Suisse.","У Швейцарії говорять французькою."]]},
{t:'note',p:{ua:"**ils** — для чоловічої або змішаної групи; **elles** — тільки для жіночої. **vous** — і «ви» (багато людей), і ввічливе «Ви».",fr:"**ils** : groupe masculin ou mixte ; **elles** : groupe féminin. **vous** : pluriel ou politesse."}}
],see:[14,21]});

L.push({n:14,s:'pron',page:62,forms:"moi, toi, lui, elle, nous, vous, eux, elles",
title:{ua:"Наголошені займенники",fr:"Les pronoms toniques"},
short:{ua:"moi, toi, lui… — для підсилення, після c'est, після прийменника, з aussi / non plus.",fr:"moi, toi, lui… : renforcer, c'est… qui, après une préposition, aussi / non plus."},
blocks:[
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["підмет","наголошений"],fr:["pronom sujet","pronom tonique"]},
rows:[["je","**moi**"],["tu","**toi**"],["il / elle","**lui / elle**"],[{ua:"nous / on (= ми)",fr:"nous / on (= nous)"},"**nous**"],["vous","**vous**"],["ils / elles","**eux / elles**"]]},
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"",fr:""},
ex:[["==Moi==, je vais au cinéma.","Підсилення підмета: а я йду в кіно."],["C'est ==moi== qui te téléphone. / Ce sont ==eux== qui ont gagné.","Виділення (c'est… qui): це я тобі дзвоню / це вони виграли."],["Théo et ==toi==, vous faites quoi ce soir ?","З et: Тео і ти, що ви робите ввечері?"],["==Moi== aussi. / ==Elle== non plus.","З aussi / non plus: я теж / вона теж ні."],["Je vais dîner chez ==lui==.","Після прийменника (chez, pour, avec, à…): я вечерятиму в нього."]]},
{t:'note',p:{ua:"**Пастка:** українською «я теж» — французькою *moi aussi*, не *je aussi*. Наголошений займенник ніколи не стоїть просто перед дієсловом без підмета: *Moi, ==je== vais…*",fr:"**Attention :** *moi aussi*, jamais *je aussi*."}}
],see:[13,19]});

L.push({n:15,s:'pron',page:66,forms:"qui, que, qu', où",
title:{ua:"Відносні займенники qui, que, où",fr:"Les pronoms relatifs : qui, que, où"},
short:{ua:"qui = підмет, que = прямий додаток, où = місце (і час). Поєднують два речення.",fr:"qui = sujet, que = COD, où = lieu. Ils relient deux phrases."},
blocks:[
{t:'rule',h:{ua:"Для чого",fr:"À quoi ils servent"},p:{ua:"Відносний займенник замінює іменник і **з'єднує два речення** в одне.",fr:"Ils remplacent un nom et **relient deux phrases**."},
ex:[["On a mangé dans un restaurant. J'adore le restaurant. → On a mangé dans un restaurant ==que== j'adore.","Ми їли в ресторані, який я обожнюю."]]},
{t:'rule',h:{ua:"qui — підмет",fr:"qui = sujet"},p:{ua:"Після **qui** одразу йде **дієслово** (qui сам є підметом).",fr:"**qui** est sujet du verbe qui suit."},
ex:[["C'est le restaurant ==qui== est à gauche, là-bas.","Це той ресторан, що ліворуч, отам."]]},
{t:'rule',h:{ua:"que — прямий додаток",fr:"que = complément d'objet direct"},p:{ua:"Після **que** йде **свій підмет** + дієслово.",fr:"**que** est COD ; il est suivi d'un sujet + verbe."},
ex:[["On a mangé dans un restaurant ==que== j'adore.","…ресторані, який я обожнюю."],["Le Tire-Bouchon est un restaurant ==qu'==elle adore.","…ресторан, який вона обожнює (que → qu' перед голосною)."]]},
{t:'rule',h:{ua:"où — місце",fr:"où = complément de lieu"},p:{ua:"**où** — «де, куди» про місце.",fr:"**où** remplace un complément de lieu."},
ex:[["Tu connais le nom du restaurant ==où== vous allez ?","Ти знаєш назву ресторану, куди ви йдете?"]]},
{t:'note',p:{ua:"**Як обрати:** після займенника одразу дієслово → **qui**; після займенника підмет (je, tu, elle, Paul…) → **que**; йдеться про місце → **où**. *qui* ніколи не скорочується.",fr:"**Astuce :** verbe juste après → **qui** ; sujet après → **que** ; lieu → **où**. *qui* ne s'élide jamais."}}
],see:[16,17]});

L.push({n:16,s:'pron',page:70,forms:"celui, celle, ceux, celles, celui-ci, celle-là",
title:{ua:"Вказівні займенники",fr:"Les pronoms démonstratifs"},
short:{ua:"celui / celle / ceux / celles + de, qui/que, -ci / -là — «той, та, ті».",fr:"celui, celle, ceux, celles + de / qui, que / -ci, -là."},
blocks:[
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["ч. р. одн.","ж. р. одн.","ч. р. мн.","ж. р. мн."],fr:["masc. sing.","fém. sing.","masc. plur.","fém. plur."]},
rows:[["**celui**","**celle**","**ceux**","**celles**"]]},
{t:'rule',h:{ua:"Що може йти після",fr:"L'emploi"},p:{ua:"Вказівний займенник замінює іменник, щоб не повторювати його. Самостійно не вживається — після нього завжди щось іде:",fr:"Le choix dépend du genre et du nombre du nom remplacé. Il est toujours suivi de :"},
ex:[["==Celles== de ma région sont plus rouges. / Je voudrais ==celui== à 5 € le kilo.","+ прийменник (de, à, pour, en, avec…): ті, що з мого регіону… / той, що по 5 €."],["==Celle== qui me fait toujours un petit cadeau. / Ce sont ==ceux== que je préfère.","+ qui, que, où: та, що… / це ті, які я люблю найбільше."],["==Celui-là== n'est pas très sympa.","+ -là: щоб вказати на когось серед інших — «той»."],["Quelles tomates on prend, ==celles-ci== ou ==celles-là== ?","+ -ci / -là: вибір між кількома — «ці чи ті»."]]}
],see:[8,15]});
L.push({n:17,s:'pron',page:74,forms:"me, te, le, la, l', nous, vous, les, se, en",
title:{ua:"Займенники — прямі додатки (COD)",fr:"Les pronoms compléments d'objet direct (COD)"},
short:{ua:"me, te, le, la, les, nous, vous + en — замінюють кого? що? і стоять перед дієсловом.",fr:"me, te, le, la, les, nous, vous + en : ils répondent à qui ? quoi ? et se placent avant le verbe."},
blocks:[
{t:'rule',h:{ua:"Коротко",fr:"L'essentiel"},p:{ua:"Займенник COD замінює **особу або річ**, щоб не повторювати іменник. Відповідає на питання *qui ?* (кого?) або *quoi ?* (що?) і стоїть **перед дієсловом**.",fr:"Le pronom COD remplace **une personne ou une chose**. Il répond à *qui ?* ou *quoi ?* et se place **avant le verbe**."},
ex:[["Tu regardes la télé ? — Oui, je ==la== regarde.","Ти дивишся телевізор? — Так, я його дивлюся."]]},
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["особа","форма","приклад","переклад"],fr:["personne","forme","exemple","traduction"]},
rows:[[{ua:"я",fr:"moi"},"**me / m'**","*Elle ==m'==invite.*",{ua:"Вона мене запрошує.",fr:"(moi)"}],[{ua:"ти",fr:"toi"},"**te / t'**","*Il ==te== voit.*",{ua:"Він тебе бачить.",fr:"(toi)"}],[{ua:"він (ч. р.)",fr:"masculin"},"**le / l'**","*Je ==le== connais.* (Paul)",{ua:"Я його знаю.",fr:"(Paul)"}],[{ua:"вона (ж. р.)",fr:"féminin"},"**la / l'**","*Je ==la== vois.* (la voisine)",{ua:"Я бачу її (сусідку).",fr:"(la voisine)"}],[{ua:"ми",fr:"nous"},"**nous**","*Elle ==nous== voit.*",{ua:"Вона нас бачить.",fr:"(nous)"}],[{ua:"ви",fr:"vous"},"**vous**","*Nous ==vous== regardons.*",{ua:"Ми на вас дивимося.",fr:"(vous)"}],[{ua:"вони",fr:"pluriel"},"**les**","*Elle ==les== aide.* (les enfants)",{ua:"Вона їм допомагає.",fr:"(les enfants)"}]]},
{t:'note',p:{ua:"**Пастка:** *aider, écouter, remercier, attendre* у французькій беруть **прямий** додаток, хоча українською «допомагати *кому*, дякувати *кому*». Тому *Elle ==les== aide*, а не *leur*.",fr:"**Attention :** *aider, écouter, remercier, attendre* se construisent avec un COD : *Elle ==les== aide*."}},
{t:'note',p:{ua:"**Перед голосною або німим h:** me → m', te → t', le / la → l': *J'aime ce film → Je ==l'==aime.*",fr:"**Devant une voyelle ou un h muet :** me → m', te → t', le / la → l' : *Je ==l'==aime.*"}},
{t:'note',p:{ua:"**У розмовній мові** замість *nous* часто *on + se*: *Nous nous voyons = On ==se== voit.*",fr:"**En français familier,** *on* remplace *nous* : *Nous nous voyons = On ==se== voit.*"}},
{t:'rule',h:{ua:"Займенник en",fr:"Le pronom en"},p:{ua:"**en** замінює іменник, перед яким стоїть неозначений артикль (*un, une, des*), частковий артикль (*du, de la, de l'*) або вираз кількості (*pas de, beaucoup de, un verre de, deux, trois…*).",fr:"**en** remplace un nom précédé d'un article indéfini (*un, une, des*), d'un partitif (*du, de la, de l'*) ou d'une expression de quantité (*pas de, beaucoup de, un verre de, deux…*)."},
ex:[["Elle fait des gâteaux. → Elle ==en== fait très souvent.","Вона часто їх пече."],["Elle prépare de la confiture. → Elle ==en== prépare.","Вона варить варення → вона його варить."],["Ils mangent beaucoup de gâteaux. → Ils ==en== mangent beaucoup.","Вони їх багато їдять."],["Vous avez des pêches ? J'==en== voudrais un kilo.","Кількість лишається після дієслова: мені кілограм."]]}
],see:[18,19,20,5]});

L.push({n:18,s:'pron',page:78,forms:"me, te, lui, nous, vous, leur, se, y",
title:{ua:"Займенники — непрямі додатки (COI)",fr:"Les pronoms compléments d'objet indirect (COI)"},
short:{ua:"lui, leur, me, te, nous, vous — замість à + особа; y — замість à + річ / ідея.",fr:"lui, leur, me, te, nous, vous remplacent à + personne ; y remplace à + chose / idée."},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Займенник COI замінює особу, річ чи ідею після дієслова з **à**. Відповідає на питання *à qui ?* (кому?) або *à quoi ?* (до чого? про що?). Стоїть **перед дієсловом**.",fr:"Le pronom COI remplace une personne, une chose ou une idée quand le verbe se construit avec **à**. Il répond à *à qui ?* ou *à quoi ?* et se place avant le verbe."},ex:[]},
{t:'table',h:{ua:"Для людей",fr:"Pour les personnes"},head:{ua:["однина","множина"],fr:["singulier","pluriel"]},
rows:[["**me / m'** — *Tu ==m'==as téléphoné.* (à moi)","**nous / se** — *Il ==nous== a parlé.* (à nous) · *Nous nous parlons = On ==se== parle.*"],["**te / t'** — *Je ==te== parle.* (à toi)","**vous** — *Il ==vous== demande.* (à vous)"],["**lui** — *Tu ==lui== parles.* (à Maria)","**leur** — *Je ==leur== téléphone.* (à Maxime et Léïla)"]]},
{t:'rule',h:{ua:"Для речей та ідей: y",fr:"Pour les choses et les idées : y"},p:{ua:"",fr:""},
ex:[["Tu ==y== as réfléchi ? (à une idée de cadeau)","Ти про це подумав? (про ідею подарунка)"]]},
{t:'note',p:{ua:"**lui** — і «йому», і «їй» (рід не розрізняється). **leur** — «їм»; не плутати з *leur(s)* «їхній».",fr:"**lui** = à lui ou à elle. **leur** (pronom) est invariable ; ne pas confondre avec l'adjectif *leur(s)*."}},
{t:'note',p:{ua:"**Пастка:** *téléphoner à, parler à, demander à, répondre à, conseiller à* — у французькій з **à**, тому COI: *Je ==lui== téléphone* (а не *je le téléphone*).",fr:"**Attention :** *téléphoner à, parler à, demander à, répondre à* → COI : *Je ==lui== téléphone*."}}
],see:[17,19,20]});

L.push({n:19,s:'pron',page:82,forms:"de lui, d'eux, en, à lui, y",
title:{ua:"Дієслова та займенники: en, y, de lui, à lui",fr:"Verbes et pronoms : en, y, de lui, à lui"},
short:{ua:"Дієслово з de: людина → de + moi/lui…, річ/місце → en. Дієслово з à: людина → lui/leur, річ/місце → y.",fr:"Verbe + de : personne → de + pronom tonique, chose / lieu → en. Verbe + à : personne → COI, chose / lieu → y."},
blocks:[
{t:'table',h:{ua:"Який займенник обрати",fr:"Quel pronom choisir"},head:{ua:["","дієслово з de","дієслово з à"],fr:["","verbe + de","verbe + à"]},
rows:[[{ua:"**людина**",fr:"**une personne**"},{ua:"**de + наголошений займенник** — *Tu te souviens ==de lui==* (de Théo).",fr:"**de + pronom tonique** — *Tu te souviens ==de lui==* (de Théo)."},{ua:"**займенник COI** — *Je ne ==lui== ai pas parlé* (à Théo).",fr:"**pronom COI** — *Je ne ==lui== ai pas parlé* (à Théo)."}],
[{ua:"**річ / ідея / тварина**",fr:"**une chose / une idée / un animal**"},"**en** — *On ==en== reparle* (de cette idée).","**y** — *J'==y== réfléchis* (à l'idée d'aller à La Baule). *On ==y== pense* (aux animaux)."],
[{ua:"**місце**",fr:"**un lieu**"},"**en** — *J'==en== reviens* (de La Baule).","**y** — *Tu n'==y== vas pas* (à La Baule)."]]},
{t:'note',p:{ua:"**Виняток:** з *penser à* і зворотними дієсловами про людину — **à + наголошений займенник**: *Je pense ==à lui== (à Théo). Je m'intéresse ==à eux== (aux peintres).*",fr:"**Attention :** avec *penser* et les verbes pronominaux : **à + pronom tonique** : *Je pense ==à lui==. Je m'intéresse ==à eux==.*"}},
{t:'rule',h:{ua:"Часті дієслова з de",fr:"Verbes fréquents avec de"},p:{ua:"*parler de, se souvenir de, avoir peur de, avoir besoin de, avoir envie de, rêver de, s'occuper de, être fier de*",fr:"*parler de, se souvenir de, avoir peur de, avoir besoin de, avoir envie de, rêver de, s'occuper de, être fier de*"},
ex:[["Mon frère a peur des serpents. → Il ==en== a peur.","Мій брат боїться змій. → Він їх боїться."],["Marie parle souvent de son père. → Elle parle souvent ==de lui==.","Марі часто говорить про батька. → …про нього."]]}
],see:[17,18,14,36]});

L.push({n:20,s:'pron',page:86,forms:"je ne le vois pas, prends-le, ne m'attends pas",
title:{ua:"Місце займенника в реченні",fr:"La place du pronom complément"},
short:{ua:"Перед дієсловом (і перед інфінітивом); після — тільки в стверджувальному імперативі.",fr:"Avant le verbe ou l'infinitif ; après à l'impératif affirmatif."},
blocks:[
{t:'rule',h:{ua:"Перед дієсловом",fr:"Avant le verbe"},p:{ua:"Перед відмінюваним дієсловом у **présent, imparfait, futur simple** і перед допоміжним у **passé composé**.",fr:"Avant le verbe conjugué au présent, à l'imparfait, au futur simple et au passé composé."},
ex:[["Je ne ==le== vois pas. / Tu ==l'==as mis sur la table.","Я його не бачу. / Ти поклав його на стіл."],["Je ==me== maquille. / J'==y== suis.","Я фарбуюся. / Я там (на місці)."]]},
{t:'rule',h:{ua:"Перед інфінітивом",fr:"Avant l'infinitif"},p:{ua:"З інфінітивом, **futur proche** і **passé récent** займенник стоїть перед інфінітивом.",fr:"Avant un verbe à l'infinitif, au futur proche et au passé récent."},
ex:[["On va ==leur== donner.","Ми їм дамо."],["Je viens de ==le== trouver.","Я щойно його знайшов."]]},
{t:'rule',h:{ua:"Імператив",fr:"L'impératif"},p:{ua:"У **запереченні** — перед дієсловом. У **ствердженні** — після дієслова через дефіс.",fr:"Impératif négatif : avant le verbe. Impératif affirmatif : après le verbe, avec un trait d'union."},
ex:[["Ne ==m'==attends pas.","Не чекай мене."],["Prends-==le==. / Écoute-==moi==.","Візьми його. / Послухай мене."]]},
{t:'note',p:{ua:"**В імперативі** *me, te* → *moi, toi*: *Tu m'écoutes → Écoute-==moi==*. Перед *y* і *en* дієслова на голосну отримують **-s**: *==Vas==-y ! Manges-en !*",fr:"À l'impératif, *me, te* → *moi, toi*. Devant *y* et *en*, les verbes terminés par une voyelle prennent un **-s** : *Vas-y !*"}}
],see:[17,18,32]});
L.push({n:21,s:'temps',page:90,forms:"je suis, tu as, il va, elle fait",
title:{ua:"Теперішній час: être, avoir, faire, aller",fr:"Le présent : être, avoir, faire, aller"},
short:{ua:"Відмінювання чотирьох найважливіших неправильних дієслів.",fr:"La conjugaison des quatre verbes irréguliers essentiels."},
blocks:[
{t:'conj',verbs:[
{inf:"être",f:["je suis","tu es","il / elle / on est","nous sommes","vous êtes","ils / elles sont"]},
{inf:"avoir",f:["j'ai","tu as","il / elle / on a","nous avons","vous avez","ils / elles ont"]},
{inf:"faire",f:["je fais","tu fais","il / elle / on fait","nous faisons","vous faites","ils / elles font"]},
{inf:"aller",f:["je vais","tu vas","il / elle / on va","nous allons","vous allez","ils / elles vont"]}]},
{t:'rule',h:{ua:"Приклади",fr:"Exemples"},p:{ua:"",fr:""},ex:[["Je ==suis== journaliste. Ils ==ont== deux enfants.","Я журналіст. У них двоє дітей."],["Elle ==fait== de la gymnastique. Tu ==vas== à la plage ?","Вона займається гімнастикою. Ти йдеш на пляж?"],["Il ==a== 40 ans.","Йому 40 років (вік — з avoir!)."]]},
{t:'note',p:{ua:"**Вимова:** обов'язкове зв'язування: *nous‿allons, vous‿avez, ils‿ont* [z]. Не плутайте *ils sont* [s] і *ils‿ont* [z].",fr:"**Prononciation :** faites bien les liaisons : *nous‿allons, ils‿ont*."}},
{t:'note',p:{ua:"**Пастка:** вік — з *avoir*: *J'ai 25 ans* (не *je suis 25*). *Avoir faim, avoir froid, avoir peur* — теж з avoir.",fr:"**Attention :** l'âge avec *avoir* : *J'ai 25 ans*. Aussi *avoir faim, froid, peur*."}}
],see:[22,23,26,27]});

L.push({n:22,s:'temps',page:94,forms:"vous cherchez, ils se disputent, j'achète, nous mangeons",
title:{ua:"Теперішній час: дієслова на -er",fr:"Le présent : les verbes en -er"},
short:{ua:"Закінчення -e, -es, -e, -ons, -ez, -ent; зворотні дієслова; acheter, préférer, appeler, manger, commencer.",fr:"Terminaisons -e, -es, -e, -ons, -ez, -ent ; verbes pronominaux et particuliers."},
blocks:[
{t:'rule',h:{ua:"Закінчення",fr:"Les terminaisons"},p:{ua:"Відкидаємо **-er** і додаємо **-e, -es, -e, -ons, -ez, -ent**. Закінчення *-e, -es, -ent* не вимовляються — у 1, 2, 3 особі однини і 3 множини дієслово звучить однаково.",fr:"On enlève **-er** et on ajoute **-e, -es, -e, -ons, -ez, -ent**. *-e, -es, -ent* ne se prononcent pas."},ex:[]},
{t:'conj',verbs:[
{inf:"chercher",f:["je cherche","tu cherches","il / elle / on cherche","nous cherchons","vous cherchez","ils / elles cherchent"]},
{inf:"aimer",f:["j'aime","tu aimes","il / elle / on aime","nous‿aimons","vous‿aimez","ils / elles‿aiment"]},
{inf:"se disputer",f:["je me dispute","tu te disputes","il / elle / on se dispute","nous nous disputons","vous vous disputez","ils / elles se disputent"]},
{inf:"s'habiller",f:["je m'habille","tu t'habilles","il / elle / on s'habille","nous nous‿habillons","vous vous‿habillez","ils / elles s'habillent"]}]},
{t:'rule',h:{ua:"Заперечення",fr:"La forme négative"},p:{ua:"Зворотний займенник лишається біля дієслова, всередині *ne… pas*.",fr:"Le pronom réfléchi reste près du verbe, entre *ne* et *pas*."},ex:[["Léa aime… → Tom n'==aime== pas…","Леа любить… → Том не любить…"],["Ils se disputent. → Ils ne ==se disputent== pas.","Вони сваряться. → Вони не сваряться."]]},
{t:'conj',h:{ua:"Особливі дієслова: зміна основи",fr:"Verbes particuliers"},verbs:[
{inf:"acheter",f:["j'achète","tu achètes","il / elle / on achète","nous achetons","vous achetez","ils / elles achètent"]},
{inf:"préférer",f:["je préfère","tu préfères","il / elle / on préfère","nous préférons","vous préférez","ils / elles préfèrent"]},
{inf:"jeter",f:["je jette","tu jettes","il / elle / on jette","nous jetons","vous jetez","ils / elles jettent"]},
{inf:"s'appeler",f:["je m'appelle","tu t'appelles","il / elle / on s'appelle","nous nous appelons","vous vous appelez","ils / elles s'appellent"]},
{inf:"se promener",f:["je me promène","tu te promènes","il / elle / on se promène","nous nous promenons","vous vous promenez","ils / elles se promènent"]},
{inf:"emmener",f:["j'emmène","tu emmènes","il / elle / on emmène","nous emmenons","vous emmenez","ils / elles emmènent"]},
{inf:"manger",f:["je mange","tu manges","il / elle / on mange","nous mangeons","vous mangez","ils / elles mangent"]},
{inf:"commencer",f:["je commence","tu commences","il / elle / on commence","nous commençons","vous commencez","ils / elles commencent"]}]},
{t:'note',p:{ua:"**Логіка змін:** у формах *nous* і *vous* основа як в інфінітиві, в інших — è або подвоєна приголосна (*achète, jette, appelle*). *manger → nous mang==e==ons*, *commencer → nous commen==ç==ons* — щоб зберегти звук [ʒ] / [s].",fr:"**Astuce :** *nous* et *vous* gardent la base de l'infinitif. *nous mangeons, nous commençons* pour garder le son."}}
],see:[21,13]});

L.push({n:23,s:'temps',page:98,forms:"je peux, tu veux, il doit, je sais",
title:{ua:"Теперішній час: pouvoir, vouloir, devoir, savoir",fr:"Le présent : pouvoir, vouloir, devoir, savoir"},
short:{ua:"Модальні дієслова: могти, хотіти, мусити, знати / вміти.",fr:"Les verbes modaux au présent."},
blocks:[
{t:'conj',verbs:[
{inf:"pouvoir",f:["je peux","tu peux","il / elle / on peut","nous pouvons","vous pouvez","ils / elles peuvent"]},
{inf:"vouloir",f:["je veux","tu veux","il / elle / on veut","nous voulons","vous voulez","ils / elles veulent"]},
{inf:"devoir",f:["je dois","tu dois","il / elle / on doit","nous devons","vous devez","ils / elles doivent"]},
{inf:"savoir",f:["je sais","tu sais","il / elle / on sait","nous savons","vous savez","ils / elles savent"]}]},
{t:'rule',h:{ua:"Після них — інфінітив",fr:"Suivis d'un infinitif"},p:{ua:"Часто після цих дієслів іде інфінітив без прийменника.",fr:"Ces verbes sont souvent suivis d'un infinitif."},
ex:[["Vous ==voulez== aller au cinéma ?","Хочете піти в кіно?"],["Zack ==doit== travailler.","Зак мусить працювати."],["Est-ce que vous ==pouvez== venir à 15 h ?","Ви можете прийти о 15:00?"]]},
{t:'rule',h:{ua:"Заперечення",fr:"La forme négative"},p:{ua:"",fr:""},ex:[["On ne ==peut== pas. / Je ne ==sais== pas.","Не можна (ми не можемо). / Я не знаю."]]},
{t:'note',p:{ua:"**savoir vs pouvoir:** *savoir* — вміти (навичка): *Je sais nager* — я вмію плавати. *pouvoir* — могти (є можливість): *Je peux nager aujourd'hui*.",fr:"**savoir** = avoir une compétence ; **pouvoir** = avoir la possibilité."}},
{t:'note',p:{ua:"**Ввічливо:** замість *je veux* краще *je voudrais* (умовний спосіб).",fr:"**Politesse :** *je voudrais* plutôt que *je veux*."}}
],see:[21,33]});

L.push({n:24,s:'temps',page:102,forms:"je finis, je pars, tu viens, on offre",
title:{ua:"Теперішній час: дієслова на -ir",fr:"Le présent : les verbes en -ir"},
short:{ua:"Чотири моделі: finir (-issons), partir, venir, offrir (як -er).",fr:"Quatre modèles : finir, partir, venir, offrir."},
blocks:[
{t:'conj',verbs:[
{inf:"finir",note:"choisir, réussir, obéir, réfléchir, remplir, vieillir, grossir, maigrir…",f:["je finis","tu finis","il / elle / on finit","nous finissons","vous finissez","ils / elles finissent"]},
{inf:"partir",note:"dormir, sortir, servir, sentir…",f:["je pars","tu pars","il / elle / on part","nous partons","vous partez","ils / elles partent"]},
{inf:"venir",note:"devenir, se souvenir, revenir, tenir, appartenir…",f:["je viens","tu viens","il / elle / on vient","nous venons","vous venez","ils / elles viennent"]},
{inf:"offrir",note:"ouvrir, découvrir…",f:["j'offre","tu offres","il / elle / on offre","nous‿offrons","vous‿offrez","ils / elles‿offrent"]}]},
{t:'note',p:{ua:"**offrir, ouvrir, découvrir** відмінюються як дієслова на -er: *-e, -es, -e, -ons, -ez, -ent*.",fr:"**offrir, ouvrir** : même formation que les verbes en -er."}},
{t:'note',p:{ua:"**Як розпізнати:** *finir*-тип має **-iss-** у множині (*nous fin==iss==ons*). *partir*-тип втрачає приголосну основи в однині: *dor==m==ir → je dors, nous dormons*.",fr:"**Astuce :** type *finir* : **-iss-** au pluriel. Type *partir* : *je dors, nous dormons*."}},
{t:'rule',h:{ua:"Заперечення",fr:"La forme négative"},p:{ua:"",fr:""},ex:[["Je ne ==finis== pas tard.","Я не закінчую пізно."]]}
],see:[22,25]});
L.push({n:25,s:'temps',page:106,forms:"je lis, j'écris, je prends, j'attends, je mets, je connais, je vois, je bois",
title:{ua:"Теперішній час: дієслова на -re і -oir",fr:"Le présent : les verbes en -re et -oir"},
short:{ua:"lire, écrire, prendre, attendre, mettre, connaître, devoir, voir, boire, falloir.",fr:"lire, écrire, prendre, attendre, mettre, connaître, devoir, voir, boire."},
blocks:[
{t:'conj',h:{ua:"lire, écrire",fr:"lire, écrire"},verbs:[
{inf:"lire",note:"interdire, dire*",f:["je lis","tu lis","il / elle / on lit","nous lisons","vous lisez","ils / elles lisent"]},
{inf:"écrire",note:"décrire, vivre, suivre…",f:["j'écris","tu écris","il / elle / on‿écrit","nous‿écrivons","vous‿écrivez","ils / elles‿écrivent"]}]},
{t:'note',p:{ua:"**dire → vous dites** (не *disez*).",fr:"**dire → vous dites**."}},
{t:'conj',h:{ua:"Дієслова на -dre",fr:"Les verbes en -dre"},verbs:[
{inf:"prendre",note:"comprendre, apprendre…",f:["je prends","tu prends","il / elle / on prend","nous prenons","vous prenez","ils / elles prennent"]},
{inf:"attendre",note:"vendre, entendre, perdre, répondre, descendre…",f:["j'attends","tu attends","il / elle / on‿attend","nous‿attendons","vous‿attendez","ils / elles‿attendent"]}]},
{t:'conj',h:{ua:"Дієслова на -tre",fr:"Les verbes en -tre"},verbs:[
{inf:"mettre",note:"promettre, permettre…",f:["je mets","tu mets","il / elle / on met","nous mettons","vous mettez","ils / elles mettent"]},
{inf:"connaître",note:"reconnaître…",f:["je connais","tu connais","il / elle / on connaît","nous connaissons","vous connaissez","ils / elles connaissent"]}]},
{t:'note',p:{ua:"У *connaître* **î** зберігається в 3 особі однини: *il conna==î==t*.",fr:"Le **î** se maintient à la 3e personne du singulier : *il connaît*."}},
{t:'conj',h:{ua:"Дієслова на -oir",fr:"Les verbes en -oir"},verbs:[
{inf:"devoir",note:"recevoir, décevoir, apercevoir…",f:["je dois","tu dois","il / elle / on doit","nous devons","vous devez","ils / elles doivent"]},
{inf:"voir",note:"croire, prévoir",f:["je vois","tu vois","il / elle / on voit","nous voyons","vous voyez","ils / elles voient"]},
{inf:"boire",f:["je bois","tu bois","il / elle / on boit","nous buvons","vous buvez","ils / elles boivent"]}]},
{t:'note',p:{ua:"**recevoir:** перед *o* пишемо **ç**: *je re==ç==ois, tu reçois, il reçoit, ils reçoivent*.",fr:"**recevoir :** *-ç* devant *o* : *je reçois, ils reçoivent*."}},
{t:'note',p:{ua:"**falloir** має лише форму з *il*: *==il faut==* — треба.",fr:"**falloir** se conjugue seulement avec *il* : *il faut*."}}
],see:[24,23]});

L.push({n:26,s:'temps',page:110,forms:"je viens de rentrer, vous allez faire",
title:{ua:"Близьке майбутнє і недавнє минуле",fr:"Le futur proche et le passé récent"},
short:{ua:"aller + інфінітив = зараз зроблю; venir de + інфінітив = щойно зробив.",fr:"aller + infinitif (futur proche) ; venir de + infinitif (passé récent)."},
blocks:[
{t:'rule',h:{ua:"Futur proche — близьке майбутнє",fr:"Le futur proche"},p:{ua:"Дія, яка **ось-ось станеться**. Утворення: **aller** у теперішньому часі + **інфінітив**. Дуже часто вживається в розмові.",fr:"Une action qui va se passer dans un avenir proche. **aller** au présent + **infinitif**. Très utilisé à l'oral."},
ex:[["On ==va aller== en Bretagne.","Ми поїдемо до Бретані."],["Vous ==allez faire== quoi ce soir ?","Що ви робитимете ввечері?"],["On ==va se reposer==. On ne ==va== pas ==sortir==.","Ми відпочинемо. Ми нікуди не підемо."]]},
{t:'rule',h:{ua:"Passé récent — недавнє минуле",fr:"Le passé récent"},p:{ua:"Дія, яка **щойно завершилася**. Утворення: **venir** у теперішньому часі + **de** + **інфінітив**.",fr:"Une action terminée il y a très peu de temps. **venir** au présent + **de** + **infinitif**."},
ex:[["Je ==viens de rentrer==.","Я щойно повернувся."],["Elle ==vient de passer== ses examens.","Вона щойно склала іспити."]]},
{t:'note',p:{ua:"**Займенник** стоїть перед інфінітивом: *Je viens de ==le== trouver. On va ==leur== donner.* Заперечення — навколо *aller*: *On ne va pas sortir.*",fr:"Le pronom se place avant l'infinitif : *Je viens de le trouver.*"}},
{t:'note',p:{ua:"**Вимова:** у розмові *e* в *de* зникає: *Je viens d'partir.*",fr:"**Prononciation :** à l'oral : *Je viens d'partir.*"}}
],see:[21,24,31]});

L.push({n:27,s:'temps',page:114,forms:"j'ai parlé, elle a dit, nous avons été",
title:{ua:"Passé composé з avoir",fr:"Le passé composé avec avoir"},
short:{ua:"avoir + participe passé: j'ai parlé, j'ai fini, j'ai pris. Неправильні дієприкметники.",fr:"avoir + participe passé ; participes irréguliers ; négation."},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Для **завершених дій у минулому**: разових або з чіткою тривалістю («що сталося»).",fr:"Actions passées, ponctuelles et d'une durée délimitée."},
ex:[["J'==ai rencontré== la directrice.","Я зустрівся з директоркою."]]},
{t:'rule',h:{ua:"Утворення",fr:"La conjugaison"},p:{ua:"**avoir** у теперішньому часі + **participe passé**.",fr:"**avoir** au présent + **participe passé**."},ex:[]},
{t:'conj',verbs:[{inf:"parler",f:["j'ai parlé","tu as parlé","il / elle / on‿a parlé","nous‿avons parlé","vous‿avez parlé","ils / elles‿ont parlé"]}]},
{t:'rule',h:{ua:"Participe passé",fr:"Le participe passé"},p:{ua:"Дієслова на **-er** → **-é**. Дієслова типу *finir* (réussir, choisir, grandir, réfléchir…) → **-i**.",fr:"Verbes en **-er** → **-é**. Verbes comme *finir* → **-i**."},
ex:[["rencontrer → rencontr==é== · finir → fin==i==","зустріти · закінчити"]]},
{t:'table',h:{ua:"Неправильні дієприкметники",fr:"Participes passés irréguliers"},head:{ua:["інфінітив","participe"],fr:["infinitif","participe"]},
rows:[["avoir / être / faire","**eu** [y] / **été** / **fait**"],["prendre / ouvrir / offrir","**pris** / **ouvert** / **offert**"],["voir / savoir / vouloir / devoir","**vu** / **su** / **voulu** / **dû**"],["tenir / recevoir / reconnaître","**tenu** / **reçu** / **reconnu**"],["dire / écrire / mettre","**dit** / **écrit** / **mis**"],["lire / boire / connaître / pouvoir","**lu** / **bu** / **connu** / **pu**"],["attendre / répondre / vendre","**attendu** / **répondu** / **vendu**"]]},
{t:'rule',h:{ua:"Заперечення",fr:"La forme négative"},p:{ua:"**ne** перед допоміжним дієсловом, **pas** — після нього.",fr:"**ne** avant l'auxiliaire, **pas** après."},
ex:[["J'ai compris. → Je ==n'==ai ==pas== compris.","Я зрозумів. → Я не зрозумів."]]}
],see:[28,30]});

L.push({n:28,s:'temps',page:118,forms:"tu es allé, elle est partie, vous vous êtes perdus",
title:{ua:"Passé composé з être",fr:"Le passé composé avec être"},
short:{ua:"Дієслова руху / стану та всі зворотні — з être; дієприкметник узгоджується з підметом.",fr:"Verbes de mouvement et pronominaux avec être ; accord avec le sujet."},
blocks:[
{t:'rule',h:{ua:"Які дієслова беруть être",fr:"Quels verbes avec être"},p:{ua:"1) **aller, venir, retourner, arriver, partir, passer, rester, entrer, sortir, descendre, monter, tomber, naître, mourir, décéder, apparaître** і похідні (*devenir, revenir…*). 2) **Усі зворотні** (з *se*): *se réveiller, se lever, s'amuser, s'asseoir, se coucher, s'habiller, se perdre…*",fr:"1) **aller, venir, retourner, arriver, partir, passer, rester, entrer, sortir, descendre, monter, tomber, naître, mourir, décéder, apparaître** et dérivés. 2) **Les verbes pronominaux**."},
ex:[["Ils ==sont sortis== de l'hôtel vers 9 h.","Вони вийшли з готелю близько 9-ї."],["Yasmine ==s'est réveillée== à 7 h 30.","Ясмін прокинулася о 7:30."]]},
{t:'conj',verbs:[
{inf:"aller",f:["je suis‿allé(e)","tu es‿allé(e)","il / elle / on‿est allé(e)(s)","nous sommes‿allé(e)s","vous‿êtes allé(e)(s)","ils / elles sont‿allé(e)s"]},
{inf:"se lever",f:["je me suis levé(e)","tu t'es levé(e)","il / elle / on s'est levé(e)(s)","nous nous sommes levé(e)s","vous vous‿êtes levé(e)(s)","ils / elles se sont levé(e)s"]}]},
{t:'rule',h:{ua:"Узгодження",fr:"L'accord du participe"},p:{ua:"З **être** дієприкметник узгоджується з **підметом** у роді й числі: +e (ж. р.), +s (мн.).",fr:"Avec **être**, le participe s'accorde en genre et en nombre avec le sujet."},
ex:[["Il est parti. / Elle est parti==e==.","Він поїхав. / Вона поїхала."],["Ils sont parti==s==. / Elles sont parti==es==.","Вони поїхали (чол. / жін.)."],["Madame, vous êtes allé==e== au cinéma ?","Пані, ви ходили в кіно? (ввічливе vous — однина)"]]},
{t:'table',h:{ua:"Неправильні дієприкметники",fr:"Participes irréguliers"},head:{ua:["інфінітив","participe"],fr:["infinitif","participe"]},
rows:[["venir / partir","**venu(e)** / **parti(e)**"],["descendre / naître","**descendu(e)** / **né(e)**"],["mourir / apparaître","**mort(e)** / **apparu(e)**"],["s'asseoir / se perdre","**assis(e)** / **perdu(e)**"]]},
{t:'rule',h:{ua:"Заперечення",fr:"La forme négative"},p:{ua:"**ne** перед допоміжним (і перед зворотним займенником), **pas** — після допоміжного.",fr:"**ne** avant l'auxiliaire (et le pronom), **pas** après."},
ex:[["Ils ==ne== sont ==pas== sortis le soir.","Вони не виходили ввечері."],["Ils ==ne== se sont ==pas== couchés tard.","Вони не лягли пізно."]]}
],see:[27,30]});
L.push({n:29,s:'temps',page:122,forms:"je faisais, tu étudiais, elle cuisinait, j'étais",
title:{ua:"Imparfait",fr:"L'imparfait"},
short:{ua:"Опис і звички в минулому. Основа від nous + -ais, -ais, -ait, -ions, -iez, -aient.",fr:"Description et habitude dans le passé. Base de nous + -ais, -ait, -ions…"},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Для **опису** (людей, місць, обстановки) і для **звичок** у минулому — «бувало, зазвичай».",fr:"Pour une **description** ou une **habitude** dans le passé."},
ex:[["Mes grands-parents ==habitaient== à côté de chez nous.","Мої дідусь і бабуся жили поруч із нами (опис)."],["Nous ==mangions== des gâteaux avec mes grands-parents.","Ми (зазвичай) їли тістечка з дідусем і бабусею (звичка)."]]},
{t:'rule',h:{ua:"Утворення",fr:"La conjugaison"},p:{ua:"Беремо форму **nous** теперішнього часу, відкидаємо **-ons** і додаємо **-ais, -ais, -ait, -ions, -iez, -aient**.",fr:"On prend **nous** au présent, on enlève **-ons** et on ajoute **-ais, -ais, -ait, -ions, -iez, -aient**."},
ex:[["nous ==fais==ons → je ==fais==ais","робимо → я робив"],["nous ==habit==ons → j'==habit==ais","живемо → я жив"]]},
{t:'conj',verbs:[
{inf:"faire",f:["je faisais","tu faisais","il / elle / on faisait","nous faisions","vous faisiez","ils / elles faisaient"]},
{inf:"étudier",f:["j'étudiais","tu étudiais","il / elle / on‿étudiait","nous‿étudiions","vous‿étudiiez","ils / elles‿étudiaient"]},
{inf:"être",f:["j'étais","tu étais","il / elle / on était","nous étions","vous étiez","ils / elles étaient"]}]},
{t:'note',p:{ua:"**Виняток — être:** основа *ét-*: *j'étais, nous étions*. Дієслова на **-ier** (*étudier, crier, apprécier*) мають два **i** у *nous* і *vous*: *nous étud==ii==ons*.",fr:"**Exception :** *être → j'étais*. Verbes en **-ier** : deux *i* : *nous étudiions*."}},
{t:'rule',h:{ua:"Заперечення",fr:"La forme négative"},p:{ua:"",fr:""},ex:[["Je ne m'==ennuyais== pas.","Мені не було нудно."]]}
],see:[30,27]});

L.push({n:30,s:'temps',page:126,forms:"je marchais quand j'ai entendu",
title:{ua:"Imparfait чи passé composé",fr:"L'imparfait et le passé composé"},
short:{ua:"Imparfait — тло, опис, незавершена дія; passé composé — разова завершена подія.",fr:"Imparfait : contexte, action non terminée ; passé composé : action ponctuelle terminée."},
blocks:[
{t:'rule',h:{ua:"Imparfait — тло",fr:"L'imparfait : le contexte"},p:{ua:"Для **обстановки** історії (погода, люди, місця, почуття) і для **дії в процесі**, яка ще не закінчилася.",fr:"Pour décrire le **contexte** (temps, personnes, lieux, sentiments) et une **action non terminée**."},
ex:[["Il ==faisait== beau, j'==étais== content…","Була гарна погода, я був задоволений…"],["Je ==marchais==.","Я йшов (саме в процесі)."]]},
{t:'rule',h:{ua:"Passé composé — подія",fr:"Le passé composé : l'événement"},p:{ua:"Для **разової завершеної дії** — того, що сталося.",fr:"Pour une **action ponctuelle terminée**."},
ex:[["J'==ai décidé==. / J'==ai entendu==.","Я вирішив. / Я почув."]]},
{t:'rule',h:{ua:"Разом у розповіді",fr:"Les deux dans un récit"},p:{ua:"В одній історії часи поєднуються: imparfait — довга дія-фон, passé composé — подія, що її перериває.",fr:"Dans un récit, on utilise les deux selon les actions."},
ex:[["Je ==marchais== dans la rue quand, tout à coup, j'==ai entendu== une femme appeler.","Я йшов вулицею, коли раптом почув, як жінка гукає."],["Je ==dormais== quand tu ==as appelé==.","Я спав, коли ти подзвонив."]]},
{t:'note',p:{ua:"**Підказка для українців:** imparfait ≈ недоконаний вид у значенні «робив, бувало, тривало»; passé composé ≈ доконаний «зробив». Слова-сигнали: *souvent, tous les jours, d'habitude* → imparfait; *soudain, tout à coup, hier à 8 h* → passé composé.",fr:"**Indices :** *souvent, tous les jours, d'habitude* → imparfait ; *soudain, tout à coup* → passé composé."}}
],see:[29,27,28]});

L.push({n:31,s:'temps',page:130,forms:"vous habiterez, tu seras, j'irai, je ferai",
title:{ua:"Futur simple",fr:"Le futur simple"},
short:{ua:"Інфінітив + -ai, -as, -a, -ons, -ez, -ont; неправильні основи: ser-, aur-, ir-, fer-…",fr:"Infinitif + -ai, -as, -a, -ons, -ez, -ont ; radicaux irréguliers."},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Для **планів**, **прогнозів** і **розкладу** на майбутнє. У розмові його часто заміняє futur proche.",fr:"Pour des **projets**, des **prévisions** ou une **programmation**. À l'oral, souvent remplacé par le futur proche."},
ex:[["Dans cinq ans, je ==ferai== le tour du monde.","Через п'ять років я об'їду світ (план)."],["Tu ==seras== très heureux. = Tu vas être heureux.","Ти будеш дуже щасливим (прогноз)."],["Est-ce que j'==aurai== des enfants ?","Чи будуть у мене діти?"]]},
{t:'rule',h:{ua:"Утворення",fr:"La conjugaison"},p:{ua:"**Інфінітив** + **-ai, -as, -a, -ons, -ez, -ont** (закінчення = avoir у теперішньому).",fr:"**Infinitif** + **-ai, -as, -a, -ons, -ez, -ont**."},ex:[]},
{t:'conj',verbs:[
{inf:"habiter",f:["j'habiterai","tu habiteras","il / elle / on habitera","nous habiterons","vous habiterez","ils / elles habiteront"]},
{inf:"se marier",f:["je me marierai","tu te marieras","il / elle / on se mariera","nous nous marierons","vous vous marierez","ils / elles se marieront"]}]},
{t:'note',p:{ua:"**Вимова:** *e* всередині не вимовляється: *j'habiterai* → [ʒabitʁe].",fr:"**Prononciation :** *j'habiterai* se prononce *j'habit'rai*."}},
{t:'rule',h:{ua:"Особливі дієслова",fr:"Verbes particuliers"},p:{ua:"Дієслова на **-re** втрачають кінцеве *e*. *acheter, lever, geler, peser* → *è*. *-ayer* — два варіанти; *-oyer, -uyer* → *i*.",fr:"Les verbes en **-re** perdent le *e* final. *acheter, lever, peser* → *è*. *-ayer* : deux orthographes. *-oyer, -uyer* → *i*."},
ex:[["prendre → je ==prendr==ai · acheter → j'==achèter==ai","візьму · куплю"],["payer → je ==paier==ai / ==payer==ai · nettoyer → je ==nettoier==ai","заплачу · приберу"]]},
{t:'table',h:{ua:"Неправильні основи",fr:"Les principaux verbes irréguliers"},head:{ua:["інфінітив","futur"],fr:["infinitif","futur"]},
rows:[["avoir / être","**j'aurai** / **je serai**"],["aller / faire","**j'irai** / **je ferai**"],["venir / voir","**je viendrai** / **je verrai**"],["pouvoir / savoir / vouloir","**je pourrai** / **je saurai** / **je voudrai**"],["recevoir","**je recevrai**"],["pleuvoir / falloir","**il pleuvra** / **il faudra**"]]}
],see:[26,33]});

L.push({n:32,s:'modes',page:134,forms:"prends, allons-y, écoutez-la, ne m'attendez pas",
title:{ua:"Наказовий спосіб",fr:"L'impératif"},
short:{ua:"Три форми (tu, nous, vous), як у теперішньому часі; у -er немає -s; займенники після дієслова.",fr:"Trois personnes (tu, nous, vous) ; pas de -s pour -er ; place des pronoms."},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Для **інструкції, поради або наказу**. Наказ часто зі знаком оклику.",fr:"Pour donner une **instruction**, un **conseil** ou un **ordre**."},
ex:[["==Prends== ton bonnet ! / ==Écoutez==-la bien ! / ==Soyez== gentils !","Візьми шапку! / Слухайте її уважно! / Будьте чемними!"]]},
{t:'rule',h:{ua:"Утворення",fr:"La conjugaison"},p:{ua:"Лише **3 особи**: *tu, nous, vous* — без займенника-підмета. Форми як у теперішньому часі.",fr:"Seulement **3 personnes** : *tu, nous, vous*. Mêmes formes qu'au présent."},ex:[]},
{t:'conj',verbs:[
{inf:"prendre",f:["prends","prenons","prenez"]},
{inf:"finir",f:["finis","finissons","finissez"]},
{inf:"écouter",f:["écoute","écoutons","écoutez"]},
{inf:"se dépêcher",f:["dépêche-toi","dépêchons-nous","dépêchez-vous"]}]},
{t:'note',p:{ua:"**Пастка:** у дієсловах на **-er** і в *aller* форма *tu* **без -s**: *==Écoute== !, ==Va== !* (а не *écoutes*).",fr:"**Attention :** verbes en **-er** et *aller* : pas de *-s* : *Écoute ! Va !*"}},
{t:'rule',h:{ua:"Заперечення",fr:"L'impératif négatif"},p:{ua:"",fr:""},ex:[["==Ne== prends ==pas== · ==Ne== finissez ==pas== · ==Ne te== dépêche ==pas==","не бери · не закінчуйте · не поспішай"]]},
{t:'table',h:{ua:"Винятки",fr:"Les exceptions"},head:{ua:["інфінітив","tu / nous / vous"],fr:["infinitif","tu / nous / vous"]},
rows:[["être","**sois, soyons, soyez**"],["avoir","**aie, ayons, ayez**"],["savoir","**sache, sachons, sachez**"],["vouloir","**veuillez**"]]},
{t:'rule',h:{ua:"Місце займенників",fr:"Les pronoms compléments"},p:{ua:"У **ствердженні** — після дієслова через дефіс. У **запереченні** — перед дієсловом.",fr:"Après le verbe (avec un tiret) à l'impératif affirmatif ; avant le verbe à l'impératif négatif."},
ex:[["Écoutez-==la== ! / Allons-==y== ! / Vas-==y== ! / Achètes-==en== !","Послухайте її! / Ходімо! / Давай! / Купи трохи!"],["Ne ==les== oublie pas ! / Ne ==m'==attendez pas ! / N'==y== va pas !","Не забудь їх! / Не чекайте мене! / Не йди туди!"]]},
{t:'note',p:{ua:"Перед **en** та **y** у дієсловах на -er повертається **-s**: *Va → ==Vas==-y, Achète → ==Achètes==-en*.",fr:"On ajoute un **s** aux verbes en -er devant *en* et *y* : *Vas-y, Achètes-en*."}}
],see:[20,21]});
L.push({n:33,s:'modes',page:138,forms:"je voudrais, vous aimeriez, tu pourrais, tu devrais",
title:{ua:"Умовний спосіб (conditionnel présent)",fr:"Le conditionnel présent"},
short:{ua:"Ввічливе прохання, порада, пропозиція, бажання. Основа futur + закінчення imparfait.",fr:"Demande polie, conseil, proposition, souhait. Base du futur + terminaisons de l'imparfait."},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Щоб **ввічливо попросити**, **дати пораду**, **запропонувати** або висловити **бажання** — як українське «б».",fr:"Pour **demander poliment**, **donner un conseil**, faire une **proposition** ou exprimer un **souhait**."},
ex:[["Nous ==voudrions== des informations.","Ми хотіли б отримати інформацію (ввічливе прохання)."],["Tu ==pourrais== prendre l'option italien.","Ти міг би взяти італійську (пропозиція)."],["Mes parents ==aimeraient== que je fasse du chinois.","Батьки хотіли б, щоб я вчив китайську (бажання)."],["Tu ==devrais== faire un bac L.","Тобі варто було б піти на гуманітарний профіль (порада)."]]},
{t:'rule',h:{ua:"Утворення",fr:"La conjugaison"},p:{ua:"**Основа futur simple** + **закінчення imparfait** (-ais, -ais, -ait, -ions, -iez, -aient).",fr:"**Futur simple** + terminaisons de l'**imparfait** (-ais, -ais, -ait, -ions, -iez, -aient)."},ex:[]},
{t:'conj',verbs:[
{inf:"souhaiter — futur",f:["je souhaiterai","tu souhaiteras","il souhaitera","nous souhaiterons","vous souhaiterez","ils souhaiteront"]},
{inf:"imparfait",f:["je souhaitais","tu souhaitais","il souhaitait","nous souhaitions","vous souhaitiez","ils souhaitaient"]},
{inf:"conditionnel",f:["je souhaiterais","tu souhaiterais","il / elle / on souhaiterait","nous souhaiterions","vous souhaiteriez","ils / elles souhaiteraient"]}]},
{t:'note',p:{ua:"**Вимова:** у дієсловах на -er *e* не вимовляють: *je souhaiterais* → *je souhait'rais*. *je voudrai* (futur) і *je voudrais* (conditionnel) звучать майже однаково — розрізняйте на письмі.",fr:"**Prononciation :** *je souhaiterais* se prononce *je souhait'rais*."}},
{t:'rule',h:{ua:"Особливі дієслова",fr:"Verbes particuliers"},p:{ua:"Ті самі основи, що й у futur simple.",fr:"Mêmes radicaux qu'au futur simple."},
ex:[["prendre → je ==prendr==ais · acheter → j'==achèter==ais · payer → je ==paier==ais","взяв би · купив би · заплатив би"],["pouvoir → je ==pourr==ais · vouloir → je ==voudr==ais · nettoyer → je ==nettoier==ais","міг би · хотів би · прибрав би"],["être → je ==ser==ais · avoir → j'==aur==ais · aller → j'==ir==ais · faire → je ==fer==ais","був би · мав би · пішов би · зробив би"]]}
],see:[31,23]});

L.push({n:34,s:'modes',page:142,forms:"que tu prennes, qu'on parte, que je fasse",
title:{ua:"Subjonctif présent",fr:"Le subjonctif présent"},
short:{ua:"Після бажання, волі, обов'язку: il faut que, je veux que… Основа від ils / nous.",fr:"Après le souhait, la volonté, l'obligation : il faut que, je veux que…"},
blocks:[
{t:'rule',h:{ua:"Коли вживати",fr:"L'emploi"},p:{ua:"Після дієслів **бажання, волі, обов'язку** + **que**: *je veux que, je voudrais que, je souhaite que, je préfère que, j'aimerais que, il faut que, il faudrait que…*",fr:"Après des verbes de **souhait**, de **volonté** ou d'**obligation** : *je veux que, je voudrais que, je souhaite que, je préfère que, j'aimerais que, il faut que…*"},
ex:[["Il faut que vous ==buviez== beaucoup d'eau.","Вам треба пити багато води."],["Je voudrais que tu ==prennes== une part de tarte.","Я б хотів, щоб ти взяв шматок пирога."]]},
{t:'note',p:{ua:"**Не після впевненості:** *je pense que, je crois que, je suis certain que, j'espère que* → звичайний indicatif: *J'espère qu'il ==vient==.*",fr:"**Attention :** *je pense que, je suis certain que, j'espère que* → indicatif."}},
{t:'rule',h:{ua:"Утворення",fr:"La conjugaison"},p:{ua:"**je, tu, il, ils:** беремо *ils* теперішнього часу, відкидаємо *-ent* і додаємо **-e, -es, -e, -ent**. **nous, vous:** беремо *nous* теперішнього, відкидаємо *-ons* і додаємо **-ions, -iez** (як imparfait).",fr:"**je, tu, il, ils :** base de *ils* au présent + **-e, -es, -e, -ent**. **nous, vous :** base de *nous* + **-ions, -iez**."},
ex:[["ils ==prévienn==ent → que je ==prévienn==e, qu'ils ==prévienn==ent","вони попереджають → щоб я попередив"],["nous ==préven==ons → que nous ==préven==ions, que vous ==préven==iez","ми попереджаємо → щоб ми попередили"]]},
{t:'conj',verbs:[
{inf:"aider",f:["que j'aide","que tu aides","qu'il / elle / on‿aide","que nous‿aidions","que vous‿aidiez","qu'ils / elles‿aident"]},
{inf:"finir",f:["que je finisse","que tu finisses","qu'il / elle / on finisse","que nous finissions","que vous finissiez","qu'ils / elles finissent"]},
{inf:"prévenir",f:["que je prévienne","que tu préviennes","qu'il / elle / on prévienne","que nous prévenions","que vous préveniez","qu'ils / elles préviennent"]}]},
{t:'table',h:{ua:"Неправильні дієслова",fr:"Les verbes irréguliers"},head:{ua:["інфінітив","que je…, que nous…"],fr:["infinitif","que je…, que nous…"]},
rows:[["avoir","**que j'aie**, que nous ayons"],["être","**que je sois**, que nous soyons"],["faire","**que je fasse**, que nous fassions"],["aller","**que j'aille**, que nous allions"],["savoir","**que je sache**, que nous sachions"],["pouvoir","**que je puisse**, que nous puissions"],["vouloir","**que je veuille**, que nous voulions"]]}
],see:[33,23]});

L.push({n:35,s:'prep',page:146,forms:"à, de, au, en, aux, du, des, à la, de la",
title:{ua:"Прийменники місця",fr:"Les prépositions de lieu"},
short:{ua:"Місто: à / de. Країна: en / au / aux і de / du / des. Інші місця: au, à la, du, de la…",fr:"Villes : à / de. Pays : en, au, aux / de, du, des. Autres lieux."},
blocks:[
{t:'rule',h:{ua:"Міста",fr:"Devant les noms de villes"},p:{ua:"**Звідки** (*venir, arriver, sortir, être originaire de*) → **de**. **Куди** або **де** (*être, habiter, aller, vivre, étudier, travailler*) → **à**.",fr:"**Provenance** → **de**. **Destination** ou **lieu où l'on est** → **à**."},
ex:[["Je viens ==de== Porto. / Elle vient ==d'==Istanbul.","Я з Порту. / Вона зі Стамбула."],["Je suis né ==à== Tokyo. / J'habite ==à== Moscou.","Я народився в Токіо. / Я живу в Москві."]]},
{t:'table',h:{ua:"Країни",fr:"Devant les noms de pays"},head:{ua:["країна","куди / де","звідки"],fr:["pays","destination / lieu","provenance"]},
rows:[[{ua:"ч. р. — *le Chili, le Danemark*",fr:"masculin — *le Chili, le Danemark*"},"**au** — *Je pars ==au== Chili.*","**du** — *Je rentre ==du== Danemark.*"],[{ua:"ж. р. — *la France, la Bolivie*",fr:"féminin — *la France, la Bolivie*"},"**en** — *Je suis ==en== Bolivie.*","**de / d'** — *Je viens ==de== France. Il arrive ==d'==Écosse.*"],[{ua:"на голосну — *l'Irak*",fr:"voyelle — *l'Irak*"},"**en** — *Ils sont nés ==en== Irak.*","**d'** — *Je reviens ==d'==Irak.*"],[{ua:"множина — *les États-Unis*",fr:"pluriel — *les États-Unis*"},"**aux** — *Elle habite ==aux== États-Unis.*","**des** — *Il revient ==des== Pays-Bas.*"]]},
{t:'note',p:{ua:"**Рід країни:** на **-e** зазвичай жіночого роду (*la France, la Chine, l'Ukraine → en Ukraine*). Винятки — чоловічого: *le Mexique, le Cambodge, le Mozambique, le Zimbabwe, le Belize*.",fr:"Les pays en **-e** sont féminins, sauf *le Mexique, le Cambodge, le Mozambique, le Zimbabwe, le Belize*."}},
{t:'rule',h:{ua:"Інші місця",fr:"Devant les autres noms de lieux"},p:{ua:"**Звідки** → **du, de la, de l', des**. **Куди / де** → **au, à la, à l', aux** (злиті артиклі).",fr:"**Provenance** → **du, de la, des**. **Destination / lieu** → **au, à la, aux**."},
ex:[["Je rentre ==du== théâtre. / Je reviens ==de la== gare. / Ils viennent ==de l'==hôtel.","Я повертаюся з театру / з вокзалу / з готелю."],["Nous allons ==au== cinéma. / Je vais ==à la== mer. / Ils partent ==à l'==aéroport. / Elle va ==aux== toilettes.","Ми йдемо в кіно / на море / в аеропорт / в туалет."]]}
],see:[7,36]});

L.push({n:36,s:'prep',page:150,forms:"regarder, penser à, oublier de, aider à, conseiller à… de",
title:{ua:"Дієслова й прийменники",fr:"Verbes et prépositions"},
short:{ua:"Пряме керування, à або de перед додатком чи інфінітивом.",fr:"Construction directe, avec à ou avec de, devant un nom ou un infinitif."},
blocks:[
{t:'rule',h:{ua:"Пряме керування (COD)",fr:"Complément direct (COD)"},p:{ua:"Дієслово + хтось / щось без прийменника: *acheter, adorer, aimer, chercher, connaître, écouter, regarder, attendre…*",fr:"Verbe + quelqu'un / quelque chose : *acheter, adorer, aimer, chercher, connaître, écouter…*"},
ex:[["J'adore ==Birgül==. / J'écoute ==la radio==.","Я обожнюю Біргюль. / Я слухаю радіо."]]},
{t:'rule',h:{ua:"З à",fr:"Avec à"},p:{ua:"*parler à, participer à, penser à, répondre à, ressembler à, téléphoner à, tenir à…*",fr:"*parler à, participer à, penser à, répondre à, ressembler à, téléphoner à, tenir à…*"},
ex:[["Tu as pensé ==à== beaucoup de monde. / Je téléphone ==aux== amis de Sonia.","Ти подумав про багатьох. / Я дзвоню друзям Соні."]]},
{t:'rule',h:{ua:"З de",fr:"Avec de"},p:{ua:"*avoir besoin de, discuter de, jouer de, manquer de, parler de, se souvenir de, s'occuper de…*",fr:"*avoir besoin de, discuter de, jouer de, manquer de, parler de, se souvenir de, s'occuper de…*"},
ex:[["Elle s'occupait ==de== moi. / Adrienne se souvient ==des== enfants. / Il joue ==du== piano.","Вона доглядала мене. / Адрієнна пам'ятає дітей. / Він грає на піаніно."]]},
{t:'rule',h:{ua:"Два додатки: щось à комусь",fr:"Deux compléments : quelque chose à quelqu'un"},p:{ua:"*acheter, demander, envoyer, offrir, donner… quelque chose à quelqu'un*",fr:"*acheter, demander, envoyer, offrir… quelque chose à quelqu'un*"},
ex:[["J'offre ==un cadeau== ==à== Sonia.","Я дарую подарунок Соні."]]},
{t:'note',p:{ua:"**Не забувайте злиття:** *de + le = du, de + les = des, à + le = au, à + les = aux*: *Je m'occupe ==du== problème. Tu as pensé ==au== cadeau ?*",fr:"**Attention à la contraction :** *du, des, au, aux*."}},
{t:'rule',h:{ua:"+ інфінітив без прийменника",fr:"+ infinitif, construction directe"},p:{ua:"*aller, venir, descendre, entendre, voir, aimer, détester, préférer, devoir, espérer, faire, laisser, penser, pouvoir, vouloir, savoir, souhaiter…*",fr:"*aller, venir, entendre, voir, aimer, détester, préférer, devoir, espérer, faire, laisser, pouvoir, vouloir, savoir, souhaiter…*"},
ex:[["Ils viendront ==passer== quelques jours. / Tu veux ==regarder== la liste ?","Вони приїдуть на кілька днів. / Хочеш подивитися список?"]]},
{t:'rule',h:{ua:"+ à + інфінітив",fr:"+ à + infinitif"},p:{ua:"*arriver à, apprendre à, aider à, s'amuser à, chercher à, commencer à…*",fr:"*arriver à, apprendre à, aider à, s'amuser à, chercher à, commencer à…*"},
ex:[["Tu vas arriver ==à préparer== la fête.","Тобі вдасться підготувати свято."],["Emma va m'aider ==à== tout organiser.","Емма допоможе мені все організувати (COD + à + інф.)."]]},
{t:'rule',h:{ua:"+ de + інфінітив",fr:"+ de + infinitif"},p:{ua:"*accepter de, avoir besoin de, choisir de, continuer de, décider de, se dépêcher de, essayer de, s'excuser de, oublier de, promettre de…*",fr:"*accepter de, avoir besoin de, choisir de, décider de, essayer de, oublier de, promettre de…*"},
ex:[["Je promets ==de refaire== la liste. / J'ai oublié ==de mettre== son nom ?","Обіцяю переробити список. / Я забув вписати його ім'я?"],["Je remercie Sonia ==d'organiser== cette fête.","Дякую Соні за організацію свята (COD + de + інф.)."],["Je conseille à Sonia ==de refaire== sa liste.","Раджу Соні переробити список (à + особа + de + інф.)."]]}
],see:[18,19,35]});
L.push({n:37,s:'adv',page:154,forms:"très, assez, beaucoup, bien, mal, trop, souvent, jamais",
title:{ua:"Значення і місце прислівників",fr:"Le sens et la place des adverbes"},
short:{ua:"très vs beaucoup; прислівник після дієслова, перед прикметником, перед participe passé.",fr:"très ou beaucoup ; place après le verbe, avant l'adjectif, avant le participe."},
blocks:[
{t:'rule',h:{ua:"Що таке прислівник",fr:"Définition"},p:{ua:"Незмінне слово, яке уточнює **дієслово, прикметник** або **інший прислівник**.",fr:"Un mot invariable qui modifie un verbe, un adjectif ou un autre adverbe."},
ex:[["Vous dormez ==bien== ? / Je me sens ==très== fatiguée. / Je travaille ==beaucoup trop==.","Ви добре спите? / Я дуже втомлена. / Я працюю аж занадто багато."]]},
{t:'table',h:{ua:"Значення",fr:"Le sens"},head:{ua:["тип","приклади"],fr:["type","exemples"]},
rows:[[{ua:"спосіб",fr:"la manière"},"*vraiment, bien, mal, vite…*"],[{ua:"час",fr:"le temps"},"*hier, aujourd'hui, demain, tôt, tard…*"],[{ua:"частота",fr:"la fréquence"},"*toujours, souvent, jamais…*"],[{ua:"міра, кількість",fr:"l'intensité, la quantité"},"*très, beaucoup, trop, peu, un peu, assez…*"],[{ua:"місце",fr:"le lieu"},"*près, loin, ici, là…*"]]},
{t:'rule',h:{ua:"très чи beaucoup",fr:"très ou beaucoup"},p:{ua:"**très** — перед **прикметником або прислівником**. **beaucoup** — з **дієсловом** (або прислівником).",fr:"**très** modifie un adjectif ou un adverbe ; **beaucoup** modifie un verbe ou un adverbe."},
ex:[["Je me sens ==très== fatiguée. / Vous travaillez ==beaucoup==.","Я дуже втомлена. / Ви багато працюєте."],["J'ai ==très== soif.","Я дуже хочу пити (très з avoir faim / soif / mal / peur, faire attention)."]]},
{t:'note',p:{ua:"**Без très:** зі словами, що вже означають «дуже»: *excellent, magnifique, horrible, délicieux, superbe, affreux*. *Ce tableau est magnifique* (не *très magnifique*).",fr:"Jamais *très* avec *excellent, magnifique, horrible, délicieux, superbe, affreux*."}},
{t:'note',p:{ua:"**trop** — «занадто», з негативним наслідком: *Elle est ==trop== sérieuse, elle ne sort jamais.* (Не плутати з українським «дуже».)",fr:"**trop** entraîne une conséquence négative : *Elle est trop sérieuse, elle ne sort jamais.*"}},
{t:'rule',h:{ua:"Місце",fr:"La place"},p:{ua:"**Перед** прикметником / прислівником; **після** відмінюваного дієслова.",fr:"**Devant** un adjectif ou un adverbe ; **après** un verbe conjugué."},
ex:[["Nous regardons un ==très== bon film. / Elle est ==vraiment très== contente.","Ми дивимося дуже хороший фільм. / Вона справді дуже задоволена."],["Je voyage ==souvent==. / Il ne voyage ==jamais==.","Я часто подорожую. / Він ніколи не подорожує."]]},
{t:'note',p:{ua:"**У складних формах** (passé composé, futur proche, passé récent) прислівники міри, кількості, частоти і способу стоять **перед дієприкметником або інфінітивом**: *J'ai ==trop== mangé ! Il n'a pas ==assez== étudié. Tu vas ==toujours== te lever à 8 h ? On vient de ==bien== s'amuser !*",fr:"Au passé composé, futur proche et passé récent : avant le participe ou l'infinitif : *J'ai trop mangé !*"}}
],see:[38,11]});

L.push({n:38,s:'adv',page:158,forms:"plus, moins, aussi… que, meilleur, mieux",
title:{ua:"Порівняння",fr:"Les comparatifs"},
short:{ua:"plus / moins / aussi + прикметник або прислівник + que; bon → meilleur, bien → mieux.",fr:"plus, moins, aussi + adjectif / adverbe + que ; meilleur, mieux."},
blocks:[
{t:'rule',h:{ua:"Загальне правило",fr:"En général"},p:{ua:"**plus** (більш), **moins** (менш), **aussi** (так само) + прикметник або прислівник. З ким порівнюємо — після **que**.",fr:"**plus, moins, aussi** + adjectif ou adverbe. Le complément est introduit par **que**."},ex:[]},
{t:'table',h:{ua:"Схема",fr:"Tableau"},head:{ua:["","з прикметником","з прислівником"],fr:["","adjectifs","adverbes"]},
rows:[["**+**","*Il est ==plus== cher ==que== l'autre.*","*Il va ==plus== vite.*"],["**−**","*Il est ==moins== joli.*","*Il fonctionne ==moins== rapidement.*"],["**=**","*Il est ==aussi== beau ==que== le noir.*","*Il marche ==aussi== bien.*"]]},
{t:'table',h:{ua:"Особливі випадки: bon і bien",fr:"Cas particuliers : bon et bien"},head:{ua:["","bon (прикметник)","bien (прислівник)"],fr:["","l'adjectif bon","l'adverbe bien"]},
rows:[["**+**","**meilleur** — *C'est un ==meilleur== ordinateur.*","**mieux** — *Il travaillera ==mieux==.*"],["**−**","*moins bon*","*moins bien*"],["**=**","*aussi bon*","*aussi bien*"]]},
{t:'note',p:{ua:"**Пастка:** не *plus bon* і не *plus bien*. *meilleur* — прикметник і узгоджується: *elle est meilleur==e==, ils sont meilleur==s==, elles sont meilleur==es==*. *mieux* — незмінний.",fr:"**Attention :** jamais *plus bon / plus bien*. *meilleur* s'accorde : *elle est meilleure*."}}
],see:[37,11]});

L.push({n:39,s:'phr',page:162,forms:"ne… pas, ne… plus, ne… rien, ne… personne, ne… jamais",
title:{ua:"Заперечення",fr:"La négation"},
short:{ua:"ne… pas / plus / rien / personne / jamais і їхнє місце в реченні.",fr:"ne… pas, plus, rien, personne, jamais et leur place."},
blocks:[
{t:'rule',h:{ua:"Види заперечення",fr:"L'emploi"},p:{ua:"",fr:""},
ex:[["Je ==ne== sais ==pas==.","ne… pas — просте заперечення: я не знаю."],["Je ==n'==ai ==plus== d'argent.","ne… plus — «більше не, вже не» (ситуація змінилася)."],["Je ==n'==ai ==rien==.","ne… rien — «нічого» (заперечення quelque chose)."],["Je ==ne== connais ==personne==.","ne… personne — «нікого» (заперечення quelqu'un)."],["Je ==n'==ai ==jamais== eu ce problème avant.","ne… jamais — «ніколи» (заперечення toujours)."]]},
{t:'note',p:{ua:"**Артиклі змінюються:** *Ils ont deux enfants → Ils n'ont pas ==d'==enfants. Il y a du pain → Il n'y a plus ==de== pain. Tu bois du café ? → Tu ne bois jamais ==de== café ?*",fr:"**Attention :** on change les déterminants : *Ils n'ont pas d'enfants.*"}},
{t:'note',p:{ua:"**Одне заперечення:** у французькій «нічого не знаю» — *je ne sais rien*, без *pas*. Не кажуть *je ne sais pas rien*.",fr:"Pas de *pas* avec *rien, personne, jamais, plus*."}},
{t:'rule',h:{ua:"Місце: pas, plus, rien, jamais",fr:"Place de pas, plus, rien, jamais"},p:{ua:"**ne** — завжди перед дієсловом або допоміжним. **pas / plus / rien / jamais** — після допоміжного в passé composé; після відмінюваного дієслова перед інфінітивом (futur proche, passé récent); після дієслова в інших часах.",fr:"**ne** avant le verbe ou l'auxiliaire. **pas, plus, rien, jamais** : après l'auxiliaire au passé composé ; après le verbe conjugué, avant l'infinitif ; après le verbe aux autres temps."},
ex:[["Je n'ai ==jamais== eu ce problème.","passé composé: після допоміжного."],["Je ne vais ==pas== partir.","futur proche: перед інфінітивом."],["Je ne sais ==pas==. / Ne vous inquiétez ==pas== !","інші часи й способи: після дієслова."]]},
{t:'rule',h:{ua:"Місце: personne",fr:"Place de personne"},p:{ua:"**personne** стоїть **після дієприкметника** в passé composé і **після інфінітива**.",fr:"**personne** se place après le participe passé et après l'infinitif."},
ex:[["Je n'ai vu ==personne==.","Я нікого не бачив."],["Je ne vais voir ==personne==.","Я ні з ким не побачуся."],["Je ne connais ==personne==.","Я нікого не знаю."]]}
],see:[6,40]});

L.push({n:40,s:'phr',page:166,forms:"est-ce que, qu'est-ce que, qui est-ce qui, pourrais-je",
title:{ua:"Типи питальних речень",fr:"L'interrogation : types de questions"},
short:{ua:"est-ce que, інверсія, інтонація; qu'est-ce que / qui est-ce qui; si замість oui.",fr:"est-ce que, inversion, intonation ; qu'est-ce que, qui est-ce qui ; si."},
blocks:[
{t:'table',h:{ua:"Відповідь oui / non / si",fr:"Réponse oui, non ou si"},head:{ua:["спосіб","схема","приклад"],fr:["type","structure","exemple"]},
rows:[[{ua:"**est-ce que** (переважно усно)",fr:"**est-ce que** (à l'oral surtout)"},"est-ce que + sujet + verbe ?","*==Est-ce que== vous avez du thé ?*"],[{ua:"**інверсія** (переважно письмово)",fr:"**inversion** (à l'écrit surtout)"},"verbe + sujet ?","*==Pourrais-je== avoir un verre ?*"],[{ua:"**лише інтонація** (розмовне)",fr:"**intonation montante** (familier)"},"sujet + verbe ?","*Tu pourras m'aider ?*"]]},
{t:'note',p:{ua:"**si** — «так» у відповідь на **заперечне** питання: *Tu n'aimes pas le cinéma ? — ==Si==, j'adore ça !*",fr:"**si** répond oui à une question négative : *Tu n'aimes pas le cinéma ? — Si !*"}},
{t:'note',p:{ua:"**Інверсія:** якщо дієслово закінчується на голосну, вставляємо **-t-**: *Va-==t==-il venir ?* Не *Peux-je ?*, а ==*Puis-je*== *sortir ?* У складних часах підмет після допоміжного: *As-tu vu ce film ? Allez-vous venir ?* Перед голосною *est-ce qu'*: *Est-ce qu'elle aime la danse ?*",fr:"**Inversion :** *-t-* entre deux voyelles : *Va-t-il venir ?* ; *Puis-je ?* ; *As-tu vu ce film ?*"}},
{t:'table',h:{ua:"Відповідь — не oui / non",fr:"Réponse autre que oui / non"},head:{ua:["","річ (що?)","людина (хто?)"],fr:["","une chose","une personne"]},
rows:[[{ua:"додаток",fr:"COD"},"**qu'est-ce que** + sujet + verbe — *==Qu'est-ce que== je vous sers ?*","**qui est-ce que** + sujet + verbe — *==Qui est-ce que== tu vois ?*"],[{ua:"підмет",fr:"sujet"},"**qu'est-ce qui** + verbe — *==Qu'est-ce qui== se passe ?*","**qui est-ce qui** + verbe — *==Qui est-ce qui== vient ?*"]]},
{t:'note',p:{ua:"**Підказка:** перше слово — *що / хто* (*que* / *qui*), останнє — роль у реченні: *…que* = додаток (далі свій підмет), *…qui* = підмет (далі одразу дієслово).",fr:"**Astuce :** *…que* = COD (sujet ensuite) ; *…qui* = sujet (verbe ensuite)."}},
{t:'note',p:{ua:"**Вимова:** при інверсії кінцеве *-d* звучить як [t]: *Prend‿on un parapluie ?* Підвищуйте голос наприкінці питання.",fr:"**Prononciation :** *-d* se prononce *t* : *Prend‿on un parapluie ?*"}}
],see:[41,42]});
L.push({n:41,s:'phr',page:170,forms:"qui ? quand ? où ? quoi ? comment ? pourquoi ? combien ?",
title:{ua:"Питальні слова",fr:"Les pronoms interrogatifs"},
short:{ua:"qui, que / quoi, où, quand, comment, pourquoi, combien — у трьох типах питань.",fr:"qui, que / quoi, où, quand, comment, pourquoi, combien dans les trois types de questions."},
blocks:[
{t:'table',h:{ua:"Три способи поставити питання",fr:"Trois façons de poser la question"},head:{ua:["з est-ce que (усно)","з інверсією (письмово)","інтонація (розмовне)"],fr:["avec est-ce que (oral)","avec inversion (écrit)","intonation montante (familier)"]},
rows:[["*==Qui== est-ce que tu vois ?*","*==Qui== vois-tu ?*","*Tu vois ==qui== ?*"],["*==Qu'==est-ce que vous faites ?*","*==Que== faites-vous ?*","*Vous faites ==quoi== ?*"],["*==Où== est-ce que vous allez ?*","*==Où== allez-vous ?*","*Vous allez ==où== ?*"],["*==Quand== est-ce que vous partez ?*","*==Quand== partez-vous ?*","*Vous partez ==quand== ?*"],["*==Comment== est-ce qu'ils s'appellent ?*","*==Comment== s'appellent-ils ?*","*Ils s'appellent ==comment== ?*"],["*==Pourquoi== est-ce que vous restez ici ?*","*==Pourquoi== restez-vous ici ?*","*Vous restez ici ==pourquoi== ?*"],["*==Combien== est-ce qu'elle en a ?*","*==Combien== en a-t-elle ?*","*Elle en a ==combien== ?*"],["*==Combien de temps== est-ce que vous partez ?*","*==Combien de temps== partez-vous ?*","*Vous partez ==combien de temps== ?*"]]},
{t:'note',p:{ua:"**que → quoi:** у кінці речення (розмовна інтонація) *que* стає **quoi**: *Vous faites quoi ?*",fr:"**que** devient **quoi** en fin de phrase : *Vous faites quoi ?*"}},
{t:'rule',h:{ua:"З прийменником",fr:"Avec une préposition"},p:{ua:"До питальних слів можна додати прийменник: *à qui, avec quoi, d'où, depuis quand…*",fr:"On peut ajouter ces pronoms à d'autres mots : *à qui, avec quoi, d'où, depuis quand…*"},
ex:[["==Avec qui== est-ce que vous partez ?","З ким ви їдете?"],["==Depuis quand== est-ce qu'elle est malade ?","Відколи вона хворіє?"]]}
],see:[40,42]});

L.push({n:42,s:'phr',page:174,forms:"quel, quelle, quels, quelles, lequel, laquelle, lesquels, lesquelles",
title:{ua:"quel і lequel",fr:"quel, quelle, lequel, laquelle"},
short:{ua:"quel + іменник («який?»); lequel — замість quel + іменник («котрий?»).",fr:"quel + nom (adjectif) ; lequel remplace quel + nom (pronom)."},
blocks:[
{t:'rule',h:{ua:"quel — прикметник",fr:"quel : adjectif"},p:{ua:"**quel** стоїть з іменником і узгоджується з ним у роді й числі: «який? яка? які?»",fr:"**quel** accompagne un nom et s'accorde en genre et en nombre."},
ex:[["==Quel== est votre niveau ?","Який у вас рівень?"],["==Quelle== ville préférez-vous ?","Яке місто вам більше подобається?"],["==Quels== documents dois-je remplir ?","Які документи мені заповнити?"],["==Quelles== sont vos disponibilités ?","Коли ви вільні?"]]},
{t:'rule',h:{ua:"lequel — займенник",fr:"lequel : pronom"},p:{ua:"**lequel** замінює *quel + іменник*, щоб не повторювати його: «котрий? котра?»",fr:"**lequel** remplace *quel* + nom et s'accorde de la même façon."},
ex:[["==Lequel== préférez-vous ? (= Quel cours ?)","Котрий вам більше подобається? (курс)"],["Tu prends ==laquelle== ? (= Quelle robe ?)","Котру ти береш? (сукню)"],["==Lesquels== sont les meilleurs ? (= Quels stylos ?)","Котрі найкращі? (ручки)"],["==Lesquelles== est-ce que vous regardez ? (= Quelles photos ?)","Котрі ви дивитеся? (фото)"]]},
{t:'table',h:{ua:"Форми",fr:"Formes"},head:{ua:["","ч. р. одн.","ж. р. одн.","ч. р. мн.","ж. р. мн."],fr:["","masc. sing.","fém. sing.","masc. plur.","fém. plur."]},
rows:[[{ua:"прикметник",fr:"adjectif"},"**quel**","**quelle**","**quels**","**quelles**"],[{ua:"займенник",fr:"pronom"},"**lequel**","**laquelle**","**lesquels**","**lesquelles**"]]},
{t:'note',p:{ua:"**Оклик:** *quel* також виражає здивування: *==Quelle== belle fille !* — Яка гарна дівчина!",fr:"*quel(s), quelle(s)* peuvent être exclamatifs : *Quelle belle fille !*"}},
{t:'note',p:{ua:"**З прийменником** — злиття: *à + lequel = ==auquel==, à + lesquels = auxquels*; *de + lequel = ==duquel==, de + lesquels = desquels*. *À quelle heure pouvez-vous venir ? Dans lequel avez-vous vu cet homme ?*",fr:"*à + lequel = auquel, de + lequel = duquel, à + lesquels = auxquels, de + lesquels = desquels.*"}}
],see:[40,41]});

L.push({n:43,s:'cplx',page:178,forms:"il dit que, il demande si, où, ce que, ce qui, de + infinitif",
title:{ua:"Непряма мова",fr:"Le discours indirect"},
short:{ua:"que / si / où / ce que / ce qui / de + інфінітив; зміна займенників.",fr:"que, si, où, ce que, ce qui, de + infinitif ; changer les pronoms."},
blocks:[
{t:'rule',h:{ua:"Розповідні речення → que",fr:"Phrases déclaratives → que"},p:{ua:"Після *dire, annoncer, expliquer, déclarer, répondre, ajouter…* пишемо **que**. Змінюємо підмети, присвійні слова й займенники.",fr:"Après *dire, annoncer, expliquer, déclarer, répondre…* on écrit **que**. On change les sujets, les possessifs et les pronoms."},
ex:[["« Je suis content de passer Noël en France. » → Il dit ==qu'==il est content de passer Noël en France.","Він каже, що радий провести Різдво у Франції."],["« Je suis content de te voir. » → Il dit qu'il est content de ==me== voir.","Він каже, що радий мене бачити."]]},
{t:'rule',h:{ua:"Питання",fr:"Phrases interrogatives"},p:{ua:"Після *demander, vouloir savoir, aimer savoir…*",fr:"Après *demander, vouloir savoir, aimer savoir…*"},
ex:[["« Où est-ce que je peux trouver des cadeaux ? » → Il me demande ==où== il peut trouver des cadeaux.","питальне слово (où, quand, comment…) лишається."],["« Est-ce qu'on offre des cadeaux ? » → Il demande ==si== on offre des cadeaux.","est-ce que → si («чи»)."],["« Qu'est-ce qu'on fait à Noël ? » → Il me demande ==ce qu'==on fait à Noël.","qu'est-ce que → ce que."],["« Qu'est-ce qui se passe le 25 décembre ? » → Il aimerait savoir ==ce qui== se passe.","qu'est-ce qui → ce qui."]]},
{t:'note',p:{ua:"**si → s'** перед *il, ils*: *Je veux savoir ==s'==il vient ce soir.* Для **людини** завжди **qui**: *Qui est-ce qui vient ? → Elle veut savoir ==qui== vient.*",fr:"**si → s'** devant *il, ils*. Pour les personnes : **qui** : *Elle veut savoir qui vient.*"}},
{t:'rule',h:{ua:"Наказ → de + інфінітив",fr:"Impératif → de + infinitif"},p:{ua:"Після *dire, souhaiter, conseiller, ordonner…* ставимо **de** + інфінітив, підмет не повторюємо.",fr:"Après *dire, souhaiter, conseiller, ordonner…* : **de** + infinitif."},
ex:[["« Passe un joyeux Noël ! » → Il me souhaite ==de passer== un joyeux Noël.","Він бажає мені щасливого Різдва."],["« Ne t'inquiète pas ! » → Il me dit ==de ne pas m'inquiéter==.","Він каже мені не хвилюватися."]]}
],see:[40,41]});

L.push({n:44,s:'cplx',page:182,forms:"parce que, grâce à, à cause de, donc, alors, pour, mais, par contre",
title:{ua:"Причина, наслідок, мета, протиставлення",fr:"Cause, conséquence, but, opposition"},
short:{ua:"parce que, grâce à / à cause de; donc, alors; pour + інфінітив; mais, par contre.",fr:"parce que, grâce à, à cause de ; donc, alors ; pour + infinitif ; mais, par contre."},
blocks:[
{t:'rule',h:{ua:"Причина",fr:"La cause"},p:{ua:"**parce que / qu'** + підмет + дієслово — будь-яка причина. **grâce à** — позитивна («завдяки»). **à cause de / d'** — негативна («через»).",fr:"**parce que** + sujet + verbe. **grâce à** (cause positive) ; **à cause de** (cause négative) + nom ou pronom."},
ex:[["Je suis joyeux ==parce que== je pars en Tanzanie.","Я радий, бо їду до Танзанії."],["J'ai réussi ==grâce au== professeur. / ==grâce à== toi.","Я склав завдяки викладачу / завдяки тобі."],["Il reste en France ==à cause d'==un problème. / Je suis tombé ==à cause de== lui.","Він лишається у Франції через проблему. / Я впав через нього."]]},
{t:'rule',h:{ua:"Наслідок",fr:"La conséquence"},p:{ua:"**donc** або **alors** — «отже, тому, тож».",fr:"**donc** ou **alors**."},
ex:[["==Donc==, tu pars avec lui ? / Tu pars ==donc== avec lui ?","Отже, ти їдеш з ним?"],["Il en garde un très bon souvenir, ==alors== j'ai envie d'y aller.","Він дуже добре це згадує, тож я теж хочу поїхати."]]},
{t:'note',p:{ua:"У passé composé *donc* і *alors* можна ставити між допоміжним і дієприкметником: *Il est ==donc== allé tout seul au cinéma.*",fr:"Au passé composé : *Il est donc allé tout seul au cinéma.*"}},
{t:'rule',h:{ua:"Мета",fr:"Le but"},p:{ua:"**pour** + інфінітив — «щоб, для того щоб».",fr:"**pour** + infinitif."},ex:[["Tu y vas ==pour faire== du tourisme ?","Ти їдеш туди, щоб подивитися місто?"]]},
{t:'rule',h:{ua:"Протиставлення",fr:"L'opposition"},p:{ua:"**mais** (але) або **par contre** (натомість, зате).",fr:"**mais** ou **par contre**."},ex:[["Il reste en France cette année, ==mais== il y retournera. / ==Par contre==, moi, j'irai en Chine.","Цього року він у Франції, але він повернеться туди. / А от я поїду до Китаю."]]},
{t:'note',p:{ua:"**qu'** і **d'** — перед голосною або німим h: *parce ==qu'==il, à cause ==d'==un problème*. Злиття: *grâce ==au== professeur, à cause ==du== travail*.",fr:"**qu', d'** devant une voyelle ; contraction *au, du*."}}
],see:[45,7]});

L.push({n:45,s:'cplx',page:186,forms:"si tu veux, s'il y a, si tu es disponible, viens",
title:{ua:"Умова з si",fr:"La condition avec si"},
short:{ua:"si + présent → futur, présent або імператив. Ніколи не future після si.",fr:"si + présent → futur, présent ou impératif."},
blocks:[
{t:'rule',h:{ua:"Майбутнє, дія можлива",fr:"Futur, action possible"},p:{ua:"**Si + présent** + **futur simple** або **futur proche**.",fr:"**Si + présent** + **futur simple** ou **futur proche**."},
ex:[["==Si tu veux==, on ==mangera== ensemble avant le concert.","Якщо хочеш, повечеряємо разом до концерту."],["==S'il y a== beaucoup de monde, il ==va faire== très chaud dans la salle.","Якщо буде багато людей, у залі буде дуже спекотно."]]},
{t:'rule',h:{ua:"Загальна істина або негайна дія",fr:"Généralité ou action immédiate"},p:{ua:"**Si + présent** + **présent**.",fr:"**Si + présent** + **présent**."},
ex:[["==Si vous avez== moins de 25 ans, vous ==avez== 10 % de réduction.","Якщо вам менше 25 років, у вас знижка 10 %."],["==Si tu veux==, je ==peux== venir maintenant.","Якщо хочеш, я можу прийти зараз."]]},
{t:'rule',h:{ua:"Наказ, порада, інструкція",fr:"Ordre, conseil, instruction"},p:{ua:"**Si + présent** + **impératif**.",fr:"**Si + présent** + **impératif**."},
ex:[["==Si tu es== disponible, ==viens== avec nous !","Якщо ти вільний, ходи з нами!"]]},
{t:'note',p:{ua:"**Пастка:** після *si* (умова) **не буває futur**, хоча українською «якщо будеш»: *Si tu ==viens==* (а не *si tu viendras*).",fr:"**Attention :** jamais de futur après *si* : *Si tu viens…*"}},
{t:'note',p:{ua:"**si → s'** тільки перед *il, ils*: *Ils viendront ==s'==ils sont disponibles.* Перед *elle, on* — без скорочення: *si elle, si on*.",fr:"**Si** devient **s'** devant *il* et *ils* : *s'ils sont disponibles*."}}
],see:[31,32,21]});
