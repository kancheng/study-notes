const LANGS = {
 fr:{name:"Français",voice:"fr-FR"}, ja:{name:"日本語",voice:"ja-JP"},
 de:{name:"Deutsch",voice:"de-DE"}, zh:{name:"繁體中文",voice:"zh-TW"}, en:{name:"English",voice:"en-US"}
};
const sections = [
{
 id:"intro",
 title:{fr:"Des cultures, une histoire",ja:"多様な文化と歴史",de:"Kulturen und Geschichte",zh:"不同文化與歷史",en:"Cultures and history"},
 rows:[
 ["À Taïwan, il y a eu différentes cultures au fil du temps.","台湾には、時代によってさまざまな文化がありました。","たいわんには、じだいによってさまざまなぶんかがありました。","Taiwan ni wa, jidai ni yotte samazama na bunka ga arimashita.","In Taiwan gab es im Laufe der Zeit verschiedene Kulturen.","台灣在不同時期有不同的文化。","Taiwan has had different cultures over time."],
 ["Ces cultures ont laissé différents bâtiments.","それぞれの文化が、さまざまな建物を残しました。","それぞれのぶんかが、さまざまなたてものをのこしました。","Sorezore no bunka ga, samazama na tatemono o nokoshimashita.","Diese Kulturen haben verschiedene Gebäude hinterlassen.","這些文化留下了不同的建築。","These cultures left behind different buildings."],
 ["Aujourd’hui, je vous présente deux endroits à Taoyuan.","今日は、桃園の二つの場所を紹介します。","きょうは、とうえんのふたつのばしょをしょうかいします。","Kyō wa, Tōen no futatsu no basho o shōkai shimasu.","Heute stelle ich euch zwei Orte in Taoyuan vor.","今天我要介紹桃園的兩個地方。","Today, I will introduce two places in Taoyuan."]
 ]},
{
 id:"cafe", image:"images/cafe.jpg", credit:"AJ的旅行地圖", photoUrl:"https://ajtravel.tw/2020-05-22-2499/", source:"https://culture.tycg.gov.tw/News_Content.aspx?n=11168&s=1431282&sms=14598",
 title:{fr:"Un café dans une vieille maison",ja:"古い家のカフェ",de:"Ein Café in einem alten Haus",zh:"日式老屋咖啡廳",en:"A café in an old house"},
 place:"Come True Coffee · Taoyuan 77 Art Town", address:"No. 5, Lane 77, Zhongzheng Rd., Taoyuan District, Taoyuan City 330, Taiwan",
 map:"https://www.google.com/maps/search/?api=1&query=成真咖啡+桃園77藝文町+中正路77巷5號",
 rows:[
 ["D’abord, je vous recommande un café dans le centre de Taoyuan.","まず、桃園の中心部にあるカフェをおすすめします。","まず、とうえんのちゅうしんぶにあるカフェをおすすめします。","Mazu, Tōen no chūshinbu ni aru kafe o osusume shimasu.","Zuerst empfehle ich euch ein Café im Zentrum von Taoyuan.","首先，我推薦桃園市區的一間咖啡廳。","First, I recommend a café in downtown Taoyuan."],
 ["À l’époque japonaise, c’était un logement pour les policiers.","日本統治時代、ここは警察官の宿舎でした。","にほんとうちじだい、ここはけいさつかんのしゅくしゃでした。","Nihon tōchi jidai, koko wa keisatsukan no shukusha deshita.","Während der japanischen Herrschaft war es eine Unterkunft für Polizisten.","日治時期，這裡是警察的宿舍。","During Japanese rule, it was a residence for police officers."],
 ["Aujourd’hui, c’est un café dans une maison de style japonais.","今は、日本風の家を使ったカフェです。","いまは、にほんふうのいえをつかったカフェです。","Ima wa, Nihon-fū no ie o tsukatta kafe desu.","Heute ist es ein Café in einem Haus im japanischen Stil.","現在，它是日式老屋改成的咖啡廳。","Today, it is a café in a Japanese-style house."],
 ["C’est près de la gare de Taoyuan.","桃園駅の近くにあります。","とうえんえきのちかくにあります。","Tōen-eki no chikaku ni arimasu.","Es liegt in der Nähe des Bahnhofs von Taoyuan.","它就在桃園火車站附近。","It is near Taoyuan Railway Station."],
 ["Vous pouvez y boire un café et vous reposer.","そこでコーヒーを飲んで、休むことができます。","そこでコーヒーをのんで、やすむことができます。","Soko de kōhī o nonde, yasumu koto ga dekimasu.","Dort könnt ihr einen Kaffee trinken und euch ausruhen.","你們可以在那裡喝咖啡、休息一下。","You can drink coffee and take a break there."]
 ]},
{
 id:"shrine",image:"images/shrine.jpg",credit:"輕旅行",photoUrl:"https://travel.yam.com/article/129284",source:"https://tcmb.culture.tw/zh-tw/detail?id=113615&indexCode=Culture_Place",
 title:{fr:"Le sanctuaire des martyrs",ja:"桃園忠烈祠",de:"Die Märtyrergedenkstätte",zh:"桃園忠烈祠",en:"Taoyuan Martyrs’ Shrine"},
 place:"Taoyuan Martyrs’ Shrine",address:"No. 200, Sec. 3, Chenggong Rd., Taoyuan District, Taoyuan City 330, Taiwan",
 map:"https://www.google.com/maps/search/?api=1&query=桃園忠烈祠+成功路三段200號",
 rows:[
 ["Ensuite, je vous présente le sanctuaire des martyrs de Taoyuan.","次に、桃園忠烈祠を紹介します。","つぎに、とうえんちゅうれつしをしょうかいします。","Tsugi ni, Tōen Chūretsushi o shōkai shimasu.","Danach stelle ich euch die Märtyrergedenkstätte von Taoyuan vor.","接著，我介紹桃園忠烈祠。","Next, I will introduce Taoyuan Martyrs’ Shrine."],
 ["C’était un sanctuaire shinto japonais, construit en 1938.","ここは1938年に建てられた日本の神社でした。","ここはせんきゅうひゃくさんじゅうはちねんにたてられたにほんのじんじゃでした。","Koko wa sen kyūhyaku sanjūhachi-nen ni taterareta Nihon no jinja deshita.","Es war ein japanischer Shintō-Schrein, der 1938 gebaut wurde.","這裡原本是1938年建立的日本神社。","It was a Japanese Shinto shrine built in 1938."],
 ["Les bâtiments ont gardé leur style japonais.","建物は日本の様式を残しています。","たてものはにほんのようしきをのこしています。","Tatemono wa Nihon no yōshiki o nokoshite imasu.","Die Gebäude haben ihren japanischen Stil behalten.","建築保留了日式風格。","The buildings have kept their Japanese style."],
 ["Aujourd’hui, on y rend hommage aux soldats morts pendant la guerre contre le Japon en Chine.","現在は、中国での抗日戦争で亡くなった軍人を祭っています。","げんざいは、ちゅうごくでのこうにちせんそうでなくなったぐんじんをまつっています。","Genzai wa, Chūgoku de no kōnichi sensō de nakunatta gunjin o matsutte imasu.","Heute ehrt man dort Soldaten, die im Krieg gegen Japan in China gefallen sind.","現在，這裡祭祀在中國戰場對日作戰而犧牲的軍人。","Today, it honors soldiers who died fighting Japan in China."],
 ["On y honore aussi les soldats morts pendant la guerre civile chinoise.","中国の内戦で亡くなった軍人も祭っています。","ちゅうごくのないせんでなくなったぐんじんもまつっています。","Chūgoku no naisen de nakunatta gunjin mo matsutte imasu.","Dort ehrt man auch Soldaten, die im chinesischen Bürgerkrieg gefallen sind.","這裡也祭祀在中國內戰中犧牲的軍人。","It also honors soldiers who died in the Chinese Civil War."],
 ["On rend aussi hommage aux militaires et aux autres personnes de la région morts en service.","地元で殉職した軍人なども祭っています。","じもとでじゅんしょくしたぐんじんなどもまつっています。","Jimoto de junshoku shita gunjin nado mo matsutte imasu.","Man ehrt auch Angehörige des Militärs und andere Menschen aus der Region, die im Dienst gestorben sind.","也祭祀當地因公殉職的軍人等人士。","It also honors local military personnel and others who died in the line of duty."],
 ["C’est un lieu important pour l’histoire de Taïwan.","台湾の歴史にとって大切な場所です。","たいわんのれきしにとってたいせつなばしょです。","Taiwan no rekishi ni totte taisetsu na basho desu.","Es ist ein wichtiger Ort für die Geschichte Taiwans.","這是對台灣歷史很重要的地方。","It is an important place in Taiwan’s history."]
 ]},
{
 id:"fin",title:{fr:"Pour finir",ja:"最後に",de:"Zum Schluss",zh:"結語",en:"To finish"},rows:[
 ["Ces deux endroits racontent l’histoire de Taoyuan.","この二つの場所は桃園の歴史を伝えています。","このふたつのばしょはとうえんのれきしをつたえています。","Kono futatsu no basho wa Tōen no rekishi o tsutaete imasu.","Diese beiden Orte erzählen die Geschichte von Taoyuan.","這兩個地方訴說著桃園的歷史。","These two places tell the story of Taoyuan."],
 ["Merci de votre attention.","聞いてくださってありがとうございます。","きいてくださってありがとうございます。","Kiite kudasatte arigatō gozaimasu.","Danke für eure Aufmerksamkeit.","謝謝大家的聆聽。","Thank you for listening."]
 ]}
];
const titles={fr:"À la découverte de Taoyuan",ja:"桃園を巡る旅",de:"Taoyuan entdecken",zh:"探索桃園",en:"Discover Taoyuan"};
const subtitles={fr:"Deux lieux, une histoire · Français oral A1–A2",ja:"二つの場所、一つの歴史",de:"Zwei Orte, eine Geschichte",zh:"兩個地點，一段歷史",en:"Two places, one history"};
const rowText=(row,lang)=>row[{fr:0,ja:1,de:4,zh:5,en:6}[lang]];
