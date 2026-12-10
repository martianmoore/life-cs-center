// 產生 styles.css 用：npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o styles.css --minify
module.exports = Object.assign({
    theme: {
        extend: {
            colors: {
                deskBg: '#F4F2F7',          // 暖米白紙感底色
                paper: '#FFFFFF',           // 奶油白紙張
                paperSub: '#F3F0F7',        // 次要紙卡底色
                khakiBorder: '#E5E0EC',     // 復古卡其邊框
                deepTeal: '#2D2443',        // 深海藍綠（深夜總機主色）
                deepTealLight: '#ECE8F4',   // 深海藍綠淺底
                deepTealHover: '#1F1831',
                warmAmber: '#EE6A55',       // 暖橘燈光色
                warmAmberLight: '#FDECE8',
                ink: '#211D2A',             // 復古油墨深灰字
                inkMuted: '#6C6579',        // 輔助說明灰字
                stampRed: '#D3433A',        // 核准印章紅
                noteYellow: '#FFF5D9',      // 便利貼暖黃
                noteGreen: '#E5F3EA',       // 便利貼鼠尾草綠
                noteBlue: '#E6EDFA',        // 便利貼霧藍
                notePeach: '#FDE7E2'        // 便利貼蜜桃橘
            },
            fontFamily: {
                sans: ['"Noto Sans TC"', 'sans-serif'],
                serif: ['"Noto Sans TC"', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            }
        }
    }
}, {
    content: ['./index.html']
});
