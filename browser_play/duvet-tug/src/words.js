const keys='title double cold sleep mine stir grip kick awake warm offer feet hands short letGo switch foot top win roll wake covered all tag best again save share ad demo close unavailable copied attach play back sound music se language adDone'.split(' ')
const lines={
 "ja": "布団、そっち取りすぎ！|川の字争奪戦|さむい…|すやぁ…|やだっ！|むにゃ…|ガシッ！|けりっ！|何すんだよ！|ぬくぬく…|布団を左に引こう|足元を左に引こう|肩の方を左に引こう|短く引いて離そう|今、離して！|左右から中央へ引こう|足元|肩|ふたりでぬくぬく|ひとりで太巻き|起こしちゃった！|確保|川の字もぬくぬく|#布団そっち取りすぎ #ブラウザゲーム|ベスト|もう一度|画像保存|Xに投稿|広告|お試し広告|閉じる|広告がありません|画像をXに貼り付けてね|保存した画像を添付してね|プレイはこちらから|通常に戻る|音量|音楽|効果音|言語|視聴後に1回プレイ",
 "en": "Stop hogging the blanket!|Three in a bed|Brrr…|Zzz…|Mine!|Huh…?|Got it!|Kick!|What the…?!|So cozy…|Pull the quilt left|Pull left at the feet|Pull left at the top|Short tug, then let go|Let go now!|Pull toward the middle|Feet|Top|Cozy for two!|Human burrito!|Wide awake!|Covered|Three snug sleepers!|#BlanketThief #BrowserGame|Best|Retry|Save image|Post on X|Ad|Test ad|Close|No ad available|Paste the image on X|Attach the saved image|Play here|Normal mode|Audio|Music|Sounds|Language|Watch to play once",
 "ko": "이불 좀 그만 뺏어!|셋이서 이불 쟁탈전|추워…|쿨쿨…|내 거야!|으음…|덥석!|뻥!|뭐 하는 거야!|따뜻해…|이불을 왼쪽으로 당겨요|발쪽을 왼쪽으로 당겨요|어깨 쪽을 왼쪽으로 당겨요|살짝 당겼다가 놓아요|지금 놓아요!|양쪽에서 가운데로 당겨요|발쪽|어깨|둘이서 따뜻하게!|이불 김밥 완성!|깨워 버렸다!|덮은 비율|셋이서 따뜻하게!|#이불쟁탈전 #웹게임|최고|다시 하기|이미지 저장|X에 게시|광고|테스트 광고|닫기|광고가 없어요|X에 이미지를 붙여 넣으세요|저장한 이미지를 첨부하세요|플레이|일반 모드|음량|음악|효과음|언어|시청 후 1회 플레이",
 "zh": "别抢我的被子！|三人抢被子|好冷…|呼呼…|我的！|嗯…|抓住了！|踢！|干嘛呀！|好暖…|把被子往左拉|拉脚边，往左|拉肩边，往左|轻拉就松手|快松手！|从两边拉到中间|脚边|肩边|两人都暖了|卷成春卷了！|把人吵醒了！|盖住|三人都暖了！|#抢被子 #网页游戏|最佳|再来一次|保存图片|分享到 X|广告|模拟广告|关闭|暂无广告|请在 X 粘贴图片|请附上已保存的图片|开始玩|普通模式|音量|音乐|音效|语言|看完可玩一次",
 "fr": "Rends la couette !|Trois au lit|Grrr…|Zzz…|À moi !|Hein ?|Hop !|Boum !|Ça va pas ?|Bien au chaud…|Tire à gauche|Tire en bas à gauche|Tire en haut à gauche|Tire un peu et lâche|Lâche vite !|Ramène au centre|Pieds|Haut|Au chaud à deux !|Enroulé comme un wrap !|Réveil brutal !|Couvert|Au chaud à trois !|#LaCouette #JeuWeb|Record|Rejouer|Enregistrer|Publier sur X|Pub|Pub de test|Fermer|Pub indisponible|Colle l’image sur X|Joins l’image enregistrée|Jouer|Mode normal|Son|Musique|Effets|Langue|Regarde pour un essai",
 "it": "Dammi la coperta!|In tre a letto|Brr…|Zzz…|Mia!|Eh? |Presa!|Calcio!|Che fai?!|Che caldo…|Tira a sinistra|Tira in basso a sinistra|Tira in alto a sinistra|Tira poco e lascia|Lascia ora!|Tira verso il centro|Piedi|Alto|Al caldo in due!|Un involtino!|L’hai svegliato!|Coperto|Al caldo in tre!|#LaCoperta #GiocoWeb|Record|Riprova|Salva foto|Posta su X|Spot|Spot di prova|Chiudi|Spot non disponibile|Incolla la foto su X|Allega la foto salvata|Gioca|Normale|Audio|Musica|Effetti|Lingua|Guarda per un turno",
 "de": "Gib die Decke her!|Drei im Bett|Brr…|Zzz…|Meine!|Hä…?|Meins!|Tritt!|Was soll das?!|So warm…|Nach links ziehen|Unten nach links|Oben nach links|Kurz ziehen und lösen|Loslassen!|Zur Mitte ziehen|Unten|Oben|Beide warm!|Eingerollt!|Aufgeweckt!|Bedeckt|Alle drei warm!|#Deckenklau #Browserspiel|Rekord|Nochmal|Bild sichern|Auf X posten|Werbung|Testwerbung|Schließen|Keine Werbung verfügbar|Bild auf X einfügen|Bild anhängen|Spielen|Normal|Ton|Musik|Effekte|Sprache|Ansehen für eine Runde",
 "es": "¡Suelta la manta!|Tres en la cama|Brr…|Zzz…|¡Mía!|¿Eh?|¡Ajá!|¡Pum!|¿Qué haces?|Qué calor…|Tira a la izquierda|Tira abajo a la izquierda|Tira arriba a la izquierda|Tira un poco y suelta|¡Suelta ya!|Tira hacia el centro|Pies|Arriba|¡Calor para dos!|¡Un burrito!|¡Lo despertaste!|Cubierto|¡Calor para tres!|#LaManta #JuegoWeb|Récord|Reintentar|Guardar foto|Publicar en X|Anuncio|Anuncio de prueba|Cerrar|Sin anuncios|Pega la foto en X|Adjunta la foto guardada|Jugar|Normal|Sonido|Música|Efectos|Idioma|Mira para jugar una vez",
 "pt": "Me dá a coberta!|Três na cama|Brr…|Zzz…|Minha!|Hein?|Peguei!|Chute!|O que foi?!|Que quentinho…|Puxe para a esquerda|Puxe a parte de baixo ←|Puxe a parte de cima ←|Puxe um pouco e solte|Solte agora!|Puxe para o centro|Pés|Topo|Calor para dois!|Virou um rolinho!|Você o acordou!|Coberto|Calor para três!|#ACoberta #JogoWeb|Recorde|Repetir|Salvar foto|Postar no X|Anúncio|Anúncio de teste|Fechar|Sem anúncio|Cole a foto no X|Anexe a foto salva|Jogar|Normal|Som|Música|Efeitos|Idioma|Assista e jogue uma vez",
 "ru": "Отдай одеяло!|Трое в постели|Брр…|Хр-р…|Моё!|А?..|Схватил!|Пинок!|Ты чего?!|Тепло…|Тяни одеяло влево|Тяни у ног влево|Тяни у плеч влево|Чуть потяни и отпусти|Отпусти!|Тяни к середине|Ноги|Верх|Тепло вдвоём!|Вот так рулет!|Ты его разбудил!|Укрыто|Тепло втроём!|#Одеяло #ВебИгра|Рекорд|Ещё раз|Сохранить|Пост в X|Реклама|Тест рекламы|Закрыть|Нет рекламы|Вставь фото в X|Прикрепи фото|Играть|Обычный|Звук|Музыка|Эффекты|Язык|Посмотри и сыграй раз",
 "tr": "Yorganı bırak!|Yatakta üç kişi|Brr…|Zzz…|Benim!|Ne…?|Tuttum!|Tekme!|Ne oldu?!|Sıcacık…|Yorganı sola çek|Alttan sola çek|Üstten sola çek|Biraz çek ve bırak|Şimdi bırak!|Ortaya doğru çek|Ayak|Üst|İkiniz de sıcaksınız!|Dürüm oldu!|Uyandırdın!|Örtü|Üçünüz de sıcaksınız!|#Yorgan #WebOyunu|Rekor|Tekrar|Görseli kaydet|X’te paylaş|Reklam|Test reklamı|Kapat|Reklam yok|Görseli X’e yapıştır|Görseli ekle|Oyna|Normal|Ses|Müzik|Efektler|Dil|İzle ve bir kez oyna"
}
export const words=Object.fromEntries(Object.entries(lines).map(([l,line])=>{
 const a=line.split('|').map(t=>t.trim())
 if(a.length!==keys.length||a.some(v=>!v))throw Error('Missing translation '+l)
 return [l,Object.fromEntries(keys.map((k,i)=>[k,a[i]]))]
}))
const reactions={
 ja:['少し戻して！','重いって！','手数'],en:['Ease back!','Too heavy!','Tugs'],ko:['살짝 돌려놔!','무거워!','당긴 횟수'],zh:['往回松一点！','好重啊！','次数'],
 fr:['Recule un peu !','Trop lourd !','Coups'],it:['Torna indietro!','Che peso!','Mosse'],de:['Etwas zurück!','Zu schwer!','Züge'],es:['¡Afloja!','¡Qué peso!','Tirones'],pt:['Volte um pouco!','Que peso!','Puxões'],ru:['Чуть назад!','Тяжело!','Ходы'],tr:['Biraz geri!','Çok ağır!','Hamle']
}
for(const [k,[easeOff,crush,moves]] of Object.entries(reactions))Object.assign(words[k],{easeOff,crush,moves})
const pulls={
 ja:['肩は短く引こう','足元は長めに引こう','もう少し長く引こう'],
 en:['Short tug at the top','Long tug at the feet','Pull a little farther'],
 ko:['어깨 쪽은 짧게 당겨요','발쪽은 길게 당겨요','조금 더 당겨요'],
 zh:['肩边轻轻一拉','脚边拉长一点','再拉远一点'],
 fr:['Tire un peu en haut','Tire plus loin en bas','Tire un peu plus loin'],
 it:['Tira poco in alto','Tira di più in basso','Tira ancora un po’'],
 de:['Oben kurz ziehen','Unten weiter ziehen','Noch etwas weiter'],
 es:['Tirón corto arriba','Tirón largo abajo','Tira un poco más'],
 pt:['Puxe pouco em cima','Puxe mais embaixo','Puxe um pouco mais'],
 ru:['Сверху тяни чуть-чуть','Внизу тяни подальше','Тяни ещё немного'],
 tr:['Üstten az çek','Alttan daha çok çek','Biraz daha çek']
}
for(const [k,[gentle,firm,more]] of Object.entries(pulls))Object.assign(words[k],{gentle,firm,more})
