//=============================================================================
// kzmz_BattleHud.js
//=============================================================================
/*:ja
 * @target MZ
 * @plugindesc パーティメンバー毎に自由配置できるバトルHUD - v1.03
 * @author 剣崎宗二
 *
 * @param WindowPositions
 * @text ウィンドウ位置（隊列順）
 * @desc 各メンバーのHUDウィンドウ左上の座標。1番目＝隊列1人目。項目の無いメンバーは(0,0)に表示されます。
 * @type struct<HudPosition>[]
 * @default ["{\"x\":\"321\",\"y\":\"94\"}","{\"x\":\"495\",\"y\":\"203\"}","{\"x\":\"321\",\"y\":\"312\"}","{\"x\":\"147\",\"y\":\"203\"}"]
 *
 * @param WindowWidth
 * @text ウィンドウ横幅
 * @desc HUDウィンドウの横幅。
 * @type number
 * @min 1
 * @default 166
 *
 * @param WindowHeight
 * @text ウィンドウ縦幅
 * @desc HUDウィンドウの縦幅。
 * @type number
 * @min 1
 * @default 210
 *
 * @param WindowPadding
 * @text ウィンドウ余白
 * @desc ウィンドウ外周の余白。表示要素はこの内側（内側領域）に描画されます。標準のバトルステータスは8。
 * @type number
 * @min 0
 * @default 8
 *
 * @param ImageFolder
 * @text 画像フォルダ
 * @desc 表示ピクチャの画像を置く、imgフォルダ内のサブフォルダ名。背景画像とカーソル画像はimgフォルダ内のどこからでも選べます。
 * @type string
 * @default battlehud
 *
 * @param BackgroundImage
 * @text 背景画像
 * @desc ウィンドウの背景にする画像（imgフォルダ内）。空欄で通常のウィンドウ枠。指定時は枠を消し、画像を等倍でウィンドウ左上に表示。
 * @type file
 * @dir img
 * @default
 *
 * @param ItemBackground
 * @text 項目背景を描画
 * @desc 標準のバトルステータスと同じ、暗い項目背景を描画するか。
 * @type boolean
 * @on 描画する
 * @off 描画しない
 * @default true
 *
 * @param Face
 * @text 顔グラフィック
 * @desc アクターの顔グラフィックの表示設定。X/Yのどちらかがマイナスの場合は表示しません。
 * @type struct<HudFace>
 * @default {"x":"5","y":"1","width":"140","height":"98","condition":""}
 *
 * @param TextElements
 * @text 表示テキスト
 * @desc 表示するテキストの一覧。
 * @type struct<HudText>[]
 * @default ["{\"expression\":\"a.name()\",\"x\":\"12\",\"y\":\"82\",\"width\":\"128\",\"align\":\"left\",\"fontSize\":\"-1\",\"textColor\":\"ColorManager.hpColor(a)\",\"outlineColor\":\"-1\",\"fontFace\":\"\",\"useTextEx\":\"false\",\"layer\":\"1\",\"condition\":\"\"}"]
 *
 * @param PictureElements
 * @text 表示ピクチャ
 * @desc 表示するピクチャ（画像フォルダ内の画像）の一覧。
 * @type struct<HudPicture>[]
 * @default []
 *
 * @param GaugeElements
 * @text 表示ゲージ
 * @desc 表示するゲージの一覧。
 * @type struct<HudGauge>[]
 * @default ["{\"type\":\"time\",\"current\":\"\",\"max\":\"\",\"x\":\"12\",\"y\":\"88\",\"width\":\"128\",\"height\":\"12\",\"color1\":\"\",\"color2\":\"\",\"backColor\":\"\",\"label\":\"\",\"valueMode\":\"current\",\"valueColor\":\"\",\"valueFontSize\":\"-1\",\"condition\":\"BattleManager.isTpb()\"}","{\"type\":\"hp\",\"current\":\"\",\"max\":\"\",\"x\":\"12\",\"y\":\"112\",\"width\":\"128\",\"height\":\"12\",\"color1\":\"\",\"color2\":\"\",\"backColor\":\"\",\"label\":\"\",\"valueMode\":\"current\",\"valueColor\":\"\",\"valueFontSize\":\"-1\",\"condition\":\"\"}","{\"type\":\"mp\",\"current\":\"\",\"max\":\"\",\"x\":\"12\",\"y\":\"136\",\"width\":\"128\",\"height\":\"12\",\"color1\":\"\",\"color2\":\"\",\"backColor\":\"\",\"label\":\"\",\"valueMode\":\"current\",\"valueColor\":\"\",\"valueFontSize\":\"-1\",\"condition\":\"\"}","{\"type\":\"tp\",\"current\":\"\",\"max\":\"\",\"x\":\"12\",\"y\":\"160\",\"width\":\"128\",\"height\":\"12\",\"color1\":\"\",\"color2\":\"\",\"backColor\":\"\",\"label\":\"\",\"valueMode\":\"current\",\"valueColor\":\"\",\"valueFontSize\":\"-1\",\"condition\":\"$dataSystem.optDisplayTp\"}"]
 *
 * @param States
 * @text ステートアイコン
 * @desc ステートアイコンの表示設定。
 * @type struct<HudStates>
 * @default {"x":"110","y":"4","maxIcons":"1","direction":"horizontal","spacing":"0","interval":"40","includeBuffs":"true","showTurns":"false","turnFontSize":"16"}
 *
 * @param TextMargin
 * @text 文字の右余白
 * @desc ゲージの数値・ラベルとステートのターン数の右側に足す余白（ピクセル）。斜体フォントなどで文字の右端が欠ける時に増やします。
 * @type number
 * @min 0
 * @default 0
 *
 * @param CursorMode
 * @text 対象選択のカーソル移動方式
 * @desc 味方を対象に選ぶ時の方向キーの動き。詳細はヘルプを参照してください。
 * @type select
 * @option 列数指定（標準と同じ動き）
 * @value 0
 * @option 方向で最寄りのウィンドウ
 * @value 1
 * @default 0
 *
 * @param SelectCols
 * @text 対象選択の列数
 * @desc カーソル移動方式が「列数指定」の時の列数。1で上下、4で左右、2で2×2の並びとして動きます。
 * @type number
 * @min 1
 * @default 4
 *
 * @param InputHighlight
 * @text コマンド入力中の強調
 * @desc コマンド入力中のアクターのウィンドウに適用する強調表示。
 * @type struct<HudHighlight>
 * @default {"cursor":"true","blink":"false","offsetX":"0","offsetY":"0","picture":"","pictureX":"0","pictureY":"0","pictureBlend":"normal","pictureLayer":"over"}
 *
 * @param TargetHighlight
 * @text 対象選択中の強調
 * @desc 味方の対象選択で選ばれているアクターのウィンドウに適用する強調表示。
 * @type struct<HudHighlight>
 * @default {"cursor":"true","blink":"true","offsetX":"0","offsetY":"0","picture":"","pictureX":"0","pictureY":"0","pictureBlend":"normal","pictureLayer":"over"}
 *
 * @param SlideX
 * @text スライド量X
 * @desc 表示・非表示の切替時に動く横方向の量。非表示時はウィンドウ位置からこの分ずれた位置になります。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param SlideY
 * @text スライド量Y
 * @desc 表示・非表示の切替時に動く縦方向の量。
 * @type number
 * @min -9999
 * @default 60
 *
 * @param SlideDuration
 * @text 表示切替フレーム数
 * @desc 表示・非表示の切替（スライドとフェード）にかけるフレーム数。0で即時。
 * @type number
 * @min 0
 * @default 20
 *
 * @param SlideDelay
 * @text スロット毎の開始遅延
 * @desc 表示切替の開始を隊列順にずらすフレーム数。2人目はこの値、3人目は2倍…遅れて動きます。
 * @type number
 * @min 0
 * @default 0
 *
 * @param HideOnMessage
 * @text メッセージ中は隠す
 * @desc メッセージ表示中はHUDを隠すか（標準のバトルステータスと同じ動き）。
 * @type boolean
 * @on 隠す
 * @off 隠さない
 * @default true
 *
 * @param FollowStatusHide
 * @text 標準ステータスの非表示に従う
 * @desc 標準のバトルステータスが隠れる場面（スキル・アイテム選択中、敵の対象選択中）でHUDも隠すか。
 * @type boolean
 * @on 隠す
 * @off 隠さない
 * @default false
 *
 * @param HideSwitch
 * @text 非表示スイッチ
 * @desc このスイッチがONの間はHUDを隠します。0で使用しません。
 * @type switch
 * @default 0
 *
 * @help kzmz_BattleHud.js
 * 
 * (このプラグインは製造工程や説明文の作成に於いてAIのサポートを受けて作られております。ご了承ください)
 *
 * ■概要
 * 　標準のバトルステータスウィンドウの代わりに、戦闘メンバー1人につき
 * 　1つのHUDウィンドウを表示します。各ウィンドウの位置はメンバー毎に、
 * 　中身（テキスト・ピクチャ・ゲージ・顔グラフィック・ステートアイコン）は
 * 　自由な座標に配置できます。
 * 　初期値の状態では、各ウィンドウの中身は標準のバトルステータスと
 * 　同じ見た目になり、最初の4人は画面中央付近に上・右・下・左の順で
 * 　並びます。
 *
 * ■併用できないプラグイン
 * 　MOG_BattleHud、sai_BattleSceneCustom など、標準のバトルステータス
 * 　ウィンドウ（Window_BattleStatus）を描き変えるプラグインとは併用できません。
 * 　標準のステータスウィンドウは残したまま透明にし、カーソルや選択の処理
 * 　だけを使っています。
 *
 * ■ウィンドウ
 * 　・ウィンドウ位置の座標は、他のウィンドウと同じくUIエリアの左上が
 * 　　(0,0)です（標準の画面サイズでは画面端から4ピクセル内側）。
 * 　・ウィンドウ位置は隊列順の配列です。メンバー数が配列より多い場合、
 * 　　項目の無いメンバーのウィンドウは(0,0)に表示されます。
 * 　　kzmz_SummonActor などで戦闘中に人数が増える場合は、その分の項目も
 * 　　追加してください。
 * 　・背景画像が空欄の場合は通常のウィンドウ枠（システムの不透明度・色調）
 * 　　で表示します。
 * 　・背景画像を指定した場合はウィンドウ枠と背景を消し、画像を拡大縮小せず
 * 　　ウィンドウ左上から等倍で表示します。ウィンドウ横幅・縦幅は画像とは
 * 　　別に、表示要素の描画範囲とクリック範囲を決めます。
 *
 * ■画像フォルダ
 * 　表示ピクチャの画像は「画像フォルダ」で指定した、imgフォルダ内の
 * 　サブフォルダから読み込みます。初期値は battlehud（img/battlehud）です。
 * 　フォルダが無い場合は作成してください。
 * 　　例）battlehud  → img/battlehud/
 * 　　例）pictures   → img/pictures/（通常のピクチャと同じ場所）
 * 　　例）hud/actor  → img/hud/actor/
 * 　背景画像とカーソル画像はこの設定に関係なく、ファイル選択画面で
 * 　imgフォルダ内のどこからでも選べます。
 *
 * ■表示要素の座標
 * 　テキスト・ピクチャ・ゲージ・顔グラフィック・ステートアイコンの座標は
 * 　ウィンドウの内側領域（ウィンドウ余白の内側）の左上が(0,0)です。
 * 　内側領域からはみ出した部分は表示されません。
 * 　背景画像とカーソル画像のみ、ウィンドウ外枠の左上が(0,0)で、内側領域から
 * 　はみ出した部分も表示されます。
 *
 * 　重なり順（下から）：
 * 　　背景画像 → 項目背景 → カーソル（標準、または「中身の下」の画像）
 * 　　→ 下層のピクチャ → 顔グラフィック → 下層のテキスト → ゲージ
 * 　　→ ステートアイコン → 上層のピクチャ → 上層のテキスト
 * 　　→ カーソル画像（「中身の上」の場合）
 * 　テキストとピクチャは「表示レイヤー」で下層（ゲージの下）か上層
 * 　（ゲージの上）かを選べます。
 *
 * ■式について
 * 　表示内容・現在値・最大値・表示条件などにはJavaScriptの式が書けます。
 * 　a がそのウィンドウのアクター（Game_Actor）です。
 * 　　a.name()                     名前
 * 　　a.hp + "/" + a.mhp           HP/最大HP
 * 　　a.level                      レベル
 * 　　$gameVariables.value(5)      変数5番の値
 * 　　a.actor().meta.hud_pic       アクターのメモ <hud_pic:ファイル名> の値
 * 　　a.currentClass().meta.xxx    職業のメモの値
 * 　　a.isDead()                   戦闘不能か（表示条件に便利）
 * 　表示ピクチャのファイル名を固定で指定する場合は "Actor1" のように
 * 　引用符で囲んでください。
 * 　式でエラーが起きた場合はコンソールに一度だけエラーを表示し、
 * 　その要素は表示されません。
 *
 * ■表示条件
 * 　各要素の「表示条件」に式を書くと、結果が真の時だけ表示します。
 * 　空欄の場合は常に表示します。
 * 　　例）a.isDead()                戦闘不能の時だけ表示
 * 　　例）BattleManager.isTpb()     タイムプログレス戦闘の時だけ表示
 *
 * ■色の指定
 * 　色の項目には以下のどれかを書けます。空欄または -1 で標準の色です。
 * 　　数字                  window.png のカラーパレット番号（0から数える）
 * 　　#ff8800 / rgba(...)   CSSの色指定
 * 　　それ以外              色を返す式（例：ColorManager.hpColor(a)）
 *
 * ■テキスト
 * 　「制御文字を使う」をONにすると \C[n] \I[n] \V[n] \N[n] などの制御文字が
 * 　使えます。式の中で文字列として書く場合は "\\I[64]" + a.hp のように
 * 　\ を2つ重ねてください。
 * 　横幅が -1 の場合は内側領域の右端までが範囲になります。
 *
 * ■ゲージ
 * 　種類で動きが変わります。
 * 　　HP/MP/TP/タイム  標準のゲージと全く同じ動き（ラベル・色・ピンチ時の
 * 　　　　　　　　　　 数値色・タイムゲージの点滅を含む）。色やラベルの
 * 　　　　　　　　　　 項目を入力した場合はそちらを優先します。
 * 　　カスタム          「現在値」「最大値」の式で任意の値をゲージにします。
 * 　　　　　　　　　　 例）現在値 $gameVariables.value(5)  最大値 100
 * 　　　　　　　　　　 例）現在値 a.tpbChargeTime()        最大値 1
 * 　　　　　　　　　　 色を空欄にすると白で描画します。
 * 　　　　　　　　　　 数値表示は小数点以下を切り捨てます。
 * 　横幅はラベルを含めた全体の幅、縦幅はゲージ本体の太さです。
 *
 * ■ステートアイコン
 * 　ステート（アイコンのあるもの）と、指定時は能力強化・弱体のアイコンを
 * 　最大表示数まで並べます。最大表示数より多い場合は「切替間隔」毎に
 * 　1つずつ左へ送り、右端に次のアイコンを表示します（最後まで行くと先頭に
 * 　戻ります）。
 * 　　例）A B C D E を最大3つ → A B C → B C D → C D E → D E A → …
 * 　最大表示数1・切替間隔40は標準のステートアイコンと同じ動きです。
 *
 * ■文字の右余白
 * 　ゲージの数値・ラベルとステートのターン数は、それぞれ専用の画像に
 * 　描いています。数値やターン数は右揃えなので、文字の右端が画像の端
 * 　ちょうどになり、斜体のフォントなどで文字が右へはみ出すと、はみ出した
 * 　部分が欠けて表示されます。
 * 　その場合は「文字の右余白」を増やしてください。画像の右側にだけ余白を
 * 　足すので、文字やゲージの位置は変わりません。まずは 4 程度から試し、
 * 　欠けが残る場合は増やしてください。
 * 　・ゲージやアイコンがウィンドウ内側領域の右端に近い場合、余白を足しても
 * 　　内側領域の端で欠けます。少し内側へ配置してください。
 * 　・表示テキストはウィンドウの内側領域に直接描くため、この設定は関係
 * 　　しません。内側領域の右端に近いテキストが欠ける場合は、横幅を数
 * 　　ピクセル狭めるなどして端から離してください。
 *
 * ■強調表示
 * 　コマンド入力中のアクターと、味方の対象選択で選ばれているアクターの
 * 　ウィンドウに強調表示を付けられます（カーソル・点滅・位置のずれ）。
 * 　味方の対象選択中は、対象選択の強調だけを表示します。
 *
 * 　「カーソル画像」を指定すると、標準カーソルの代わりにその画像を等倍で
 * 　表示します。空欄の場合は標準カーソルを表示します。コマンド入力中と
 * 　対象選択中で別の画像を指定できます。
 * 　カーソル画像の合成方法：
 * 　　通常  画像をそのまま重ねます（標準カーソルと同じ重ね方）。
 * 　　加算  下の色に画像の色を足して明るくします。黒い部分は見えません。
 * 　　乗算  下の色に画像の色を掛けて暗くします。白い部分は見えません。
 * 　カーソル画像の重なり順：
 * 　　中身の上  顔・テキスト・ゲージなども含めたHUD全体に重なります。
 * 　　中身の下  背景だけに重なり、顔・テキスト・ゲージなどは隠れません。
 *
 * ■対象選択のカーソル移動
 * 　列数指定（初期値）：
 * 　　標準と同じカーソル移動を、指定した列数の並びとして行います。
 * 　　移動は隊列順なので、ウィンドウをどこに置いても全員を選べます。
 * 　　初期配置（上・右・下・左）と列数4では、左右キーで時計回りに動きます。
 * 　方向で最寄りのウィンドウ：
 * 　　押した方向にあるウィンドウの中から最も近いものへ移動します。
 * 　　その方向に何も無い場合、左右キーは隊列の前後へ移動し、上下キーは
 * 　　動きません。配置によっては選べないウィンドウが出る場合があるので、
 * 　　使う場合は全員を選べるか確認してください。
 * 　どちらの方式でも、HUDウィンドウのクリックで選択・決定、右クリックで
 * 　キャンセルできます。
 *
 * ■表示・非表示
 * 　戦闘開始時、HUDはスライド量の分ずれた位置から透明な状態で動いて
 * 　表示されます。以下の間は同じ動きで隠れます。
 * 　　・メッセージ表示中（メッセージ中は隠す がONの時）
 * 　　・非表示スイッチがONの間
 * 　　・標準ステータスが隠れる場面（標準ステータスの非表示に従う がONの時）
 * 　　・戦闘終了時
 *
 * ■初期値について
 * 　初期値は標準のバトルステータス（「戦闘画面でTPを表示」ON、ターン制）と
 * 　同じ位置になっています。「戦闘画面でTPを表示」をOFFにしている場合、
 * 　標準では以下のように下へずれるので、合わせる場合は変更してください。
 * 　　顔グラフィック 縦幅 98 → 122
 * 　　名前テキスト   Y 82 → 106
 * 　　タイムゲージ   Y 88 → 112
 * 　　HPゲージ       Y 112 → 136
 * 　　MPゲージ       Y 136 → 160
 *
 * ■デプロイ時の注意
 * 　「未使用ファイルを含まない」でデプロイした場合は、出力先にこのプラグイン
 * 　で使う画像が残っているか確認してください。特に式の中だけで指定した画像
 * 　（表示ピクチャ）はエディタが使用中と判断できないため、除外されていた
 * 　場合は手動でコピーしてください。
 *
 * ■フォント
 * 　フォントを変えた場合、一度の読み込みでは表示されない可能性があります。
 * 　デフォルトの数字フォントは rmmz-numberfont、通常フォントは
 * 　rmmz-mainfont を指定してください。
 * 　他のフォントを使用する場合は kzmz_FontRegistration を導入してください。
 *
 * 更新履歴
 * v1.00 - 新規作成（v0.2を全面改修）
 * v1.01 - 文字の右余白を追加（斜体フォントなどで文字の右端が欠ける対策）
 * v1.02 - 画像の読み込み先を img/battlehud に変更（画像フォルダで変更可）
 * v1.03 - 強調表示のピクチャを、標準カーソルと置き換わるカーソル画像に変更
 * 　　　  カーソル画像の合成方法（通常・加算・乗算）と重なり順を追加
 * 　　　  背景画像とカーソル画像を img 内のどこからでも選べるように変更
 * 　　　  （以前のバージョンで指定していた場合は選び直してください）
 */

