// This file is public. Opt in titles individually. Never enumerate browser_play for publication.
// Dates refer to catalogue changes, not to a game's original release or its latest code deploy.
export const categories = {
  'short-games': ['ひと遊び', 'Quick games'],
  make: ['つくる', 'Create'],
  words: ['ことば', 'Words'],
  puzzles: ['パズル', 'Puzzles']
};

export const games = [
  {
    id: 'pudding-stack', group: 'short-games', tile: 0, added: '2026-12-04',
    title: ['プリンを積む', 'Stack pudding'],
    hook: ['60秒で何段まで積める？', 'How high can you stack in 60 seconds?'],
    tip: ['ひとつ置いたら、下の段と左右の端を見比べよう。右にはみ出したら次は少し左へ。揺れているときは、真ん中に戻る瞬間を狙おう。', 'Compare the edges of the top two puddings. If the stack leans right, aim slightly left on your next drop. Wait for the wobble to swing back to center.']
  },
  {
    id: 'cheese-pull', group: 'short-games', tile: 1, added: '2026-12-04',
    title: ['チーズを伸ばす', 'Stretch cheese'],
    hook: ['切れるぎりぎりまで、そっと引こう。', 'Pull a little farther before the strand snaps.'],
    tip: ['最初はゆっくり引いて、糸が細くなり始める場所を探そう。次の一回は、その手前で指の動きを小さくして記録を比べてみよう。', 'Pull slowly on the first try and watch where the strand begins to narrow. On the next try, switch to smaller movements just before that point and compare lengths.']
  },
  {
    id: 'marshmallow-roast', group: 'short-games', tile: 2, added: '2026-12-04',
    title: ['マシュマロ、うまくやける？', 'Toast a marshmallow'],
    hook: ['こんがり焼いて、中までチェック。', 'Turn the skewer, then peek inside.'],
    tip: ['一面がきつね色になったら、まだ白い面を火に向けよう。割ったときの中の様子を覚えて、次は串を回す間隔を変えてみて。', 'When one side turns golden, rotate a pale side toward the fire. Split it open to check the middle, then try changing the interval between turns.']
  },
  {
    id: 'cake-lettering', group: 'make', tile: 3, added: '2026-11-08',
    title: ['ケーキの文字入れ', 'Cake Lettering'],
    hook: ['チョコペンで、あの人にひとこと。', 'Write a tiny message in chocolate.'],
    tip: ['最初は「HI」の2文字。Hの縦線を2本引き、指を離してから横線でつなごう。ノズルは少し遅れてついてくるので、線の終わりで止まるとチョコが丸くたまるよ。', 'Start with “HI”. Draw the two uprights of the H separately, then join them with a crossbar. The nozzle trails your finger, so stopping at the end of a stroke leaves a bead of chocolate.'],
    challenge: ['同じ長さの線を2本、速さを変えて書いてみよう。ゆっくり動かした方が太くなる。仕上げに左右の余白へいちごをひとつずつ。', 'Pipe two strokes of the same length at different speeds. The slower one comes out thicker. Leave room for a strawberry on each side.'],
    examples: [['cake-letters', 'まずは文字だけ', 'Start with the letters'], ['cake-finish', '両側にいちごを添えて', 'Add a berry on each side']],
    related: ['craft-studio', 'color-sculptures'],
    note: ['文字を描いたら、今度は筆で器に絵を描こう。', 'Swap the piping bag for a brush and paint a pot.']
  },
  {
    id: 'craft-studio', group: 'make', tile: 4, added: '2026-11-07',
    title: ['ろくろ工房', 'Pottery Atelier'],
    hook: ['土を伸ばして、自分だけの器に。', 'Shape the clay and paint your own pot.'],
    tip: ['丸い壺を作るなら、右半分の真ん中をふくらませよう。口の少し下をくびれさせると、同じ高さでも花瓶らしい形に。器の外をドラッグすると、形を変えずに裏側を見られるよ。', 'For a round pot, pull out the middle of the right side. Pinch just below the lip to turn the same height into a vase. Drag outside the clay to check the back without changing the shape.'],
    challenge: ['細い筆で一筋引き、太い筆で隣を塗ってみよう。土の色を少し残すと、模様の輪郭がくっきり。', 'Draw a fine stripe and add a broad patch beside it. Leave a little bare clay to make the shapes stand out.'],
    examples: [['pot-fine', '細い筆で白い線を一筋', 'A fine white stripe'], ['pot-bold', '太い筆で青を重ねる', 'A broad stroke of blue']],
    related: ['cake-lettering', 'color-sculptures'],
    note: ['筆の次はチョコペンで、短いメッセージを。', 'Trade your brush for a piping bag and write a message.']
  },
  {
    id: 'color-sculptures', group: 'make', tile: 5, added: '2026-11-07',
    title: ['Color Sculptures', 'Color Sculptures'],
    hook: ['色を合わせて立体を削り出そう。', 'Match colors to chip away at a sculpture.'],
    tip: ['手前のブラスターを選ぶ前に、立体の表面を見てみよう。外側にたくさん見える色から選ぶと弾を使い切りやすく、次の枠を空けやすい。', 'Look at the surface before picking a front blaster. A color with many exposed cubes is easier to use up, freeing a slot for your next choice.'],
    challenge: ['空き枠が残りひとつなら、立体が回って裏側が見えるまで待ってみよう。隠れていた色を見てから最後の一枠を決めよう。', 'When only one slot is open, let the sculpture rotate. Check the colors on the far side before committing your final slot.'],
    related: ['craft-studio', 'cube-merge-shot'],
    note: ['次は器の形も色も自分で決めてみよう。', 'Now pick the shape and color of a pot yourself.']
  },
  {
    id: 'tall-tales', group: 'words', tile: 6, added: '2026-11-04',
    title: ['話を盛る', 'Tall Tales'],
    hook: ['文字を積み上げ、話を何メートル盛れる？', 'How tall a tale can you stack?'],
    tip: ['最初の数文字は、上に平らな面を作るつもりで置こう。幅の広い文字が来たら、左右のはみ出しを同じくらいに。', 'Use the first few words to build a flat top. When a wide word comes along, let it overhang by about the same amount on either side.'],
    challenge: ['塔が傾いたら、次の文字を落とす前に一呼吸。足元とてっぺんのずれを見て、傾きと反対側に重さを戻してみよう。', 'When the tower leans, pause before dropping the next word. Compare the top with the base, then shift some weight to the opposite side.'],
    related: ['idiom-lab', 'pudding-stack'],
    note: ['今度は本当に「締切を延ばす」に挑戦。', 'Try stretching a deadline in the most literal way.']
  },
  {
    id: 'idiom-lab', group: 'words', tile: 7, added: '2026-11-05',
    title: ['ことばの実験室', 'Idiom Lab'],
    hook: ['「口を滑らせる」を本当にやってみよう。', 'Take five Japanese sayings literally.'],
    tip: ['勢いを楽しむなら「口を滑らせる」。短めに引いて離し、左右のブレーキを片方ずつ試そう。じっくり遊ぶなら「肩の荷を下ろす」で、箱の揺れを小さくしてから置いてみて。', 'For speed, try Slippery Tongue. Give it a short pull and test each brake separately. For precision, try Lift the Burden and let the box stop swinging before setting it down.'],
    challenge: ['「締切を延ばす」では、つかみ直せる距離を少しずつ探ろう。記録を残したいところで「確定」を押すのを忘れずに。', 'In Extend the Deadline, test how far you can reach while still catching the handle again. Press Finish to keep your record.'],
    related: ['tall-tales', 'cheese-pull'],
    note: ['言葉そのものを積んで、話を盛ってみよう。', 'Stack the words themselves into a tower.']
  },
  {
    id: 'little-fish-trios', group: 'puzzles', tile: 8, added: '2026-11-07',
    title: ['Little Fish Trios', 'Little Fish Trios'],
    hook: ['同じ魚を3匹そろえて救い出そう。', 'Rescue matching fish in groups of three.'],
    tip: ['最初の1匹を選ぶ前に、同じ魚があと2匹見えるか探そう。7つの枠に別々の魚を集めると身動きがとれなくなるよ。', 'Before tapping the first fish, look for its two matches. Filling the seven slots with different fish leaves little room to finish a trio.'],
    challenge: ['残り2枠で同じ魚がすでに2匹いるなら、まず3匹目を探してみて。一度に枠を空けるチャンス。', 'With two slots left and a pair already waiting, scan for the third fish first. Completing a trio frees up room in one move.'],
    related: ['glowline-pipes', 'block-crush'],
    note: ['海の次は、光の通り道をつなごう。', 'From the reef to a glowing network of pipes.']
  },
  {
    id: 'glowline-pipes', group: 'puzzles', tile: 9, added: '2026-09-21', store: 'glowlinepipes',
    title: ['Glowline Pipes', 'Glowline Pipes'],
    hook: ['パイプを回して光の通り道をつなごう。', 'Rotate pipes to connect the glow.'],
    tip: ['まずは四隅を見よう。盤面の外へ飛び出す向きを候補から外すと、曲がったパイプの置き方を絞り込めるよ。', 'Start in the corners. Rule out openings that would point off the board to narrow down the orientation of each bend.'],
    challenge: ['つながった場所を起点に隣の1枚だけ回そう。行き止まりができたら、そのひとつ手前の分岐を見直してみて。', 'Rotate one neighbor of a connected tile at a time. If the path runs into a dead end, check the last junction before it.'],
    related: ['block-crush', 'little-fish-trios'],
    note: ['今度はブロックを並べて一列を完成させよう。', 'Line up blocks to complete a row.']
  },
  {
    id: 'block-crush', group: 'puzzles', tile: 10, added: '2026-09-11', store: 'blockcrush',
    title: ['Block Crush', 'Block Crush'],
    hook: ['縦と横、まとめて消せるかな？', 'Clear rows and columns in one move.'],
    tip: ['大きいピースが入る場所を先に探そう。小さいピースで隙間を埋める前に、その場所をふさいでいないか確認してね。', 'Find a space for the largest piece first. Before plugging a gap with a smaller piece, check that it will still fit.'],
    challenge: ['あと1マスでそろう縦と横を探してみよう。空いているマスが同じなら、一手で両方を消すチャンス。', 'Look for a row and a column each missing one square. If the gap is shared, you can clear both in a single move.'],
    related: ['cube-merge-shot', 'glowline-pipes'],
    note: ['今度は狙いを定めて数字を合体させよう。', 'Take aim and merge numbered cubes.']
  },
  {
    id: 'cube-merge-shot', group: 'puzzles', tile: 11, added: '2026-09-11', store: 'cubemergeshot',
    title: ['Cube Merge Shot', 'Cube Merge Shot'],
    hook: ['同じ数字に当てて、大きなキューブへ。', 'Shoot matching numbers to make a bigger cube.'],
    tip: ['撃つ前に、同じ数字が手前から見える位置を探そう。別のキューブが間にあるなら、左右に動いて通り道を変えてみて。', 'Look for a clear path to the matching number before firing. If another cube blocks the way, slide sideways to open a lane.'],
    challenge: ['2と2をくっつけるときは、近くに4がある場所を狙ってみよう。合体したあと、もう一度同じ数字が隣り合う形を作れるよ。', 'When combining two 2s, aim near a 4. The new cube will have a matching neighbor ready for another merge.'],
    related: ['little-fish-trios', 'color-sculptures'],
    note: ['同じ数字をそろえたら、次は同じ魚を3匹。', 'Trade matching numbers for trios of fish.']
  }
];

export const apps = [
  {id: 'coin-tray-merge', store: 'cointraymerge', title: ['Coin Tray Merge', 'Coin Tray Merge']},
  {id: 'rain-shelter-cafe', store: 'rainsheltercafe', title: ['雨やどり喫茶', 'Rain Shelter Café']}
];
export const picks = ['little-fish-trios', 'cake-lettering', 'tall-tales'];
export const homePicks = ['craft-studio', 'tall-tales', 'little-fish-trios'];
export const updates = [
  { date: '2026-12-04', id: 'short-games', text: ['プリン、チーズ、マシュマロの3作を追加。遊び終えたら次の一作を選べます。', 'Three quick games joined the collection. Pick another one from the results screen.'] },
  { date: '2026-11-08', id: 'cake-lettering', text: ['ケーキの文字入れで、チョコペンの太さや飾りを選べるようになりました。', 'Cake Lettering lets you choose your piping width and decorations.'] },
  { date: '2026-11-08', id: 'craft-studio', text: ['ろくろ工房で、細い筆を使った絵付けができるようになりました。', 'Pottery Atelier now has a finer brush for painting details.'] }
];
