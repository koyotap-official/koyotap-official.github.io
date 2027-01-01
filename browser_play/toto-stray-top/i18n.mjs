export const languages={ja:'日本語',en:'English',ko:'한국어',zh:'简体中文',fr:'Français',it:'Italiano',de:'Deutsch',es:'Español',tr:'Türkçe',pt:'Português',ru:'Русский'};

const fields='title gold hint goldHint spin fight clear retry normal round steady wobble cat win lose draw terms save stall nick thin'.split(' ');
const game={
 ja:'コマ、そっちじゃない。|金のけんかゴマ|指で角を削ろう。赤い輪は残して！|金の輪を残して、角を削ろう|回す！|対戦！|削り直す|もう一度|通常に戻る|完成度|ぴたり、真ん中。|おっとっと…|猫パンチで場外！|押し出し勝ち！|押し出された！|引き分け|最後まで見て1回対戦|コマをシェア|削りすぎて失速！|輪が欠けた！ほかの角を削ろう|軽すぎる！削り直そう',
 en:'Wrong Way, Top!|Golden Top Duel|Rub the corners. Keep the red ring!|Sand the corners. Keep the gold ring!|Spin!|Duel!|Reset|Try again|Normal mode|Score|Dead center!|Whoa, steady…|Swatted out by the cat!|You knocked it out!|You got knocked out!|Draw|Watch to the end for 1 duel|Share your spin|Too light to spin!|Ring nicked! Try another corner.|Too light! Start over.',
 ko:'팽이야, 그쪽 아니야!|황금 팽이 대결|모서리를 문질러 깎아요. 빨간 띠는 남겨요!|금빛 띠는 남기고 모서리만 깎아요|돌리기!|대결!|다시 깎기|한 번 더|일반 모드로|완성도|딱 한가운데!|어어, 휘청…|냥펀치에 장외!|밀어내기 성공!|밀려났어요!|무승부|끝까지 보면 한 번 대결할 수 있어요|팽이 공유하기|너무 깎아서 멈췄어요!|띠가 깎였어요! 다른 곳을 깎아요|너무 가벼워요! 다시 깎아요',
 zh:'陀螺，跑错方向啦！|黄金陀螺对决|用手指磨圆棱角，保留红圈|磨圆棱角，保留金圈|转起来！|对战！|重新打磨|再来一次|返回普通模式|完成度|稳稳转在正中！|哎呀，摇起来了…|被猫一爪拍飞！|把对手撞出去了！|被撞出场了！|平局|看完广告可对战一次|分享我的陀螺|磨得太轻，转不动了！|磨到圈了！换个角磨吧|太轻了！重新磨吧',
 fr:'Pas par là, toupie !|Duel de toupies en or|Frotte les angles. Garde le rond rouge !|Ponce les angles. Garde le cercle doré !|Tourne !|Duel !|Recommencer|Réessayer|Mode normal|Score|Pile au centre !|Ça tangue…|Éjectée par le chat !|L’autre toupie est sortie !|Ta toupie est sortie !|Égalité|Regarde toute la pub pour 1 duel|Partage ta toupie|Trop légère pour tourner !|Cercle entamé ! Change de coin.|Trop légère ! Recommence.',
 it:'Trottola, non di là!|Duello d’oro|Sfrega gli angoli. Salva il cerchio rosso!|Smussa gli angoli. Salva il cerchio dorato!|Gira!|Sfida!|Ricomincia|Riprova|Modalità normale|Punteggio|Proprio al centro!|Occhio, traballa…|Fuori con una zampata!|Avversario fuori!|Sei fuori!|Pareggio|Guarda tutta la pubblicità per 1 sfida|Condividi la trottola|Troppo leggera per girare!|Cerchio intaccato! Cambia angolo.|Troppo leggera! Ricomincia.',
 de:'Falsche Richtung, Kreisel!|Goldenes Kreiselduell|Reib die Ecken rund. Lass den roten Ring!|Runde die Ecken ab. Schone den Goldring!|Drehen!|Duell!|Neu formen|Nochmal|Normalmodus|Wertung|Genau mittig!|Hoppla, er eiert…|Von der Katze rausgehauen!|Gegner rausgeschubst!|Du bist draußen!|Unentschieden|Ganz ansehen für 1 Duell|Kreisel teilen|Zu leicht zum Drehen!|Ring erwischt! Wechsle die Ecke.|Zu leicht! Fang neu an.',
 es:'¡Por ahí no, trompo!|Duelo de trompos de oro|Frota las puntas sin tocar el aro rojo|Lija las puntas sin tocar el aro dorado|¡Gira!|¡Duelo!|Reiniciar|Otra vez|Modo normal|Puntuación|¡Justo en el centro!|Uy, se tambalea…|¡El gato lo echó de un zarpazo!|¡Sacaste al rival!|¡Te sacaron!|Empate|Mira el anuncio completo para 1 duelo|Comparte tu trompo|¡Tan ligero que se paró!|¡Tocaste el aro! Prueba otra punta.|¡Muy ligero! Vuelve a empezar.',
 tr:'O tarafa değil, topaç!|Altın topaç düellosu|Köşeleri ovala, kırmızı halkayı koru|Köşeleri törpüle, altın halkayı koru|Çevir!|Düello!|Yeniden yap|Tekrar dene|Normal mod|Puan|Tam ortada!|Eyvah, sallanıyor…|Kedi patiyle dışarı attı!|Rakibi dışarı attın!|Dışarı itildin!|Berabere|1 düello için sonuna kadar izle|Topacını paylaş|Çok hafif, dönmüyor!|Halka çizildi! Diğer köşeye geç.|Çok hafif! Baştan başla.',
 pt:'Pião, por aí não!|Duelo de piões de ouro|Esfregue as pontas sem tocar no aro vermelho|Lixe as pontas sem tocar no aro dourado|Girar!|Duelar!|Recomeçar|Tentar de novo|Modo normal|Pontuação|Bem no centro!|Opa, balançou…|O gato mandou pra fora!|Você tirou o rival da arena!|Você saiu da arena!|Empate|Assista até o fim para jogar 1 duelo|Compartilhe seu pião|Leve demais pra girar!|Pegou no aro! Tente outra ponta.|Leve demais! Comece de novo.',
 ru:'Волчок, не туда!|Золотая дуэль|Потри углы, не задень красное кольцо|Сточи углы, не задень золотое кольцо|Крути!|Дуэль!|Сбросить|Ещё раз|Обычный режим|Оценка|Точно в центре!|Ой, шатается…|Кот выбил волчок лапой!|Соперник за бортом!|Тебя вытолкнули!|Ничья|Досмотри до конца и сыграй 1 дуэль|Поделиться волчком|Слишком лёгкий, упал!|Задето кольцо! Смени угол.|Слишком лёгкий! Начни заново.'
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