/*~struct~HudPosition:
 * @param x
 * @text X
 * @desc ウィンドウ左上のX座標。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param y
 * @text Y
 * @desc ウィンドウ左上のY座標。
 * @type number
 * @min -9999
 * @default 0
 */

/*~struct~HudFace:
 * @param x
 * @text X
 * @desc 顔グラフィックのX座標（内側領域基準）。マイナスで非表示。
 * @type number
 * @min -1
 * @default -1
 *
 * @param y
 * @text Y
 * @desc 顔グラフィックのY座標（内側領域基準）。マイナスで非表示。
 * @type number
 * @min -1
 * @default -1
 *
 * @param width
 * @text 横幅
 * @desc 表示する横幅。顔グラフィックより小さい場合は中央を切り抜きます。
 * @type number
 * @min 1
 * @default 144
 *
 * @param height
 * @text 縦幅
 * @desc 表示する縦幅。顔グラフィックより小さい場合は中央を切り抜きます。
 * @type number
 * @min 1
 * @default 144
 *
 * @param condition
 * @text 表示条件
 * @desc 表示する条件の式（a＝アクター）。空欄で常に表示。
 * @type string
 * @default
 */

/*~struct~HudText:
 * @param expression
 * @text 表示内容
 * @desc 表示する内容の式（a＝アクター）。例：a.name()
 * @type string
 * @default
 *
 * @param x
 * @text X
 * @desc X座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param y
 * @text Y
 * @desc Y座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param width
 * @text 横幅
 * @desc テキストの表示幅。-1で内側領域の右端まで。
 * @type number
 * @min -1
 * @default -1
 *
 * @param align
 * @text 揃え
 * @desc 表示幅の中での揃え。
 * @type select
 * @option 左揃え
 * @value left
 * @option 中央揃え
 * @value center
 * @option 右揃え
 * @value right
 * @default left
 *
 * @param fontSize
 * @text 文字サイズ
 * @desc 文字サイズ。-1で標準。
 * @type number
 * @min -1
 * @default -1
 *
 * @param textColor
 * @text 文字色
 * @desc パレット番号・CSS色・色を返す式のどれか。空欄か-1で標準。
 * @type string
 * @default -1
 *
 * @param outlineColor
 * @text 縁取り色
 * @desc パレット番号・CSS色・色を返す式のどれか。空欄か-1で標準。
 * @type string
 * @default -1
 *
 * @param fontFace
 * @text フォント名
 * @desc フォント名。空欄で標準。
 * @type string
 * @default
 *
 * @param useTextEx
 * @text 制御文字を使う
 * @desc \C[n] \I[n] \V[n] などの制御文字を使うか。
 * @type boolean
 * @on 使う
 * @off 使わない
 * @default false
 *
 * @param layer
 * @text 表示レイヤー
 * @desc ゲージ・ステートアイコンの下に描くか上に描くか。
 * @type select
 * @option 下層（ゲージの下）
 * @value 0
 * @option 上層（ゲージの上）
 * @value 1
 * @default 0
 *
 * @param condition
 * @text 表示条件
 * @desc 表示する条件の式（a＝アクター）。空欄で常に表示。
 * @type string
 * @default
 */

