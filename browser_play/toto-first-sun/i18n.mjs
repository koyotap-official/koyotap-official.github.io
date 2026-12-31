export const languages={ja:'日本語',en:'English',ko:'한국어',zh:'简体中文',fr:'Français',it:'Italiano',de:'Deutsch',es:'Español',tr:'Türkçe',pt:'Português',ru:'Русский'};

const fields='title shortTitle gold hint goldHint aim goldAim resume open small cross edge fold clear retry normal round terms newYear start save'.split(' ');
const game={
 ja:'初日の出、切ってみた。|初日の出|金の初日の出|折り目から半円に切ろう|左の折り目から上の折り目へ|折り目に戻ろう|上の折り目まで切ろう|切り口から続きを切ろう|折り目まで切りきろう|もう少し大きく切ろう|線が交差しないように切ろう|紙からはみ出したよ|折り目|切り直す|もう一度|通常に戻る|丸さ|最後まで見て四つ折りに1回挑戦|謹賀新年|ここから|初日の出を贈る',
 en:'Cut Your Own Sunrise|First Sunrise|Golden Sunrise|Cut a half circle from the fold|Cut from the left fold to the top|Cut back to the fold|Cut to the top fold|Continue from the cut|Finish at the fold|Make a bigger cut|Don’t cross your cut|Stay on the paper|Fold|Reset|Try again|Normal mode|Roundness|Watch to try a quarter circle once|Happy New Year|Start here|Share your sunrise',
 ko:'내 손으로 오린 해돋이|새해 첫 해돋이|황금 해돋이|접힌 선에서 반원을 오려요|왼쪽 접힌 선에서 위쪽 선까지 오려요|접힌 선으로 돌아가요|위쪽 접힌 선까지 오려요|자른 곳에서 이어서 오려요|접힌 선까지 마저 오려요|조금 더 크게 오려요|선이 겹치지 않게 오려요|종이 밖으로 나갔어요|접힌 선|다시 자르기|한 번 더|일반 모드|둥근 정도|끝까지 보고 사분원에 한 번 도전|새해 복 많이 받으세요|여기부터|해돋이 보내기',
 zh:'剪出新年第一轮红日|新年日出|金色日出|从折痕开始剪个半圆|从左边的折痕剪到上面的折痕|剪回折痕|剪到上面的折痕|从切口继续剪|要剪到折痕才行哦|再剪大一点|别让剪痕交叉|剪到纸外了|折痕|重剪|再来一次|普通模式|圆度|看完可挑战一次四分之一圆|新年快乐|从这里开始|分享日出',
 fr:'Découpe ton soleil levant|Première aurore|Aurore dorée|Découpe un demi-cercle depuis le pli|Du pli gauche au pli du haut|Reviens au pli|Rejoins le pli du haut|Reprends à la découpe|Termine sur le pli|Découpe plus grand|Ne croise pas ta découpe|Reste sur le papier|Pli|Effacer|Réessayer|Mode normal|Rondeur|Regarde et découpe ¼ de cercle une fois|Bonne année|Départ|Partager l’aurore',
 it:'Ritaglia la tua alba|Prima alba|Alba dorata|Taglia un semicerchio dalla piega|Dalla piega a sinistra a quella in alto|Torna alla piega|Taglia fino alla piega in alto|Riparti dal taglio|Termina sulla piega|Taglia una forma più grande|Non incrociare il taglio|Resta sul foglio|Piega|Ricomincia|Riprova|Modalità normale|Rotondità|Guarda e ritaglia ¼ di cerchio una volta|Buon anno|Inizia qui|Condividi l’alba',
 de:'Schneide deine Sonne aus|Erster Sonnenaufgang|Goldener Sonnenaufgang|Schneide ab dem Falz einen Halbkreis|Vom linken zum oberen Falz|Zurück zum Falz|Schneide bis zum oberen Falz|Am Schnitt weitermachen|Beende den Schnitt am Falz|Schneide eine größere Form|Kreuze den Schnitt nicht|Bleib auf dem Papier|Falz|Neu schneiden|Nochmal|Normalmodus|Rundheit|Ansehen für 1 Versuch am Viertelkreis|Frohes neues Jahr|Hier starten|Sonnenaufgang teilen',
 es:'Recorta tu amanecer|Primer amanecer|Amanecer dorado|Recorta medio círculo desde el doblez|Del doblez izquierdo al superior|Vuelve al doblez|Corta hasta el doblez superior|Sigue desde el corte|Termina en el doblez|Recorta algo más grande|No cruces el corte|No te salgas del papel|Doblez|Reiniciar|Otra vez|Modo normal|Redondez|Mira el anuncio y corta ¼ de círculo una vez|Feliz Año Nuevo|Empieza aquí|Comparte el amanecer',
 tr:'Kendi güneşini kes|İlk gün doğumu|Altın gün doğumu|Kat yerinden yarım daire kes|Soldaki kattan üstteki kata kes|Kat yerine geri dön|Üst kat yerine kadar kes|Kestiğin yerden devam et|Kat yerinde bitir|Biraz daha büyük kes|Kestiğin çizgiyi geçme|Kâğıttan dışarı çıktın|Kat yeri|Sıfırla|Tekrar dene|Normal mod|Yuvarlaklık|İzle ve çeyrek daireyi bir kez dene|Mutlu yıllar|Buradan başla|Gün doğumunu paylaş',
 pt:'Recorte seu amanhecer|Primeiro amanhecer|Amanhecer dourado|Corte um semicírculo a partir da dobra|Da dobra esquerda à de cima|Volte à dobra|Corte até a dobra de cima|Continue a partir do corte|Termine na dobra|Faça um corte maior|Não cruze o corte|Não saia do papel|Dobra|Recomeçar|Tentar de novo|Modo normal|Circularidade|Assista e corte ¼ de círculo uma vez|Feliz Ano Novo|Comece aqui|Compartilhar o amanhecer',
 ru:'Вырежи свой рассвет|Первый рассвет|Золотой рассвет|Вырежи полукруг от сгиба|От левого сгиба к верхнему|Вернись к сгибу|Режь до верхнего сгиба|Продолжи от надреза|Доведи разрез до сгиба|Вырежи фигуру побольше|Не пересекай разрез|Не выходи за края листа|Сгиб|Сбросить|Ещё раз|Обычный режим|Округлость|За просмотр — 1 попытка вырезать ¼ круга|С Новым годом|Начни здесь|Поделиться рассветом'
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
