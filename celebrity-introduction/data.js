// Each row: German, Traditional Chinese, English, French, Japanese, kana, Hepburn.
const topics = [
['姓名','Wie heißt er?','他叫什麼名字？','What is his name?','Comment s’appelle-t-il ?','彼の名前は何ですか。','かれのなまえはなんですか。','Kare no namae wa nan desu ka.'],
['年齡','Wie alt ist er?','他幾歲？','How old is he?','Quel âge a-t-il ?','彼は何歳ですか。','かれはなんさいですか。','Kare wa nan-sai desu ka.'],
['來源','Woher kommt er?','他來自哪裡？','Where is he from?','D’où vient-il ?','彼はどこの出身ですか。','かれはどこのしゅっしんですか。','Kare wa doko no shusshin desu ka.'],
['出生地','Wo ist er geboren?','他在哪裡出生？','Where was he born?','Où est-il né ?','彼はどこで生まれましたか。','かれはどこでうまれましたか。','Kare wa doko de umaremashita ka.'],
['居住地','Wo wohnt er?','他住在哪裡？','Where does he live?','Où habite-t-il ?','彼はどこに住んでいますか。','かれはどこにすんでいますか。','Kare wa doko ni sunde imasu ka.'],
['語言','Welche Sprachen spricht er?','他會說哪些語言？','What languages does he speak?','Quelles langues parle-t-il ?','彼は何語を話しますか。','かれはなにごをはなしますか。','Kare wa nanigo o hanashimasu ka.'],
['職業','Was ist er von Beruf?','他的職業是什麼？','What is his profession?','Quel est son métier ?','彼の職業は何ですか。','かれのしょくぎょうはなんですか。','Kare no shokugyō wa nan desu ka.'],
['電影','In welchem Film spielt er mit?','他出演哪部電影？','Which film does he appear in?','Dans quel film joue-t-il ?','彼はどの映画に出演していますか。','かれはどのえいがにしゅつえんしていますか。','Kare wa dono eiga ni shutsuen shite imasu ka.'],
['角色','Welche Rolle spielt er?','他飾演什麼角色？','What role does he play?','Quel rôle joue-t-il ?','彼は何の役を演じていますか。','かれはなんのやくをえんじていますか。','Kare wa nan no yaku o enjite imasu ka.'],
['電影類型','Was für ein Film ist das?','這是什麼類型的電影？','What kind of film is it?','Quel genre de film est-ce ?','どんな映画ですか。','どんなえいがですか。','Donna eiga desu ka.']];
const actors=[{id:'waltz',name:'Christoph Waltz',sub:'克里斯多夫・華茲',image:'assets/waltz.jpg',note:'居住地依 2024 年報導，現況未確認；國籍及語言非排他性清單。',source:'https://www.filmportal.de/en/person/christoph-waltz_f302973c4bb8170be03053d50b374978',photo:'https://www.rottentomatoes.com/celebrity/christoph_waltz/pictures',film:'https://www.netflix.com/tudum/articles/frankenstein-cast-guide',rows:[
['Er heißt Christoph Waltz.','他叫克里斯多夫・華茲。','His name is Christoph Waltz.','Il s’appelle Christoph Waltz.','彼の名前はクリストフ・ヴァルツです。','かれのなまえはクリストフ・ヴァルツです。','Kare no namae wa Kurisutofu Varutsu desu.'],
['Er ist 70 Jahre alt.','他70歲。','He is 70 years old.','Il a 70 ans.','彼は70歳です。','かれはななじゅっさいです。','Kare wa nanajussai desu.'],
['Er kommt aus Österreich.','他來自奧地利。','He is from Austria.','Il vient d’Autriche.','彼はオーストリア出身です。','かれはオーストリアしゅっしんです。','Kare wa Ōsutoria shusshin desu.'],
['Er ist in Wien geboren.','他出生於維也納。','He was born in Vienna.','Il est né à Vienne.','彼はウィーンで生まれました。','かれはウィーンでうまれました。','Kare wa Wīn de umaremashita.'],
['2024 wohnte er in Los Angeles.','依2024年報導，他住在洛杉磯。','In 2024, he lived in Los Angeles.','En 2024, il habitait à Los Angeles.','2024年にはロサンゼルスに住んでいました。','にせんにじゅうよねんにはロサンゼルスにすんでいました。','Nisen nijūyo-nen ni wa Rosanzerusu ni sunde imashita.'],
['Er spricht Deutsch, Englisch und Französisch.','他會說德語、英語和法語。','He speaks German, English and French.','Il parle allemand, anglais et français.','彼はドイツ語、英語、フランス語を話します。','かれはドイツご、えいご、フランスごをはなします。','Kare wa Doitsugo, eigo, Furansugo o hanashimasu.'],
['Er ist Schauspieler.','他是演員。','He is an actor.','Il est acteur.','彼は俳優です。','かれははいゆうです。','Kare wa haiyū desu.'],
['Er spielt im Film Frankenstein mit.','他出演電影《科學怪人》。','He appears in Frankenstein.','Il joue dans le film Frankenstein.','彼は映画『フランケンシュタイン』に出演しています。','かれはえいが「フランケンシュタイン」にしゅつえんしています。','Kare wa eiga “Furankenshutain” ni shutsuen shite imasu.'],
['Er spielt Harlander.','他飾演哈蘭德。','He plays Harlander.','Il joue le rôle de Harlander.','彼はハーランダー役を演じています。','かれはハーランダーやくをえんじています。','Kare wa Hārandā yaku o enjite imasu.'],
['Das ist ein Horrorfilm.','這是一部恐怖電影。','It is a horror film.','C’est un film d’horreur.','ホラー映画です。','ホラーえいがです。','Horā eiga desu.'] ]},
{id:'sakai',name:'Masato Sakai',sub:'堺雅人',image:'assets/sakai.jpg',note:'居住地依 2023 年報導，現況未確認。出生地神戶，官方出身地宮崎；中文能力程度未確認。',source:'https://sakai-masato.com/profile.html',photo:'https://sakai-masato.com/img/masatosakai-profile.jpg',film:'https://hirabanotsuki.jp/index.html',rows:[
['Er heißt Masato Sakai.','他叫堺雅人。','His name is Masato Sakai.','Il s’appelle Masato Sakai.','彼の名前は堺雅人です。','かれのなまえはさかいまさとです。','Kare no namae wa Sakai Masato desu.'],
['Er ist 53 Jahre alt.','他53歲。','He is 53 years old.','Il a 53 ans.','彼は53歳です。','かれはごじゅうさんさいです。','Kare wa gojūsansai desu.'],
['Er kommt aus Japan.','他來自日本。','He is from Japan.','Il vient du Japon.','彼は日本出身です。','かれはにほんしゅっしんです。','Kare wa Nihon shusshin desu.'],
['Er ist in Kobe geboren.','他出生於神戶。','He was born in Kobe.','Il est né à Kobe.','彼は神戸で生まれました。','かれはこうべでうまれました。','Kare wa Kōbe de umaremashita.'],
['2023 wohnte er in Tokio.','依2023年報導，他住在東京。','In 2023, he lived in Tokyo.','En 2023, il habitait à Tokyo.','2023年には東京に住んでいました。','にせんにじゅうさんねんにはとうきょうにすんでいました。','Nisen nijūsan-nen ni wa Tōkyō ni sunde imashita.'],
['Er spricht Japanisch und Chinesisch.','他會說日語和中文。','He speaks Japanese and Chinese.','Il parle japonais et chinois.','彼は日本語と中国語を話します。','かれはにほんごとちゅうごくごをはなします。','Kare wa Nihongo to Chūgokugo o hanashimasu.'],
['Er ist Schauspieler.','他是演員。','He is an actor.','Il est acteur.','彼は俳優です。','かれははいゆうです。','Kare wa haiyū desu.'],
['Er spielt im Film Hiraba no Tsuki mit.','他出演電影《平場之月》。','He appears in Hiraba no Tsuki.','Il joue dans le film Hiraba no Tsuki.','彼は映画『平場の月』に出演しています。','かれはえいが「ひらばのつき」にしゅつえんしています。','Kare wa eiga “Hiraba no Tsuki” ni shutsuen shite imasu.'],
['Er spielt Kensho Aoto.','他飾演青砥健將。','He plays Kensho Aoto.','Il joue le rôle de Kensho Aoto.','彼は青砥健将役を演じています。','かれはあおとけんしょうやくをえんじています。','Kare wa Aoto Kenshō yaku o enjite imasu.'],
['Das ist eine Liebesgeschichte.','這是一個愛情故事。','It is a love story.','C’est une histoire d’amour.','恋愛物語です。','れんあいものがたりです。','Ren’ai monogatari desu.'] ]}];