/*~struct~HudPicture:
 * @param expression
 * @text ファイル名
 * @desc 画像フォルダ内の画像のファイル名を返す式（a＝アクター）。固定名は "Actor1" のように引用符で囲む。
 * @type string
 * @default
 *
 * @param x
 * @text X
 * @desc X座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param y
 * @text Y
 * @desc Y座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param layer
 * @text 表示レイヤー
 * @desc ゲージ・ステートアイコンの下に描くか上に描くか。
 * @type select
 * @option 下層（ゲージの下）
 * @value 0
 * @option 上層（ゲージの上）
 * @value 1
 * @default 0
 *
 * @param condition
 * @text 表示条件
 * @desc 表示する条件の式（a＝アクター）。空欄で常に表示。
 * @type string
 * @default
 */

/*~struct~HudGauge:
 * @param type
 * @text 種類
 * @desc HP/MP/TP/タイムは標準のゲージと同じ動き。カスタムは現在値・最大値の式を使います。
 * @type select
 * @option HP
 * @value hp
 * @option MP
 * @value mp
 * @option TP
 * @value tp
 * @option タイム（TPB）
 * @value time
 * @option カスタム
 * @value custom
 * @default custom
 *
 * @param current
 * @text 現在値（カスタム）
 * @desc 種類がカスタムの時の現在値の式（a＝アクター）。例：$gameVariables.value(5)
 * @type string
 * @default
 *
 * @param max
 * @text 最大値（カスタム）
 * @desc 種類がカスタムの時の最大値の式（a＝アクター）。例：100
 * @type string
 * @default
 *
 * @param x
 * @text X
 * @desc X座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param y
 * @text Y
 * @desc Y座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param width
 * @text 横幅
 * @desc ラベルを含めたゲージ全体の横幅。標準は128。
 * @type number
 * @min 1
 * @default 128
 *
 * @param height
 * @text 縦幅
 * @desc ゲージ本体の太さ。標準は12。
 * @type number
 * @min 1
 * @default 12
 *
 * @param color1
 * @text ゲージ色1
 * @desc グラデーション左側の色。空欄で標準。
 * @type string
 * @default
 *
 * @param color2
 * @text ゲージ色2
 * @desc グラデーション右側の色。空欄で標準。
 * @type string
 * @default
 *
 * @param backColor
 * @text 背景色
 * @desc ゲージ背景の色。空欄で標準。
 * @type string
 * @default
 *
 * @param label
 * @text ラベル
 * @desc ゲージ左に表示する文字。空欄の場合、HP/MP/TPは用語のまま、カスタムはラベル無し。
 * @type string
 * @default
 *
 * @param valueMode
 * @text 数値表示
 * @desc ゲージ右側に表示する数値。
 * @type select
 * @option 表示しない
 * @value none
 * @option 現在値
 * @value current
 * @option 現在値/最大値
 * @value currentMax
 * @default current
 *
 * @param valueColor
 * @text 数値の色
 * @desc 数値の色。空欄で標準（HPはピンチ時の色が変わります）。
 * @type string
 * @default
 *
 * @param valueFontSize
 * @text 数値の文字サイズ
 * @desc 数値の文字サイズ。-1で標準。
 * @type number
 * @min -1
 * @default -1
 *
 * @param condition
 * @text 表示条件
 * @desc 表示する条件の式（a＝アクター）。空欄で常に表示。
 * @type string
 * @default
 */

/*~struct~HudStates:
 * @param x
 * @text X
 * @desc 1つ目のアイコン左上のX座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param y
 * @text Y
 * @desc 1つ目のアイコン左上のY座標（内側領域基準）。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param maxIcons
 * @text 最大表示数
 * @desc 同時に表示するアイコンの最大数。0で表示しません。
 * @type number
 * @min 0
 * @default 1
 *
 * @param direction
 * @text 並べる方向
 * @desc アイコンを並べる方向。
 * @type select
 * @option 横
 * @value horizontal
 * @option 縦
 * @value vertical
 * @default horizontal
 *
 * @param spacing
 * @text 間隔
 * @desc アイコン同士の間隔。
 * @type number
 * @min -99
 * @default 0
 *
 * @param interval
 * @text 切替間隔
 * @desc 最大表示数より多い時、アイコンを1つ送るまでのフレーム数。
 * @type number
 * @min 1
 * @default 40
 *
 * @param includeBuffs
 * @text 強化・弱体を含む
 * @desc 能力強化・弱体のアイコンも表示するか。
 * @type boolean
 * @on 含む
 * @off 含まない
 * @default true
 *
 * @param showTurns
 * @text 残りターンを表示
 * @desc アイコンの右下に残りターン数を表示するか。
 * @type boolean
 * @on 表示する
 * @off 表示しない
 * @default false
 *
 * @param turnFontSize
 * @text ターン数の文字サイズ
 * @desc 残りターン数の文字サイズ。
 * @type number
 * @min 1
 * @default 16
 */

