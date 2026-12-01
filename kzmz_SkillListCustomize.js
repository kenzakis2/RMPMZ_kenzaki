/*:ja
 * @plugindesc スキルメニューの自由設置
 * @author 剣崎宗二
 *
 * @target MZ
 * 
 * @param Item Row Height
 * @desc １アイテムの縦の高さ。
 * @type number
 * @min 1
 * @default 4
 *
 * @param Item Columns
 * @desc 横のアイテム数
 * @type number
 * @min 1
 * @default 1
 * 
 * @param WindowBack
 * @desc ウィンドウ背景名。空白の場合デフォルト。
 * @type string
 * @default 
 * 
 * @param ItemPicFolder
 * @desc アイテム画像のフォルダ名。
 * @type string
 * @default pictures
 *
 * @param DisabledPicOpacity
 * @desc 使用不可スキルの画像の不透明度(0～255)。デフォルトのグレーアウト(160)より小さいほど強く薄くなる。
 * @type number
 * @min 0
 * @max 255
 * @default 80
 *
 * @param Text Items
 * @desc 各枠のテキストの詳細
 * @type struct<TextItem>[]
 * @default []
 * 
 * @param Picture Items
 * @desc 各枠のテキストの詳細
 * @type struct<PicItem>[]
 * @default []
 */
/*~struct~TextItem:
 * @param expression
 * @desc 表示する文字。実文字の場合''で囲む事。そうでない場合は評価式（$gameVariables.～等）制御文字可
 * @type string
 * 
 * @param x
 * @desc 枠内でのX座標
 * @type number
 * default 0
 * 
 * @param y
 * @desc 枠内でのY座標
 * @type number
 * default 0
 * 
 * @param fontColor
 * @desc フォント色ID
 * @type number
 * default 0
 * 
 * @param fontSize
 * @desc フォントサイズ
 * @type number
 * default 0
 * 
 * @param fontName
 * @desc フォント名(空白でデフォルト)
 * @type string
 * 
 * 
 * 
*/
/*~struct~PicItem:
 * @param expression
 * @desc 表示する画像ファイル名。実文字の場合''で囲む事。そうでない場合は評価式（$gameVariables.～等）制御文字可
 * @type string
 * 
 * @param x
 * @desc 枠内でのX座標
 * @type number
 * default 0
 * 
 * @param y
 * @desc 枠内でのY座標
 * @type number
 * default 0
 *  
 * 
 * 
*/



(() => {

    const script = "kzmz_SkillListCustomize";
    const parameters = PluginManager.parameters(script);

    const _itemRowHeight = Number(parameters['Item Row Height'] || 0);
    const _itemColumns = Number(parameters['Item Columns'] || 0);
    const _OWBack = String(parameters['WindowBack']) || "";
    const _picListFolder = String(parameters['ItemPicFolder']) || "";
    const _disabledPicOpacity = Number(parameters['DisabledPicOpacity'] ?? 80);

    const _textList = JSON.parse(parameters['Text Items']).map(
        function (e) {
            let newObj = JSON.parse(e);
            return newObj;
        }
    ) || [];

    const _picList = JSON.parse(parameters['Picture Items']).map(
        function (e) {
            let newObj = JSON.parse(e);
            return newObj;
        }
    ) || [];

    ImageManager.loadSkillPics = function (filename) {
        return this.loadBitmap(`img/${_picListFolder}/`, filename);
    };

    Scene_Skill.prototype.createItemWindow = function () {
        const rect = this.itemWindowRect();
        this._itemWindow = new Window_CustomSkillList(rect);
        this._itemWindow.setHelpWindow(this._helpWindow);
        this._itemWindow.setHandler("ok", this.onItemOk.bind(this));
        this._itemWindow.setHandler("cancel", this.onItemCancel.bind(this));
        this._skillTypeWindow.setSkillWindow(this._itemWindow);
        this.addWindow(this._itemWindow);
    };

    function Window_CustomSkillList() {
        this.initialize.apply(this, arguments);
    }
    Window_CustomSkillList.prototype = Object.create(Window_SkillList.prototype);
    Window_CustomSkillList.prototype.constructor = Window_CustomSkillList;

    const kz_Window_CustomSkillList_prototype_initialize = Window_CustomSkillList.prototype.initialize;
    Window_CustomSkillList.prototype.initialize = function (rect) {
        kz_Window_CustomSkillList_prototype_initialize.call(this, rect);
        this._loadingPicList = [];
        if (_OWBack != '') {
            this.setBackgroundType(2);
            this.createBackSprite();
        }
    };

    Window_CustomSkillList.prototype.createBackSprite = function () {
        this._backSprite = new Sprite();
        this._backSprite.bitmap = ImageManager.loadSystem(_OWBack);
        this._backSprite.x = 0;
        this._backSprite.y = 0;
        this.addChildToBack(this._backSprite);
    };

    Window_CustomSkillList.prototype.maxCols = function () {
        return _itemColumns;
    };

    Window_CustomSkillList.prototype.itemHeight = function () {
        return _itemRowHeight;
    }

    Window_CustomSkillList.prototype.drawItem = function (index) {
        const item = this.itemAt(index);
        const rect = this.itemRect(index);
        if (item) {
            this.changePaintOpacity(this.isEnabled(item));
            _textList.forEach(element => {
                const value = eval(element.expression);

                const x = Number(element.x) + rect.x;
                const y = Number(element.y) + rect.y;
                const width = rect.width - element.x;

                const fontSize = Number(element.fontSize);
                const textColor = Number(element.fontColor);
                const fontFace = element.fontName;

                if (fontFace) { this.contents.fontFace = fontFace; }
                if (textColor >= 0) { this.changeTextColor(ColorManager.textColor(textColor)); }
                if (fontSize >= 0) { this.contents.fontSize = fontSize; }

                this.drawText(value, x, y, width);

                this.resetFontSettings();
            });
            this.changePaintOpacity(true);

            const enabled = this.isEnabled(item);
            _picList.forEach(function (line) {
                var loadPicEntry = {};
                loadPicEntry.bitmap = ImageManager.loadSkillPics(eval(line.expression));
                loadPicEntry.x = Number(line.x) + rect.x;
                loadPicEntry.y = Number(line.y) + rect.y;
                loadPicEntry.enabled = enabled;

                this._loadingPicList.push(loadPicEntry);
            }, this);
        }
    };

    const Window_CustomSkillList_prototype_update = Window_CustomSkillList.prototype.update;
    Window_CustomSkillList.prototype.update = function () {
        Window_CustomSkillList_prototype_update.call(this);
        this.redrawFromLoading();
    };

    Window_CustomSkillList.prototype.redrawFromLoading = function () {
        var change = false;
        this._loadingPicList
            .filter(e => e.bitmap && e.bitmap.isReady())
            .forEach(e => {
                change = true;
                this.contentsBack.paintOpacity = e.enabled ? 255 : _disabledPicOpacity;
                this.contentsBack.blt(e.bitmap, 0, 0, e.bitmap.width, e.bitmap.height, e.x, e.y);
                this.contentsBack.paintOpacity = 255;
            }, this);

        if (change) {
            this._loadingPicList = this._loadingPicList.filter(e => e.bitmap && !e.bitmap.isReady());
        }
    };

    Window_CustomSkillList.prototype.drawItemBackground = function (index) {

    };

})();