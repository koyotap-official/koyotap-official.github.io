export const languages={ja:'日本語',en:'English',ko:'한국어',zh:'简体中文',fr:'Français',it:'Italiano',de:'Deutsch',es:'Español',tr:'Türkçe',pt:'Português',ru:'Русский'};

const fields=["title","gold","hint","goldHint","retry","normal","round","perfect","near","crooked","hook","open","small","terms","save"];
const game={
  "ja": "先生、コンパス使った？|消える金のチョーク|指でまんまるに描こう！|線が消えるよ。覚えて一周！|もう一度|通常に戻る|丸さ|お見事、花まる！|惜しい、あと少し！|ここがでこぼこ！|あっ、行きすぎ！|もう少しでつながる！|もっと大きく！|最後まで見て1回挑戦|円をシェア",
  "en": "Chalk Circle|Fading Gold Chalk|Draw a circle by hand!|Remember where you began!|Try again|Normal mode|Roundness|A+! Beautiful!|So close!|A little wobbly!|Went too far!|Close the gap!|Go bigger!|Watch to the end for 1 try|Share your circle",
  "ko": "선생님, 컴퍼스 썼어요?|사라지는 금빛 분필|손가락으로 동그랗게 그려 봐요!|선이 사라져요. 시작점을 기억해요!|다시 그리기|일반 모드|원형도|참 잘했어요!|조금만 더!|여기가 울퉁불퉁!|앗, 지나쳤어요!|끝을 이어 봐요!|더 크게 그려요!|끝까지 보면 한 번 도전할 수 있어요|내 원 공유하기",
  "zh": "徒手画圆|隐形金粉笔|用手指画个圆吧！|线会消失，记住起点！|再画一次|普通模式|圆度|太棒了！|差一点！|这里歪了！|画过头了！|就快连上了！|再画大一点！|看完可挑战一次|分享我的圆",
  "fr": "Cercle à la craie|Craie dorée invisible|Trace un cercle à main levée !|Retiens le départ, le trait s’efface !|Rejouer|Mode normal|Rondeur|Bravo !|Presque !|Une bosse ici !|Trop loin !|Ferme le cercle !|Plus grand !|Vidéo entière pour 1 essai|Partager mon cercle",
  "it": "Cerchio a mano libera|Gesso d’oro invisibile|Disegna un cerchio a mano!|La linea svanisce. Ricorda l’inizio!|Riprova|Modo normale|Rotondità|Ottimo!|Quasi!|Un po’ storto!|Troppo avanti!|Chiudi il cerchio!|Più grande!|Guarda fino in fondo per 1 prova|Condividi il cerchio",
  "de": "Kreidekreis|Goldene Zauberkreide|Zeichne frei Hand einen Kreis!|Merk dir den Start!|Nochmal|Normalmodus|Rundheit|Sehr gut!|Fast!|Hier wackelt’s!|Zu weit!|Schließ den Kreis!|Größer!|Ganz ansehen für 1 Versuch|Kreis teilen",
  "es": "Círculo de tiza|Tiza dorada invisible|¡Dibuja un círculo a mano!|¡Recuerda dónde empezaste!|Repetir|Modo normal|Redondez|¡Excelente!|¡Casi!|¡Un bultito!|¡Te pasaste!|¡Cierra el círculo!|¡Más grande!|Ve el anuncio entero para 1 intento|Comparte tu círculo",
  "tr": "Tebeşir çemberi|Silinen altın tebeşir|Elinle bir çember çiz!|Çizgi siliniyor. Başlangıcı hatırla!|Yeniden|Normal mod|Yuvarlaklık|Harika!|Neredeyse!|Burada eğrilik var!|Fazla gittin!|Çemberi kapat!|Daha büyük!|Sonuna kadar izle, 1 kez dene|Çemberi paylaş",
  "pt": "Círculo de giz|Giz dourado que some|Faça um círculo à mão livre!|O traço some. Lembre onde começou!|De novo|Modo normal|Redondeza|Excelente!|Quase!|Uma ondinha!|Passou do ponto!|Feche o círculo!|Maior!|Assista até o fim para 1 tentativa|Compartilhe o círculo",
  "ru": "Круг мелом|Тающий мелок|Нарисуй круг от руки!|Линия исчезает. Запомни начало!|Ещё раз|Обычный режим|Округлость|Отлично!|Почти!|Тут неровно!|Перебор!|Замкни круг!|Крупнее!|Весь ролик = 1 игра|Поделиться кругом"
};
const actions='replay send png making ready error ad none closed wait audio close'.split(' ');
const common={
 ja:'再生|保存・共有|画像を保存|動画を作成中…|動画を保存|動画を作れませんでした。画像を保存できます|広告|今は広告がありません|視聴を中断しました|広告を準備中…|効果音|閉じる',
 en:'Replay|Save & share|Save image|Creating video…|Save video|Video unavailable. You can still save the image.|Ad|No ad available|Ad closed early|Loading ad…|Sound|Close',
 ko:'다시 보기|저장 및 공유|이미지 저장|영상 만드는 중…|영상 저장|영상을 만들 수 없어요. 이미지를 저장해 주세요.|광고|광고가 없어요|시청을 중단했어요|광고 준비 중…|효과음|닫기',
 zh:'回放|保存和分享|保存图片|制作中…|保存视频|视频制作失败，仍可保存图片|广告|暂无广告|广告已关闭|广告加载中…|音效|关闭',
 fr:'Revoir|Partager|Enregistrer l’image|Création…|Enregistrer la vidéo|Vidéo indisponible. Garde l’image.|Pub|Aucune pub|Pub fermée|Chargement…|Son|Fermer',
 it:'Rivedi|Condividi|Salva foto|Creazione…|Salva video|Video non disponibile. Salva la foto.|Pubbl.|Video assente|Video chiuso|Caricamento…|Suono|Chiudi',
 de:'Ansehen|Teilen|Bild sichern|Video entsteht…|Video sichern|Video fehlt. Speichere das Bild.|Werbung|Keine Werbung|Geschlossen|Lädt…|Ton|Schließen',
 es:'Ver de nuevo|Compartir|Guardar imagen|Creando…|Guardar vídeo|Sin vídeo. Guarda la imagen.|Anuncio|Sin anuncio|Anuncio cerrado|Cargando…|Sonido|Cerrar',
 tr:'İzle|Paylaş|Resmi kaydet|Hazırlanıyor…|Videoyu kaydet|Video yok. Resmi kaydet.|Reklam|Reklam yok|Kapatıldı|Yükleniyor…|Ses|Kapat',
 pt:'Rever|Compartilhar|Salvar foto|Criando…|Salvar vídeo|Sem vídeo. Salve a foto.|Anúncio|Sem anúncio|Anúncio fechado|Carregando…|Som|Fechar',
 ru:'Повтор|Поделиться|Сохранить фото|Подготовка…|Сохранить видео|Видео недоступно. Сохрани фото.|Реклама|Нет рекламы|Закрыто|Загрузка…|Звук|Закрыть'
};
const sharing={
 ja:['動画で共有','画像で共有','動画を保存してから送れます。','保存してから送れます。','書き出せませんでした。もう一度お試しください。'],
 en:['Share video','Share image','Save the video to send it.','Save the file to send it.','Export failed. Please try again.'],
 ko:['영상 공유','이미지 공유','영상을 저장한 후 보내세요.','파일을 저장한 후 보내세요.','저장에 실패했어요. 다시 시도해 주세요.'],
 zh:['分享视频','分享图片','请先保存视频再发送。','请先保存文件再发送。','导出失败，请重试。'],
 fr:['Partager la vidéo','Partager l’image','Enregistrez la vidéo pour l’envoyer.','Enregistrez le fichier pour l’envoyer.','Échec de l’export. Réessayez.'],
 it:['Invia video','Invia foto','Salva il video per inviarlo.','Salva il file per inviarlo.','Esportazione non riuscita. Riprova.'],
 de:['Video teilen','Bild teilen','Speichere das Video zum Versenden.','Speichere die Datei zum Versenden.','Export fehlgeschlagen. Bitte erneut versuchen.'],
 es:['Enviar vídeo','Enviar imagen','Guarda el vídeo para enviarlo.','Guarda el archivo para enviarlo.','Error al exportar. Inténtalo de nuevo.'],
 tr:['Videoyu paylaş','Resmi paylaş','Göndermek için videoyu kaydet.','Göndermek için dosyayı kaydet.','Dışa aktarılamadı. Tekrar dene.'],
 pt:['Enviar vídeo','Enviar imagem','Salve o vídeo para enviar.','Salve o arquivo para enviar.','Falha ao exportar. Tente de novo.'],
 ru:['Отправить видео','Отправить фото','Сохраните видео для отправки.','Сохраните файл для отправки.','Не удалось сохранить. Попробуйте снова.']
};
const xCopy={
 ja:['Xに投稿','戻る','共有先でXを選んでください','または、保存してからXで添付','保存したファイルをXで添付してください','Xを開く','Xには画像で投稿できます。'],
 en:['Post on X','Back','Choose X in the share sheet.','Or save the file and attach it on X.','Save the file, then attach it on X.','Open X','Use the image for X.'],
 ko:['X에 게시','뒤로','공유 목록에서 X를 선택하세요.','또는 저장한 뒤 X에 첨부하세요.','저장한 파일을 X에 첨부하세요.','X 열기','X에는 이미지로 올릴 수 있어요.'],
 zh:['发布到 X','返回','在分享列表中选择 X。','也可以先保存，再到 X 添加附件。','保存文件后，在 X 中添加附件。','打开 X','请使用图片发布到 X。'],
 fr:['Publier sur X','Retour','Choisissez X dans le menu de partage.','Ou enregistrez le fichier et joignez-le sur X.','Enregistrez le fichier et joignez-le sur X.','Ouvrir X','Utilisez l’image pour X.'],
 it:['Pubblica su X','Indietro','Scegli X nel menu di condivisione.','Oppure salva il file e allegalo su X.','Salva il file e allegalo su X.','Apri X','Usa l’immagine per X.'],
 de:['Auf X posten','Zurück','Wähle X im Teilen-Menü.','Oder speichere die Datei und hänge sie auf X an.','Speichere die Datei und hänge sie auf X an.','X öffnen','Verwende das Bild für X.'],
 es:['Publicar en X','Volver','Elige X en el menú para compartir.','O guarda el archivo y adjúntalo en X.','Guarda el archivo y adjúntalo en X.','Abrir X','Usa la imagen para X.'],
 tr:['X’te paylaş','Geri','Paylaşım menüsünden X’i seç.','Veya dosyayı kaydet ve X’te ekle.','Dosyayı kaydet ve X’te ekle.','X’i aç','X için görseli kullan.'],
 pt:['Publicar no X','Voltar','Escolha X no menu de compartilhamento.','Ou salve o arquivo e anexe no X.','Salve o arquivo e anexe no X.','Abrir X','Use a imagem no X.'],
 ru:['Опубликовать в X','Назад','Выберите X в меню «Поделиться».','Или сохраните файл и прикрепите его в X.','Сохраните файл и прикрепите его в X.','Открыть X','Для X используйте фото.']
};
function unpack(locale,keys,row){
 const parts=row.split('|');
 if(parts.length!==keys.length||parts.some(v=>!v))throw Error('Missing translation: '+locale);
 return Object.fromEntries(keys.map((key,i)=>[key,parts[i]]))
}
export const words=Object.fromEntries(Object.keys(languages).map(k=>{
 const [shareVideo,shareImage,saveFirst,saveFile,exportError]=sharing[k];
 const [postX,xBack,xChoose,xOrSave,xAttach,xOpen,xImage]=xCopy[k];
 return [k,{
  ...unpack(k,fields,game[k]),...unpack(k,actions,common[k]),
  shareVideo,shareImage,saveFirst,saveFile,exportError,
  postX,xBack,xChoose,xOrSave,xAttach,xOpen,xImage
 }]
}));