/*~struct~HudHighlight:
 * @param cursor
 * @text 標準カーソル
 * @desc カーソル画像が空欄の時、ウィンドウスキンの標準カーソルを表示するか。カーソル画像を指定した場合は表示しません。
 * @type boolean
 * @on 表示する
 * @off 表示しない
 * @default true
 *
 * @param blink
 * @text 点滅
 * @desc カーソル（標準カーソル・カーソル画像）を点滅させるか。
 * @type boolean
 * @on 点滅する
 * @off 点滅しない
 * @default false
 *
 * @param offsetX
 * @text ずらすX
 * @desc 強調中にウィンドウを横にずらす量。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param offsetY
 * @text ずらすY
 * @desc 強調中にウィンドウを縦にずらす量。上へずらす場合はマイナス。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param picture
 * @text カーソル画像
 * @desc 標準カーソルの代わりに表示する画像（imgフォルダ内）。空欄で標準カーソルを使います。
 * @type file
 * @dir img
 * @default
 *
 * @param pictureX
 * @text カーソル画像X
 * @desc カーソル画像のX座標。0でHUDウィンドウの左上にそろいます。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param pictureY
 * @text カーソル画像Y
 * @desc カーソル画像のY座標。0でHUDウィンドウの左上にそろいます。
 * @type number
 * @min -9999
 * @default 0
 *
 * @param pictureBlend
 * @text カーソル画像の合成方法
 * @desc カーソル画像の重ね方。標準カーソルと同じ重ね方は「通常」です。
 * @type select
 * @option 通常
 * @value normal
 * @option 加算
 * @value add
 * @option 乗算
 * @value multiply
 * @default normal
 *
 * @param pictureLayer
 * @text カーソル画像の重なり順
 * @desc カーソル画像をウィンドウの中身（顔・テキスト・ゲージなど）の上と下のどちらに表示するか。
 * @type select
 * @option 中身の上
 * @value over
 * @option 中身の下（標準カーソルと同じ）
 * @value under
 * @default over
 */

