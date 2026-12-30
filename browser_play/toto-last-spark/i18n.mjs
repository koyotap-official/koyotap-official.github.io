export const languages={ja:'日本語',en:'English',ko:'한국어',zh:'简体中文',fr:'Français',it:'Italiano',de:'Deutsch',es:'Español',tr:'Türkçe',pt:'Português',ru:'Русский'};

const fields='title hint launch type undo redo clear edit replay send text add cancel size move save png video making ready error share gold terms ad none closed audio gl colors close wait first'.split(' ');
const list={
ja:'花火をつくろう|文字も絵も、好きなだけ|打ち上げる|文字を入れる|元に戻す|やり直す|全部消す|編集|再生|保存・共有|花火にする言葉|追加|キャンセル|文字の大きさ|文字はドラッグで動かせます|花火を贈る|画像を保存|動画を作る|動画を作成中…|動画を保存|動画を作れませんでした。画像を保存できます|共有する|二連花火|最後まで見て2発目を描く|広告|今は広告がありません|視聴を中断しました|効果音|3D表示を有効にしてください|金 ピンク 水色 紫 白|閉じる|広告を準備中…|2発目を描こう',
en:'Make your own fireworks|Draw a picture or write a message|Launch|Add text|Undo|Redo|Clear all|Edit|Replay|Save & share|Your message|Add|Cancel|Text size|Drag text to move it|Share your fireworks|Save image|Make video|Creating video…|Save video|Video unavailable. You can still save the image.|Share|Double show|Watch to draw a second firework|Ad|No ad available|Ad closed early|Sound|Enable 3D graphics|Gold Pink Blue Violet White|Close|Loading ad…|Draw your second firework',
ko:'나만의 불꽃놀이|글자도 그림도 마음껏 그려요|쏘아 올리기|글자 넣기|실행 취소|다시 실행|모두 지우기|편집|다시 보기|저장 및 공유|불꽃으로 띄울 말|추가|취소|글자 크기|글자를 끌어서 옮겨 보세요|불꽃 보내기|이미지 저장|영상 만들기|영상 만드는 중…|영상 저장|영상을 만들 수 없어요. 이미지를 저장해 주세요.|공유하기|두 발 연속 불꽃|끝까지 보고 두 번째 불꽃 그리기|광고|광고가 없어요|시청을 중단했어요|효과음|3D 표시를 켜 주세요|금색 분홍 하늘색 보라 흰색|닫기|광고 준비 중…|두 번째 불꽃을 그려요',
zh:'画出你的烟花|写字或画画，随心创作|发射|添加文字|撤销|重做|清空|编辑|回放|保存和分享|写下祝福|添加|取消|字号|拖动文字可移动位置|分享烟花|保存图片|制作视频|制作中…|保存视频|视频制作失败，仍可保存图片|分享|双响烟花|看完即可画第二朵烟花|广告|暂无广告|广告已关闭|音效|请开启3D显示|金 粉 蓝 紫 白|关闭|广告加载中…|画第二朵烟花',
fr:'Feux d’artifice|Dessine ou écris un message|Lancer|Texte|Annuler|Rétablir|Tout effacer|Modifier|Revoir|Partager|Ton message|Ajouter|Annuler|Taille|Fais glisser le texte|Partager|Enregistrer l’image|Créer la vidéo|Création…|Enregistrer la vidéo|Vidéo indisponible. Garde l’image.|Partager|Deux feux|Regarde pour dessiner un deuxième feu|Pub|Aucune pub|Pub fermée|Son|Active la 3D|Or Rose Bleu Violet Blanc|Fermer|Chargement…|Dessine le deuxième feu',
it:'Fuochi d’artificio|Disegna o scrivi un messaggio|Lancia|Testo|Annulla|Ripeti|Cancella tutto|Modifica|Rivedi|Condividi|Il tuo messaggio|Aggiungi|Annulla|Dimensione|Trascina il testo|Condividi|Salva foto|Crea video|Creazione…|Salva video|Video non disponibile. Salva la foto.|Condividi|Doppio lancio|Guarda per disegnare il secondo fuoco|Pubbl.|Video assente|Video chiuso|Suono|Abilita 3D|Oro Rosa Blu Viola Bianco|Chiudi|Caricamento…|Disegna il secondo fuoco',
de:'Dein Feuerwerk|Zeichne oder schreib eine Nachricht|Start|Text|Zurück|Wiederholen|Alles löschen|Ändern|Nochmal|Teilen|Deine Nachricht|Einfügen|Abbrechen|Größe|Ziehe den Text|Teilen|Bild sichern|Video erstellen|Video entsteht…|Video sichern|Video fehlt. Speichere das Bild.|Teilen|Doppelshow|Ansehen und ein zweites Feuerwerk zeichnen|Werbung|Keine Werbung|Geschlossen|Ton|3D aktivieren|Gold Rosa Blau Lila Weiß|Schließen|Lädt…|Zeichne das zweite Feuerwerk',
es:'Fuegos artificiales|Dibuja o escribe un mensaje|Lanzar|Texto|Deshacer|Rehacer|Borrar todo|Editar|Repetir|Compartir|Tu mensaje|Añadir|Cancelar|Tamaño|Arrastra el texto|Compartir|Guardar imagen|Crear vídeo|Creando…|Guardar vídeo|Sin vídeo. Guarda la imagen.|Compartir|Doble función|Mira el anuncio para dibujar otro fuego|Anuncio|Sin anuncio|Anuncio cerrado|Sonido|Activa 3D|Oro Rosa Azul Violeta Blanco|Cerrar|Cargando…|Dibuja el segundo fuego',
tr:'Havai fişekler|Çiz veya bir mesaj yaz|Başlat|Metin|Geri al|Yinele|Sil|Düzenle|İzle|Paylaş|Mesajın|Ekle|İptal|Boyut|Metni sürükle|Paylaş|Resmi kaydet|Video yap|Hazırlanıyor…|Videoyu kaydet|Video yok. Resmi kaydet.|Paylaş|Çifte gösteri|İkinci fişek için sonuna kadar izle|Reklam|Reklam yok|Kapatıldı|Ses|3D etkinleştir|Altın Pembe Mavi Mor Beyaz|Kapat|Yükleniyor…|İkinci fişeği çiz',
pt:'Fogos de artifício|Desenhe ou escreva uma mensagem|Lançar|Texto|Desfazer|Refazer|Limpar|Editar|Rever|Compartilhar|Sua mensagem|Adicionar|Cancelar|Tamanho|Arraste o texto|Compartilhar|Salvar foto|Criar vídeo|Criando…|Salvar vídeo|Sem vídeo. Salve a foto.|Compartilhar|Show duplo|Veja até o fim para desenhar outro fogo|Anúncio|Sem anúncio|Anúncio fechado|Som|Ative o 3D|Ouro Rosa Azul Roxo Branco|Fechar|Carregando…|Desenhe o segundo fogo',
ru:'Твой салют|Нарисуй или напиши что-нибудь|Запуск|Текст|Отменить|Повторить|Стереть|Правка|Повтор|Поделиться|Твой текст|Готово|Отмена|Размер|Перетащи текст|Поделиться|Сохранить фото|Создать видео|Подготовка…|Сохранить видео|Видео недоступно. Сохрани фото.|Поделиться|Двойной залп|Посмотри ролик для второго салюта|Реклама|Нет рекламы|Закрыто|Звук|Включи 3D|Золото Розовый Синий Фиолетовый Белый|Закрыть|Загрузка…|Нарисуй второй салют'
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
// Only these fixed captions can appear in the X composer. Never use the artwork's text.
const xCopy={
 ja:['Xに投稿','戻る','共有先でXを選んでください','または、保存してからXで添付','保存したファイルをXで添付してください','Xを開く','自分だけの花火を打ち上げたよ！🎆','Xには画像で投稿できます。'],
 en:['Post on X','Back','Choose X in the share sheet.','Or save the file and attach it on X.','Save the file, then attach it on X.','Open X','I made my own fireworks! 🎆','Use the image for X.'],
 ko:['X에 게시','뒤로','공유 목록에서 X를 선택하세요.','또는 저장한 뒤 X에 첨부하세요.','저장한 파일을 X에 첨부하세요.','X 열기','나만의 불꽃을 쏘아 올렸어요! 🎆','X에는 이미지로 올릴 수 있어요.'],
 zh:['发布到 X','返回','在分享列表中选择 X。','也可以先保存，再到 X 添加附件。','保存文件后，在 X 中添加附件。','打开 X','我放了一场自己的烟花！🎆','请使用图片发布到 X。'],
 fr:['Publier sur X','Retour','Choisissez X dans le menu de partage.','Ou enregistrez le fichier et joignez-le sur X.','Enregistrez le fichier et joignez-le sur X.','Ouvrir X','J’ai créé mon feu d’artifice ! 🎆','Utilisez l’image pour X.'],
 it:['Pubblica su X','Indietro','Scegli X nel menu di condivisione.','Oppure salva il file e allegalo su X.','Salva il file e allegalo su X.','Apri X','Ho creato i miei fuochi d’artificio! 🎆','Usa l’immagine per X.'],
 de:['Auf X posten','Zurück','Wähle X im Teilen-Menü.','Oder speichere die Datei und hänge sie auf X an.','Speichere die Datei und hänge sie auf X an.','X öffnen','Mein eigenes Feuerwerk! 🎆','Verwende das Bild für X.'],
 es:['Publicar en X','Volver','Elige X en el menú para compartir.','O guarda el archivo y adjúntalo en X.','Guarda el archivo y adjúntalo en X.','Abrir X','¡He creado mis propios fuegos artificiales! 🎆','Usa la imagen para X.'],
 tr:['X’te paylaş','Geri','Paylaşım menüsünden X’i seç.','Veya dosyayı kaydet ve X’te ekle.','Dosyayı kaydet ve X’te ekle.','X’i aç','Kendi havai fişeğimi yaptım! 🎆','X için görseli kullan.'],
 pt:['Publicar no X','Voltar','Escolha X no menu de compartilhamento.','Ou salve o arquivo e anexe no X.','Salve o arquivo e anexe no X.','Abrir X','Criei meus próprios fogos de artifício! 🎆','Use a imagem no X.'],
 ru:['Опубликовать в X','Назад','Выберите X в меню «Поделиться».','Или сохраните файл и прикрепите его в X.','Сохраните файл и прикрепите его в X.','Открыть X','Мой собственный фейерверк! 🎆','Для X используйте фото.']
};
export const words=Object.fromEntries(Object.entries(list).map(([k,v])=>{
 const parts=v.split('|');if(parts.length!==fields.length)throw Error(k);
 const [shareVideo,shareImage,saveFirst,saveFile,exportError]=sharing[k];
 const [postX,xBack,xChoose,xOrSave,xAttach,xOpen,xCaption,xImage]=xCopy[k];
 return [k,{...Object.fromEntries(fields.map((key,i)=>[key,parts[i]])),shareVideo,shareImage,saveFirst,saveFile,exportError,postX,xBack,xChoose,xOrSave,xAttach,xOpen,xCaption,xImage}]
}));
export const back={ja:'1発目へ',en:'First firework',ko:'첫 불꽃',zh:'第一发',fr:'Premier feu',it:'Primo fuoco',de:'Erstes Bild',es:'Primer fuego',tr:'İlk çizim',pt:'Primeiro fogo',ru:'Первый залп'};
