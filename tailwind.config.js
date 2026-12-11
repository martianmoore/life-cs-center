// 產生 styles.css 用：npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o styles.css --minify
module.exports = Object.assign({
    theme: {
        extend: {
            colors: {
                deskBg: '#E7EDEB',          // 夜霧底色
                paper: '#FFFFFF',           // 奶油白紙張
                paperSub: '#F1F5F3',        // 次要紙卡底色
                khakiBorder: '#D3DEDA',     // 邊框
                deepTeal: '#1C3238',        // 夜班藍綠（深夜總機主色）
                deepTealLight: '#E1EBE8',   // 夜班藍綠淺底
                deepTealHover: '#132328',
                warmAmber: '#F2B544',       // 檯燈黃
                warmAmberHover: '#E5A42E',
                warmAmberLight: '#FCF0D4',
                ink: '#17242A',             // 墨色主文字
                inkMuted: '#56676B',        // 輔助說明灰字
                stampRed: '#D3433A',        // 核准印章紅
                noteYellow: '#FFF5D9',      // 便利貼暖黃
                noteGreen: '#E5F3EA',       // 便利貼鼠尾草綠
                noteBlue: '#E6EDFA',        // 便利貼霧藍
                notePeach: '#FDE7E2'        // 便利貼蜜桃橘
            },
            fontFamily: {
                sans: ['"Noto Sans TC"', 'sans-serif'],
                serif: ['"Noto Sans TC"', 'sans-serif'],
                mono: ['"Noto Sans TC"', 'sans-serif'],
            }
        }
    }
}, {
    content: ['./index.html']
});