(() => {
    "use strict";
    const script = "kzmz_BattleHud";
    const parameters = PluginManager.parameters(script);

    //=========================================================================
    // パラメータ読み込み
    //=========================================================================
    const toStr = value => (value === undefined || value === null ? "" : String(value));

    const toNumber = (value, fallback) => {
        if (value === undefined || value === null || value === "") return fallback;
        const n = Number(value);
        return isNaN(n) ? fallback : n;
    };

    const toBool = (value, fallback) => {
        if (value === undefined || value === null || value === "") return fallback;
        return value === true || value === "true";
    };

    const parseStruct = (value, fallback) => {
        if (!value) return fallback;
        try {
            return JSON.parse(value);
        } catch (e) {
            console.error(`[${script}] パラメータの読み込みに失敗しました: ${value}`, e);
            return fallback;
        }
    };

    const parseStructArray = value => {
        const list = parseStruct(value, []);
        return Array.isArray(list) ? list.map(e => parseStruct(e, {})) : [];
    };

    // 式は読み込み時に一度だけ関数化し、毎フレームの評価で再解析しない。
    // （他のkzmzプラグインの eval と同じく、任意のJavaScript式が書ける機能）
    const compileExpression = (source, label) => {
        const src = toStr(source).trim().replace(/;+\s*$/, "");
        if (!src) return null;
        let fn = null;
        try {
            fn = new Function("a", "return (\n" + src + "\n);");
        } catch (e) {
            console.error(`[${script}] 式の構文エラー（${label}）: ${src}`, e);
            return () => undefined;
        }
        let reported = false;
        return a => {
            try {
                return fn(a);
            } catch (e) {
                if (!reported) {
                    reported = true;
                    console.error(`[${script}] 式の実行エラー（${label}）: ${src}`, e);
                }
                return undefined;
            }
        };
    };

    // 色：パレット番号 / CSS色 / 色を返す式。空欄・-1 は null（標準色）。
    const compileColor = (source, label) => {
        const src = toStr(source).trim();
        if (src === "" || src === "-1") return null;
        if (/^\d+$/.test(src)) {
            const index = Number(src);
            return () => ColorManager.textColor(index);
        }
        if (/^(#|rgba?\(|hsla?\()/i.test(src)) {
            return () => src;
        }
        const fn = compileExpression(src, label);
        return a => {
            const color = fn(a);
            if (color === undefined || color === null || color === "") return null;
            return typeof color === "number" ? ColorManager.textColor(color) : String(color);
        };
    };

    const isShown = (def, a) => !def.condition || !!def.condition(a);

    const _windowPositions = parseStructArray(parameters["WindowPositions"]).map(p => ({
        x: toNumber(p.x, 0),
        y: toNumber(p.y, 0)
    }));
    const _windowWidth = Math.max(1, toNumber(parameters["WindowWidth"], 166));
    const _windowHeight = Math.max(1, toNumber(parameters["WindowHeight"], 210));
    const _windowPadding = Math.max(0, toNumber(parameters["WindowPadding"], 8));

    // 画像フォルダ：img/ 内のサブフォルダ。区切りの \ は / に、先頭の img/ と前後の / は取り除く。
    const _imageFolder =
        toStr(parameters["ImageFolder"])
            .trim()
            .replace(/\\/g, "/")
            .replace(/^\/+|\/+$/g, "")
            .replace(/^img\//i, "")
            .replace(/\/+$/g, "") || "battlehud";
    const _imageFolderPath = "img/" + Utils.encodeURI(_imageFolder) + "/";

    // 表示ピクチャは画像フォルダから、背景画像とカーソル画像は img からのパスで読み込む
    const loadHudImage = name => ImageManager.loadBitmap(_imageFolderPath, name);
    const loadBackImage = name => ImageManager.loadBitmap("img/", name);
    const loadCursorImage = name => ImageManager.loadBitmap("img/", name);

    const _backgroundImage = toStr(parameters["BackgroundImage"]).trim();
    const _itemBackground = toBool(parameters["ItemBackground"], true);

    const _face = (raw => ({
        x: toNumber(raw.x, -1),
        y: toNumber(raw.y, -1),
        width: Math.max(1, toNumber(raw.width, 144)),
        height: Math.max(1, toNumber(raw.height, 144)),
        condition: compileExpression(raw.condition, "顔グラフィック/表示条件")
    }))(parseStruct(parameters["Face"], {}));
    _face.enabled = _face.x >= 0 && _face.y >= 0;

    const _texts = parseStructArray(parameters["TextElements"]).map((raw, i) => {
        const label = `表示テキスト${i + 1}`;
        return {
            value: compileExpression(raw.expression, `${label}/表示内容`),
            x: toNumber(raw.x, 0),
            y: toNumber(raw.y, 0),
            width: toNumber(raw.width, -1),
            align: ["left", "center", "right"].includes(raw.align) ? raw.align : "left",
            fontSize: toNumber(raw.fontSize, -1),
            textColor: compileColor(raw.textColor, `${label}/文字色`),
            outlineColor: compileColor(raw.outlineColor, `${label}/縁取り色`),
            fontFace: toStr(raw.fontFace).trim(),
            textEx: toBool(raw.useTextEx, false),
            layer: toNumber(raw.layer, 0) === 1 ? 1 : 0,
            condition: compileExpression(raw.condition, `${label}/表示条件`)
        };
    });

    const _pictures = parseStructArray(parameters["PictureElements"]).map((raw, i) => {
        const label = `表示ピクチャ${i + 1}`;
        return {
            name: compileExpression(raw.expression, `${label}/ファイル名`),
            x: toNumber(raw.x, 0),
            y: toNumber(raw.y, 0),
            layer: toNumber(raw.layer, 0) === 1 ? 1 : 0,
            condition: compileExpression(raw.condition, `${label}/表示条件`)
        };
    });

    const _gauges = parseStructArray(parameters["GaugeElements"]).map((raw, i) => {
        const label = `表示ゲージ${i + 1}`;
        return {
            type: ["hp", "mp", "tp", "time", "custom"].includes(raw.type) ? raw.type : "custom",
            current: compileExpression(raw.current, `${label}/現在値`),
            max: compileExpression(raw.max, `${label}/最大値`),
            x: toNumber(raw.x, 0),
            y: toNumber(raw.y, 0),
            width: Math.max(1, toNumber(raw.width, 128)),
            height: Math.max(1, toNumber(raw.height, 12)),
            color1: compileColor(raw.color1, `${label}/ゲージ色1`),
            color2: compileColor(raw.color2, `${label}/ゲージ色2`),
            backColor: compileColor(raw.backColor, `${label}/背景色`),
            label: toStr(raw.label),
            valueMode: ["none", "current", "currentMax"].includes(raw.valueMode) ? raw.valueMode : "current",
            valueColor: compileColor(raw.valueColor, `${label}/数値の色`),
            valueFontSize: toNumber(raw.valueFontSize, -1),
            condition: compileExpression(raw.condition, `${label}/表示条件`)
        };
    });

    const _states = (raw => ({
        x: toNumber(raw.x, 110),
        y: toNumber(raw.y, 4),
        maxIcons: Math.max(0, toNumber(raw.maxIcons, 1)),
        vertical: raw.direction === "vertical",
        spacing: toNumber(raw.spacing, 0),
        interval: Math.max(1, toNumber(raw.interval, 40)),
        includeBuffs: toBool(raw.includeBuffs, true),
        showTurns: toBool(raw.showTurns, false),
        turnFontSize: Math.max(1, toNumber(raw.turnFontSize, 16))
    }))(parseStruct(parameters["States"], {}));

    const _blendModes = {
        normal: PIXI.BLEND_MODES.NORMAL,
        add: PIXI.BLEND_MODES.ADD,
        multiply: PIXI.BLEND_MODES.MULTIPLY
    };

    const buildHighlight = (raw, blinkDefault) => ({
        cursor: toBool(raw.cursor, true),
        blink: toBool(raw.blink, blinkDefault),
        offsetX: toNumber(raw.offsetX, 0),
        offsetY: toNumber(raw.offsetY, 0),
        picture: toStr(raw.picture).trim(),
        pictureX: toNumber(raw.pictureX, 0),
        pictureY: toNumber(raw.pictureY, 0),
        pictureBlend: _blendModes[raw.pictureBlend] || _blendModes.normal,
        pictureUnder: raw.pictureLayer === "under"
    });
    const _inputHighlight = buildHighlight(parseStruct(parameters["InputHighlight"], {}), false);
    const _targetHighlight = buildHighlight(parseStruct(parameters["TargetHighlight"], {}), true);

    const _textMargin = Math.max(0, toNumber(parameters["TextMargin"], 0));
    const _cursorMode = toNumber(parameters["CursorMode"], 0) === 1 ? 1 : 0;
    const _selectCols = Math.max(1, toNumber(parameters["SelectCols"], 4));
    const _slideX = toNumber(parameters["SlideX"], 0);
    const _slideY = toNumber(parameters["SlideY"], 60);
    const _slideDuration = Math.max(0, toNumber(parameters["SlideDuration"], 20));
    const _slideDelay = Math.max(0, toNumber(parameters["SlideDelay"], 0));
    const _hideOnMessage = toBool(parameters["HideOnMessage"], true);
    const _followStatusHide = toBool(parameters["FollowStatusHide"], false);
    const _hideSwitch = toNumber(parameters["HideSwitch"], 0);

    const homePosition = slot => _windowPositions[slot] || { x: 0, y: 0 };

    const approach = (value, target) => {
        if (value === target) return value;
        const step = Math.max(1, Math.abs(target - value) / 4);
        return value < target ? Math.min(target, value + step) : Math.max(target, value - step);
    };

    // コアのカーソル点滅（Window.prototype._makeCursorAlpha）と同じ周期
    const blinkAlpha = count => {
        const c = count % 40;
        return c < 20 ? 1 - c / 32 : 1 - (40 - c) / 32;
    };

    //=========================================================================
    // Sprite_kzHudGauge : 任意の値を扱えるゲージ
    //=========================================================================
    function Sprite_kzHudGauge() {
        this.initialize(...arguments);
    }

    Sprite_kzHudGauge.prototype = Object.create(Sprite_Gauge.prototype);
    Sprite_kzHudGauge.prototype.constructor = Sprite_kzHudGauge;

    Sprite_kzHudGauge.prototype.initialize = function(def) {
        this._kzDef = def;
        Sprite_Gauge.prototype.initialize.call(this);
    };

    Sprite_kzHudGauge.prototype.isPreset = function() {
        return this._kzDef.type !== "custom";
    };

    Sprite_kzHudGauge.prototype.setupBattler = function(battler) {
        this._battler = battler;
        this._statusType = this._kzDef.type;
        this._value = NaN;
        this._maxValue = NaN;
        this._targetValue = NaN;
        this._targetMaxValue = NaN;
        this._duration = 0;
        this._kzLookKey = null;
        this.setBlendColor([0, 0, 0, 0]);
        this.bitmap.clear();
        if (battler) {
            this.updateBitmap();
        }
    };

    Sprite_kzHudGauge.prototype.update = function() {
        if (this._battler) {
            Sprite_Gauge.prototype.update.call(this);
        }
    };

    // コアのゲージは値が変わった時だけ描き直す。戦闘開始前に作られるHUDでは
    // 有効判定（TPは戦闘中のみ有効）や色の式が後から変わるため、それらの変化でも描き直す。
    Sprite_kzHudGauge.prototype.updateBitmap = function() {
        Sprite_Gauge.prototype.updateBitmap.call(this);
        const lookKey = [
            this.isValid(),
            this.label(),
            this.gaugeColor1(),
            this.gaugeColor2(),
            this.gaugeBackColor(),
            this.valueColor()
        ].join("|");
        if (lookKey !== this._kzLookKey) {
            this._kzLookKey = lookKey;
            this.redraw();
        }
    };

    // 実際のビットマップだけを「文字の右余白」の分広げる。
    // 配置の計算は bitmapWidth()（設定した横幅）のままなので、文字の位置は変わらない。
    Sprite_kzHudGauge.prototype.createBitmap = function() {
        this.bitmap = new Bitmap(this.bitmapWidth() + _textMargin, this.bitmapHeight());
    };

    Sprite_kzHudGauge.prototype.bitmapWidth = function() {
        return this._kzDef.width;
    };

    Sprite_kzHudGauge.prototype.gaugeHeight = function() {
        return this._kzDef.height;
    };

    Sprite_kzHudGauge.prototype.textHeight = function() {
        return Math.max(24, this._kzDef.height);
    };

    Sprite_kzHudGauge.prototype.bitmapHeight = function() {
        return this.textHeight() + 8;
    };

    Sprite_kzHudGauge.prototype.gaugeX = function() {
        if (this._statusType === "time") return 0;
        if (this.isPreset() && !this._kzDef.label) {
            return Sprite_Gauge.prototype.gaugeX.call(this);
        }
        const label = this.label();
        if (!label) return 0;
        this.setupLabelFont();
        return Math.ceil(this.bitmap.measureTextWidth(label)) + 6;
    };

    Sprite_kzHudGauge.prototype.currentValue = function() {
        if (this.isPreset()) return Sprite_Gauge.prototype.currentValue.call(this);
        if (!this._battler || !this._kzDef.current) return NaN;
        return Number(this._kzDef.current(this._battler));
    };

    Sprite_kzHudGauge.prototype.currentMaxValue = function() {
        if (this.isPreset()) return Sprite_Gauge.prototype.currentMaxValue.call(this);
        if (!this._battler || !this._kzDef.max) return NaN;
        return Number(this._kzDef.max(this._battler));
    };

    Sprite_kzHudGauge.prototype.isValid = function() {
        if (this.isPreset()) return Sprite_Gauge.prototype.isValid.call(this);
        return !!this._battler;
    };

    Sprite_kzHudGauge.prototype.label = function() {
        if (this._kzDef.label) return this._kzDef.label;
        return this.isPreset() ? Sprite_Gauge.prototype.label.call(this) : "";
    };

    Sprite_kzHudGauge.prototype.kzColor = function(colorFn, fallback) {
        const color = colorFn ? colorFn(this._battler) : null;
        return color || fallback.call(this);
    };

    Sprite_kzHudGauge.prototype.gaugeBackColor = function() {
        return this.kzColor(this._kzDef.backColor, Sprite_Gauge.prototype.gaugeBackColor);
    };

    Sprite_kzHudGauge.prototype.gaugeColor1 = function() {
        return this.kzColor(this._kzDef.color1, Sprite_Gauge.prototype.gaugeColor1);
    };

    Sprite_kzHudGauge.prototype.gaugeColor2 = function() {
        return this.kzColor(this._kzDef.color2, Sprite_Gauge.prototype.gaugeColor2);
    };

    Sprite_kzHudGauge.prototype.valueColor = function() {
        return this.kzColor(this._kzDef.valueColor, Sprite_Gauge.prototype.valueColor);
    };

    Sprite_kzHudGauge.prototype.valueFontSize = function() {
        const size = this._kzDef.valueFontSize;
        return size >= 0 ? size : Sprite_Gauge.prototype.valueFontSize.call(this);
    };

    Sprite_kzHudGauge.prototype.redraw = function() {
        this.bitmap.clear();
        const currentValue = this.currentValue();
        if (isNaN(currentValue)) return;
        this.drawGauge();
        if (this._statusType === "time") return;
        if (this.label()) {
            this.drawLabel();
        }
        if (this.isValid() && this._kzDef.valueMode !== "none") {
            this.drawValue();
        }
    };

    Sprite_kzHudGauge.prototype.drawValue = function() {
        if (this.isPreset() && this._kzDef.valueMode === "current") {
            Sprite_Gauge.prototype.drawValue.call(this);
            return;
        }
        const format = value => (isNaN(value) ? "" : Math.floor(value));
        let text = format(this.currentValue());
        if (this._kzDef.valueMode === "currentMax") {
            text = text + "/" + format(this.currentMaxValue());
        }
        this.setupValueFont();
        this.bitmap.drawText(text, 0, 0, this.bitmapWidth(), this.textHeight(), "right");
    };

    //=========================================================================
    // Sprite_kzHudStateIcons : ローテーション表示するステートアイコン
    //=========================================================================
    function Sprite_kzHudStateIcons() {
        this.initialize(...arguments);
    }

    Sprite_kzHudStateIcons.prototype = Object.create(Sprite.prototype);
    Sprite_kzHudStateIcons.prototype.constructor = Sprite_kzHudStateIcons;

    Sprite_kzHudStateIcons.prototype.initialize = function(def) {
        Sprite.prototype.initialize.call(this);
        this._kzDef = def;
        this._battler = null;
        this._entries = [];
        this._listKey = "";
        this._offset = 0;
        this._count = 0;
        this.createIconSprites();
    };

    Sprite_kzHudStateIcons.prototype.createIconSprites = function() {
        const def = this._kzDef;
        const iw = ImageManager.iconWidth;
        const ih = ImageManager.iconHeight;
        this._iconSprites = [];
        for (let i = 0; i < def.maxIcons; i++) {
            const icon = new Sprite(ImageManager.loadSystem("IconSet"));
            icon.setFrame(0, 0, 0, 0);
            if (def.vertical) {
                icon.y = i * (ih + def.spacing);
            } else {
                icon.x = i * (iw + def.spacing);
            }
            icon.visible = false;
            this.addChild(icon);
            this._iconSprites.push(icon);
        }
        // ターン数は全アイコンより上に置き、右余白の部分が隣のアイコンに隠れないようにする
        if (def.showTurns) {
            for (const icon of this._iconSprites) {
                const turnSprite = new Sprite(new Bitmap(iw + _textMargin, ih));
                turnSprite.move(icon.x, icon.y);
                turnSprite.visible = false;
                icon._kzTurnSprite = turnSprite;
                icon._kzTurns = -1;
                this.addChild(turnSprite);
            }
        }
    };

    Sprite_kzHudStateIcons.prototype.setBattler = function(battler) {
        this._battler = battler;
        this._entries = [];
        this._listKey = "";
        this._offset = 0;
        this._count = 0;
        this.updateIcons();
    };

    Sprite_kzHudStateIcons.prototype.update = function() {
        Sprite.prototype.update.call(this);
        this.updateEntries();
        this.updateRotation();
        this.updateIcons();
    };

    // コアの allIcons() と同じ順（ステート → 強化・弱体）で残りターンも保持
    Sprite_kzHudStateIcons.prototype.makeEntries = function() {
        const a = this._battler;
        const list = [];
        if (!a) return list;
        for (const state of a.states()) {
            if (state.iconIndex > 0) {
                const turns = state.autoRemovalTiming > 0 ? a._stateTurns[state.id] || 0 : 0;
                list.push({ icon: state.iconIndex, turns: turns });
            }
        }
        if (this._kzDef.includeBuffs) {
            for (let i = 0; i < a._buffs.length; i++) {
                if (a._buffs[i] !== 0) {
                    list.push({ icon: a.buffIconIndex(a._buffs[i], i), turns: a._buffTurns[i] || 0 });
                }
            }
        }
        return list;
    };

    Sprite_kzHudStateIcons.prototype.updateEntries = function() {
        const list = this.makeEntries();
        const key = list.map(e => e.icon).join(",");
        if (key !== this._listKey) {
            this._listKey = key;
            // 追加・解除の時は送り位置を保ち、表示が跳ばないようにする
            this._offset = list.length > 0 ? this._offset % list.length : 0;
        }
        this._entries = list;
    };

    Sprite_kzHudStateIcons.prototype.updateRotation = function() {
        const n = this._entries.length;
        if (n > this._kzDef.maxIcons) {
            this._count++;
            if (this._count >= this._kzDef.interval) {
                this._count = 0;
                this._offset = (this._offset + 1) % n;
            }
        } else {
            this._count = 0;
            this._offset = 0;
        }
    };

    Sprite_kzHudStateIcons.prototype.updateIcons = function() {
        const entries = this._entries;
        const n = entries.length;
        const iw = ImageManager.iconWidth;
        const ih = ImageManager.iconHeight;
        this._iconSprites.forEach((sprite, i) => {
            if (i < n) {
                const entry = entries[(this._offset + i) % n];
                sprite.setFrame((entry.icon % 16) * iw, Math.floor(entry.icon / 16) * ih, iw, ih);
                sprite.visible = true;
                this.updateTurnSprite(sprite, entry.turns);
            } else {
                sprite.visible = false;
            }
            if (sprite._kzTurnSprite) {
                sprite._kzTurnSprite.visible = sprite.visible;
            }
        });
    };

    Sprite_kzHudStateIcons.prototype.updateTurnSprite = function(sprite, turns) {
        if (!sprite._kzTurnSprite || sprite._kzTurns === turns) return;
        sprite._kzTurns = turns;
        const bitmap = sprite._kzTurnSprite.bitmap;
        bitmap.clear();
        if (turns > 0) {
            const size = this._kzDef.turnFontSize;
            const lineHeight = size + 4;
            bitmap.fontFace = $gameSystem.numberFontFace();
            bitmap.fontSize = size;
            bitmap.textColor = ColorManager.normalColor();
            bitmap.outlineColor = ColorManager.outlineColor();
            bitmap.outlineWidth = 3;
            bitmap.drawText(turns, 0, bitmap.height - lineHeight, ImageManager.iconWidth - 1, lineHeight, "right");
        }
    };

    //=========================================================================
    // Window_kzBattleHud : メンバー1人分のHUDウィンドウ
    //=========================================================================
    function Window_kzBattleHud() {
        this.initialize(...arguments);
    }

    Window_kzBattleHud.prototype = Object.create(Window_StatusBase.prototype);
    Window_kzBattleHud.prototype.constructor = Window_kzBattleHud;

    Window_kzBattleHud.prototype.initialize = function(slot) {
        this._slot = slot;
        this._actor = null;
        const home = homePosition(slot);
        Window_StatusBase.prototype.initialize.call(this, new Rectangle(home.x, home.y, _windowWidth, _windowHeight));
        this._homeX = home.x;
        this._homeY = home.y;
        this._showRate = 0;
        this._showTarget = false;
        this._showDelay = 0;
        this._offsetX = 0;
        this._offsetY = 0;
        this._blinkCount = 0;
        this._highlight = null;
        this._hudState = null;
        this._hudStateKey = null;
        this._hovered = false;
        this._pressed = false;
        this._actorWindow = null;
        this.createBackgroundPicture();
        this.createGaugeSprites();
        this.createStateSprite();
        this.createOverlaySprite();
        this.createHighlightSprites();
        this.deactivate();
        this.deselect();
        this.updateHudPosition();
    };

    Window_kzBattleHud.prototype.updatePadding = function() {
        this.padding = _windowPadding;
    };

    Window_kzBattleHud.prototype.maxItems = function() {
        return 1;
    };

    Window_kzBattleHud.prototype.maxCols = function() {
        return 1;
    };

    Window_kzBattleHud.prototype.itemHeight = function() {
        return this.innerHeight;
    };

    Window_kzBattleHud.prototype.rowSpacing = function() {
        return 0;
    };

    Window_kzBattleHud.prototype.contentsHeight = function() {
        return this.innerHeight;
    };

    Window_kzBattleHud.prototype.isScrollEnabled = function() {
        return false;
    };

    Window_kzBattleHud.prototype.setActorWindow = function(actorWindow) {
        this._actorWindow = actorWindow;
    };

    Window_kzBattleHud.prototype.createBackgroundPicture = function() {
        if (!_backgroundImage) return;
        this.setBackgroundType(2);
        this._kzBackSprite = new Sprite(loadBackImage(_backgroundImage));
        this.addChildToBack(this._kzBackSprite);
    };

    Window_kzBattleHud.prototype.createGaugeSprites = function() {
        this._gaugeSprites = _gauges.map(def => {
            const sprite = new Sprite_kzHudGauge(def);
            sprite.move(def.x, def.y);
            sprite.visible = false;
            this.addInnerChild(sprite);
            return sprite;
        });
    };

    Window_kzBattleHud.prototype.createStateSprite = function() {
        this._stateSprite = new Sprite_kzHudStateIcons(_states);
        this._stateSprite.move(_states.x, _states.y);
        this.addInnerChild(this._stateSprite);
    };

    // 上層（ゲージの上）のテキスト・ピクチャ用。ゲージ類より後に追加して重なり順を固定する。
    Window_kzBattleHud.prototype.createOverlaySprite = function() {
        const bitmap = new Bitmap(Math.max(1, this.innerWidth), Math.max(1, this.innerHeight));
        this._overlaySprite = new Sprite(bitmap);
        this.addInnerChild(this._overlaySprite);
    };

    Window_kzBattleHud.prototype.createHighlightSprites = function() {
        this._highlightSprites = {};
        for (const [type, def] of [["input", _inputHighlight], ["target", _targetHighlight]]) {
            if (def.picture) {
                const sprite = new Sprite(loadCursorImage(def.picture));
                sprite.move(def.pictureX, def.pictureY);
                sprite.blendMode = def.pictureBlend;
                sprite.visible = false;
                if (def.pictureUnder) {
                    this.addChildUnderContents(sprite);
                } else {
                    this.addChild(sprite);
                }
                this._highlightSprites[type] = sprite;
            }
        }
    };

    // 標準カーソルと同じ「項目背景の上・中身の下」に追加する。
    // 内側領域（_clientArea）はフィルターで別に合成され、その中では加算・乗算が
    // ウィンドウ背景に効かないため、項目背景ごと内側領域の外（すぐ下）に置く。
    Window_kzBattleHud.prototype.addChildUnderContents = function(sprite) {
        const back = this._contentsBackSprite;
        if (back.parent === this._clientArea) {
            back.move(this.padding, this.padding);
            this.addChildAt(back, this.getChildIndex(this._clientArea));
        }
        this.addChildAt(sprite, this.getChildIndex(this._clientArea));
    };

    Window_kzBattleHud.prototype.setActor = function(actor) {
        if (this._actor === actor) return;
        this._actor = actor;
        this._hudState = null;
        this._hudStateKey = null;
        for (const sprite of this._gaugeSprites) {
            sprite.setupBattler(actor);
        }
        this._stateSprite.setBattler(actor);
        if (!actor) {
            this.contents.clear();
            this.contentsBack.clear();
            this._overlaySprite.bitmap.clear();
        }
    };

    Window_kzBattleHud.prototype.update = function() {
        Window_StatusBase.prototype.update.call(this);
        this._blinkCount++;
        this.updateHudContents();
        this.updateGaugeVisibility();
        this.updateHighlight();
        this.updateShowRate();
        this.updateHudPosition();
        this.processHudTouch();
    };

    //-------------------------------------------------------------------------
    // 内容の評価と再描画（変化があった時だけ描き直す）
    //-------------------------------------------------------------------------
    Window_kzBattleHud.prototype.makeHudState = function() {
        const a = this._actor;
        const texts = _texts.map(def => {
            if (!isShown(def, a)) return { shown: false };
            return {
                shown: true,
                text: toStr(def.value ? def.value(a) : ""),
                color: def.textColor ? def.textColor(a) : null,
                outline: def.outlineColor ? def.outlineColor(a) : null
            };
        });
        const pictures = _pictures.map(def => {
            const name = isShown(def, a) ? toStr(def.name ? def.name(a) : "").trim() : "";
            const bitmap = name ? loadHudImage(name) : null;
            return { shown: !!name, name: name, bitmap: bitmap, ready: !!bitmap && bitmap.isReady() };
        });
        const faceShown = _face.enabled && isShown(_face, a);
        const face = {
            shown: faceShown,
            name: a.faceName(),
            index: a.faceIndex(),
            ready: faceShown && ImageManager.loadFace(a.faceName()).isReady()
        };
        return { texts: texts, pictures: pictures, face: face };
    };

    Window_kzBattleHud.prototype.makeHudStateKey = function(state) {
        return JSON.stringify([
            state.texts,
            state.pictures.map(p => [p.shown, p.name, p.ready]),
            state.face
        ]);
    };

    Window_kzBattleHud.prototype.updateHudContents = function() {
        if (!this._actor) return;
        if (this._showRate <= 0 && !this._showTarget && this._hudState) return;
        const state = this.makeHudState();
        const key = this.makeHudStateKey(state);
        if (key !== this._hudStateKey) {
            this._hudStateKey = key;
            this._hudState = state;
            this.paint();
        }
    };

    Window_kzBattleHud.prototype.paint = function() {
        this._overlaySprite.bitmap.clear();
        Window_StatusBase.prototype.paint.call(this);
    };

    Window_kzBattleHud.prototype.drawItemBackground = function(index) {
        if (_itemBackground) {
            Window_StatusBase.prototype.drawItemBackground.call(this, index);
        }
    };

    Window_kzBattleHud.prototype.drawItem = function(/*index*/) {
        const state = this._hudState;
        if (!this._actor || !state) return;
        this.drawHudPictures(state, 0);
        this.drawHudFace(state);
        this.drawHudTexts(state, 0);
        this.drawHudPictures(state, 1);
        this.drawHudTexts(state, 1);
    };

    // layer 1 は this.contents を一時的に上層ビットマップへ向けて描く。
    // （コンテンツスプライト自体のビットマップは差し替えない）
    Window_kzBattleHud.prototype.drawOnLayer = function(layer, drawer) {
        if (layer !== 1) {
            drawer();
            return;
        }
        const overlay = this._overlaySprite.bitmap;
        Object.defineProperty(this, "contents", {
            get: () => overlay,
            set: () => {},
            configurable: true
        });
        try {
            drawer();
        } finally {
            delete this.contents;
        }
    };

    Window_kzBattleHud.prototype.drawHudPictures = function(state, layer) {
        _pictures.forEach((def, i) => {
            const picture = state.pictures[i];
            if (def.layer !== layer || !picture.shown || !picture.ready) return;
            const bitmap = picture.bitmap;
            this.drawOnLayer(layer, () => {
                this.contents.blt(bitmap, 0, 0, bitmap.width, bitmap.height, def.x, def.y);
            });
        });
    };

    Window_kzBattleHud.prototype.drawHudFace = function(state) {
        if (!state.face.shown || !state.face.ready) return;
        this.drawActorFace(this._actor, _face.x, _face.y, _face.width, _face.height);
    };

    Window_kzBattleHud.prototype.drawHudTexts = function(state, layer) {
        _texts.forEach((def, i) => {
            const text = state.texts[i];
            if (def.layer !== layer || !text.shown || text.text === "") return;
            this.drawOnLayer(layer, () => this.drawHudText(def, text));
        });
    };

    Window_kzBattleHud.prototype.applyHudFont = function(def, text) {
        this.resetFontSettings();
        if (def.fontFace) this.contents.fontFace = def.fontFace;
        if (def.fontSize >= 0) this.contents.fontSize = def.fontSize;
        if (text.color) this.changeTextColor(text.color);
        if (text.outline) this.changeOutlineColor(text.outline);
    };

    Window_kzBattleHud.prototype.drawHudText = function(def, text) {
        const width = def.width >= 0 ? def.width : this.innerWidth - def.x;
        this.applyHudFont(def, text);
        if (def.textEx) {
            let x = def.x;
            if (def.align !== "left") {
                const measure = this.createTextState(text.text, 0, 0, width);
                measure.drawing = false;
                this.processAllText(measure);
                const space = Math.max(0, width - measure.outputWidth);
                x += def.align === "center" ? Math.floor(space / 2) : space;
                this.applyHudFont(def, text);
            }
            this.processAllText(this.createTextState(text.text, x, def.y, width));
        } else {
            this.drawText(text.text, def.x, def.y, width, def.align);
        }
        this.resetFontSettings();
    };

    Window_kzBattleHud.prototype.updateGaugeVisibility = function() {
        const a = this._actor;
        _gauges.forEach((def, i) => {
            this._gaugeSprites[i].visible = !!a && isShown(def, a);
        });
    };

    //-------------------------------------------------------------------------
    // 強調表示
    //-------------------------------------------------------------------------
    Window_kzBattleHud.prototype.highlightType = function() {
        const a = this._actor;
        if (!a) return null;
        if (this._actorWindow && this._actorWindow.active) {
            return a.isSelected() ? "target" : null;
        }
        return BattleManager.actor() === a ? "input" : null;
    };

    Window_kzBattleHud.prototype.updateHighlight = function() {
        const type = this.highlightType();
        const def = type === "input" ? _inputHighlight : type === "target" ? _targetHighlight : null;
        this._highlight = def;
        if (def && def.cursor && !def.picture) {
            if (this.index() !== 0) this.select(0);
        } else if (this.index() !== -1) {
            this.deselect();
        }
        this._offsetX = approach(this._offsetX, def ? def.offsetX : 0);
        this._offsetY = approach(this._offsetY, def ? def.offsetY : 0);
        for (const [spriteType, sprite] of Object.entries(this._highlightSprites)) {
            sprite.visible = spriteType === type;
            if (sprite.visible) {
                sprite.opacity = def.blink ? Math.round(255 * blinkAlpha(this._blinkCount)) : 255;
            }
        }
    };

    // HUDウィンドウはアクティブにならないため、コアの点滅（active時のみ）を自前の
    // カウンタで再現する。
    Window_kzBattleHud.prototype._makeCursorAlpha = function() {
        const baseAlpha = this.contentsOpacity / 255;
        if (this._highlight && this._highlight.blink) {
            return baseAlpha - (1 - blinkAlpha(this._blinkCount));
        }
        return baseAlpha;
    };

    //-------------------------------------------------------------------------
    // 表示・非表示（スライドとフェード）
    //-------------------------------------------------------------------------
    Window_kzBattleHud.prototype.setHudShown = function(shown) {
        if (this._showTarget !== shown) {
            this._showTarget = shown;
            this._showDelay = _slideDelay * this._slot;
        }
    };

    Window_kzBattleHud.prototype.updateShowRate = function() {
        if (this._showDelay > 0) {
            this._showDelay--;
            return;
        }
        const target = this._showTarget ? 1 : 0;
        if (this._showRate !== target) {
            const step = _slideDuration > 0 ? 1 / _slideDuration : 1;
            if (target > this._showRate) {
                this._showRate = Math.min(1, this._showRate + step);
            } else {
                this._showRate = Math.max(0, this._showRate - step);
            }
        }
    };

    Window_kzBattleHud.prototype.updateHudPosition = function() {
        const eased = 1 - Math.pow(1 - this._showRate, 2);
        this.x = Math.round(this._homeX + _slideX * (1 - eased) + this._offsetX);
        this.y = Math.round(this._homeY + _slideY * (1 - eased) + this._offsetY);
        this.alpha = this._showRate;
        this.visible = !!this._actor && this._showRate > 0;
    };

    Window_kzBattleHud.prototype.centerX = function() {
        return this._homeX + this.width / 2;
    };

    Window_kzBattleHud.prototype.centerY = function() {
        return this._homeY + this.height / 2;
    };

    //-------------------------------------------------------------------------
    // タッチ操作：敵スプライトと同じく $gameTemp のタッチ対象として通知し、
    // 選択・決定はコアの Window_BattleActor.processTouch に任せる。
    //-------------------------------------------------------------------------
    Window_kzBattleHud.prototype.processHudTouch = function() {
        const actorWindow = this._actorWindow;
        if (!this._actor || !this.visible || this._showRate < 1 || !actorWindow || !actorWindow.isOpenAndActive()) {
            this._hovered = false;
            this._pressed = false;
            return;
        }
        if (this.isHudTouched()) {
            if (!this._hovered && TouchInput.isHovered()) {
                this._hovered = true;
                $gameTemp.setTouchState(this._actor, "select");
            }
            if (TouchInput.isTriggered()) {
                this._pressed = true;
                $gameTemp.setTouchState(this._actor, "select");
            }
        } else {
            this._hovered = false;
            this._pressed = false;
        }
        if (this._pressed && TouchInput.isReleased()) {
            this._pressed = false;
            $gameTemp.setTouchState(this._actor, "click");
        }
    };

    Window_kzBattleHud.prototype.isHudTouched = function() {
        const touchPos = new Point(TouchInput.x, TouchInput.y);
        const localPos = this.worldTransform.applyInverse(touchPos);
        return localPos.x >= 0 && localPos.y >= 0 && localPos.x < this.width && localPos.y < this.height;
    };

    //=========================================================================
    // Sprite_kzBattleHudLayer : HUDウィンドウ全体を管理するレイヤー
    //=========================================================================
    function Sprite_kzBattleHudLayer() {
        this.initialize(...arguments);
    }

    Sprite_kzBattleHudLayer.prototype = Object.create(Sprite.prototype);
    Sprite_kzBattleHudLayer.prototype.constructor = Sprite_kzBattleHudLayer;

    Sprite_kzBattleHudLayer.prototype.initialize = function(scene) {
        Sprite.prototype.initialize.call(this);
        this._scene = scene;
        this._hudWindows = [];
        this.preloadImages();
        this.syncMembers();
    };

    Sprite_kzBattleHudLayer.prototype.preloadImages = function() {
        if (_backgroundImage) {
            loadBackImage(_backgroundImage);
        }
        for (const def of [_inputHighlight, _targetHighlight]) {
            if (def.picture) loadCursorImage(def.picture);
        }
        for (const actor of $gameParty.battleMembers()) {
            ImageManager.loadFace(actor.faceName());
            for (const def of _pictures) {
                const name = toStr(def.name ? def.name(actor) : "").trim();
                if (name) loadHudImage(name);
            }
        }
    };

    Sprite_kzBattleHudLayer.prototype.update = function() {
        this.syncMembers();
        this.updateHudShown();
        Sprite.prototype.update.call(this);
    };

    // 戦闘メンバーの増減・入れ替えに追従する（kzmz_SummonActor 等も含む）
    Sprite_kzBattleHudLayer.prototype.syncMembers = function() {
        const members = $gameParty.battleMembers();
        while (this._hudWindows.length < members.length) {
            this.createHudWindow(this._hudWindows.length);
        }
        this._hudWindows.forEach((hudWindow, i) => {
            hudWindow.setActor(members[i] || null);
        });
    };

    Sprite_kzBattleHudLayer.prototype.createHudWindow = function(slot) {
        const hudWindow = new Window_kzBattleHud(slot);
        hudWindow.setActorWindow(this._scene._actorWindow);
        this._hudWindows.push(hudWindow);
        this.addChild(hudWindow);
    };

    Sprite_kzBattleHudLayer.prototype.isHudShown = function() {
        const scene = this._scene;
        if (!scene.isActive()) return false;
        if (_hideSwitch > 0 && $gameSwitches.value(_hideSwitch)) return false;
        if (_hideOnMessage && ($gameMessage.isBusy() || scene.isMessageWindowClosing())) return false;
        if (_followStatusHide && scene._statusWindow && !scene._statusWindow.visible) return false;
        return true;
    };

    Sprite_kzBattleHudLayer.prototype.updateHudShown = function() {
        const shown = this.isHudShown();
        for (const hudWindow of this._hudWindows) {
            hudWindow.setHudShown(shown);
        }
    };

    // 方向キー「方向で最寄りのウィンドウ」用：押した方向にある最も近いスロット
    Sprite_kzBattleHudLayer.prototype.neighborSlot = function(index, direction) {
        const count = Math.min(this._hudWindows.length, $gameParty.battleMembers().length);
        if (index < 0 || index >= count) return -1;
        const from = this._hudWindows[index];
        let best = -1;
        let bestScore = Infinity;
        for (let i = 0; i < count; i++) {
            if (i === index) continue;
            const to = this._hudWindows[i];
            const dx = to.centerX() - from.centerX();
            const dy = to.centerY() - from.centerY();
            let primary = 0;
            let secondary = 0;
            switch (direction) {
                case "down":
                    primary = dy;
                    secondary = Math.abs(dx);
                    break;
                case "up":
                    primary = -dy;
                    secondary = Math.abs(dx);
                    break;
                case "right":
                    primary = dx;
                    secondary = Math.abs(dy);
                    break;
                case "left":
                    primary = -dx;
                    secondary = Math.abs(dy);
                    break;
            }
            if (primary <= 0) continue;
            const score = primary + secondary * 2;
            if (score < bestScore) {
                bestScore = score;
                best = i;
            }
        }
        if (best < 0 && count > 1 && (direction === "left" || direction === "right")) {
            best = (index + (direction === "right" ? 1 : -1) + count) % count;
        }
        return best;
    };

    //=========================================================================
    // Scene_Battle : HUDレイヤーをウィンドウレイヤーの直下に追加
    //=========================================================================
    const kz_Scene_Battle_prototype_createAllWindows = Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows = function() {
        kz_Scene_Battle_prototype_createAllWindows.call(this);
        this.createKzBattleHud();
    };

    Scene_Battle.prototype.createKzBattleHud = function() {
        this._kzBattleHudLayer = new Sprite_kzBattleHudLayer(this);
        const windowLayer = this._windowLayer;
        if (windowLayer) {
            // 他のウィンドウと同じ座標系（UIエリア基準）にそろえる
            this._kzBattleHudLayer.move(windowLayer.x, windowLayer.y);
            this.addChildAt(this._kzBattleHudLayer, this.getChildIndex(windowLayer));
        } else {
            this.addChild(this._kzBattleHudLayer);
        }
    };

    //=========================================================================
    // Window_BattleStatus / Window_BattleActor : 透明な代理ウィンドウにする
    // （コアの選択・開閉処理はそのまま使い、描画だけを止める）
    //=========================================================================
    const kz_Window_BattleStatus_prototype_initialize = Window_BattleStatus.prototype.initialize;
    Window_BattleStatus.prototype.initialize = function(rect) {
        kz_Window_BattleStatus_prototype_initialize.call(this, rect);
        this.frameVisible = false;
        this.opacity = 0;
    };

    Window_BattleStatus.prototype.paint = function() {
        if (this.contents) {
            this.contents.clear();
            this.contentsBack.clear();
        }
    };

    Window_BattleStatus.prototype.refreshCursor = function() {
        this.setCursorRect(0, 0, 0, 0);
    };

    // 透明なウィンドウが下のウィンドウ（バトルログ等）をステンシルで隠さないようにする
    Window_BattleStatus.prototype.drawShape = function() {};

    const kz_Window_BattleActor_prototype_maxCols = Window_BattleActor.prototype.maxCols;
    Window_BattleActor.prototype.maxCols = function() {
        return _cursorMode === 0 ? _selectCols : kz_Window_BattleActor_prototype_maxCols.call(this);
    };

    // 透明なウィンドウ自身の矩形ではクリックを受けない（HUDウィンドウから通知する）
    Window_BattleActor.prototype.hitIndex = function() {
        return -1;
    };

    Window_BattleActor.prototype.kzMoveCursorToward = function(direction) {
        const scene = SceneManager._scene;
        const layer = scene && scene._kzBattleHudLayer;
        if (!layer) return;
        const next = layer.neighborSlot(this.index(), direction);
        if (next >= 0 && next !== this.index()) {
            this.smoothSelect(next);
        }
    };

    const kz_Window_BattleActor_prototype_cursorDown = Window_BattleActor.prototype.cursorDown;
    Window_BattleActor.prototype.cursorDown = function(wrap) {
        if (_cursorMode === 1) {
            this.kzMoveCursorToward("down");
        } else {
            kz_Window_BattleActor_prototype_cursorDown.call(this, wrap);
        }
    };

    const kz_Window_BattleActor_prototype_cursorUp = Window_BattleActor.prototype.cursorUp;
    Window_BattleActor.prototype.cursorUp = function(wrap) {
        if (_cursorMode === 1) {
            this.kzMoveCursorToward("up");
        } else {
            kz_Window_BattleActor_prototype_cursorUp.call(this, wrap);
        }
    };

    const kz_Window_BattleActor_prototype_cursorRight = Window_BattleActor.prototype.cursorRight;
    Window_BattleActor.prototype.cursorRight = function(wrap) {
        if (_cursorMode === 1) {
            this.kzMoveCursorToward("right");
        } else {
            kz_Window_BattleActor_prototype_cursorRight.call(this, wrap);
        }
    };

    const kz_Window_BattleActor_prototype_cursorLeft = Window_BattleActor.prototype.cursorLeft;
    Window_BattleActor.prototype.cursorLeft = function(wrap) {
        if (_cursorMode === 1) {
            this.kzMoveCursorToward("left");
        } else {
            kz_Window_BattleActor_prototype_cursorLeft.call(this, wrap);
        }
    };
})();
