/**
 * minimalistSvg.js
 * ================
 * 极简简笔画 SVG 动态生成模块
 *
 * 为每种心境定制极简线条与几何图形的视觉隐喻。
 * 引入丰富的随机性，包括：配色调色板随机、画面主体左右镜像/位置随机、线条控制点随机、动态点缀元素（如落叶、飞雨、孔明灯）随机。
 */

const rnd = (min, max) => min + Math.random() * (max - min);
const rndInt = (min, max) => Math.floor(rnd(min, max));

// 多彩意境配色方案配置，确保每次生成的氛围独一无二但调和雅致
const PALETTES = {
    tired: [
        { bgStart: '#faf8f2', bgEnd: '#f4ebd9', mount: '#d4c8bc', mount2: '#c9bda8', moon: '#e8dcc8', moonGlow: '#f0ebe2', text: '#8c7a64' }, // 暖茶夕照
        { bgStart: '#f0f3f7', bgEnd: '#e1e8f0', mount: '#b8c5d6', mount2: '#a3b4cc', moon: '#d1dfef', moonGlow: '#edf3fa', text: '#5c708a' }, // 暮色清风
        { bgStart: '#f6f3f8', bgEnd: '#ebdff0', mount: '#cfc1d9', mount2: '#bfadc9', moon: '#decfe6', moonGlow: '#f5f0fa', text: '#7c638c' }  // 晚霞烟紫
    ],
    lonely: [
        { bg: '#f7f3ed', shore: '#d0c6b8', waves: '#b8a896', boat: '#7f6e5d', mast: '#8a7a6a', sail: '#c9b8a8', moon: '#e0d6c8', moonGlow: '#f0ebe2', text: '#7f6e5d' }, // 荒沙孤舟
        { bg: '#eaeef2', shore: '#b8c4cf', waves: '#9bb0c1', boat: '#4e5d6c', mast: '#607285', sail: '#a3b6c7', moon: '#cbd8e3', moonGlow: '#f0f4f7', text: '#4e5d6c' }, // 寒江冷月
        { bg: '#f3f2f0', shore: '#d6d3cc', waves: '#bbb7af', boat: '#6e6a61', mast: '#827e74', sail: '#bfbbb2', moon: '#e3dfd8', moonGlow: '#f5f4f2', text: '#6e6a61' }  // 禅意空濛
    ],
    nostalgic: [
        { bg: '#faf8f2', ground: '#d4c8b8', wind: '#c9b8a6', wind2: '#d4c8b6', sun: '#e8dcc0', leafColors: ['#c9a876', '#d4b896', '#dfc4a3', '#bfa075'], text: '#9c8a74' }, // 丰收秋韵
        { bg: '#fcf5f2', ground: '#e5d4cd', wind: '#d9c0b5', wind2: '#e5cdc2', sun: '#ebd0c4', leafColors: ['#d49a84', '#e2b4a3', '#ebbba8', '#bf8c75'], text: '#a67260' }  // 红枫落日
    ],
    anxious: [
        { bgStart: '#faf8f2', bgEnd: '#f0ebe5', bamboo: '#8c7b68', bamboo2: '#9c8b78', bamboo3: '#8a7966', leaf: '#a89884', stream: '#b0a090', stream2: '#b8a898', mist: '#e0d6c8', text: '#8c7b68' }, // 墨竹修心
        { bgStart: '#f2f6f3', bgEnd: '#e2ebd9', bamboo: '#5c7863', bamboo2: '#6d8a74', bamboo3: '#526e59', leaf: '#7a9681', stream: '#8f9e92', stream2: '#9faea2', mist: '#d5e0d8', text: '#5c7863' }  // 青翠涤烦
    ],
    lost: [
        { bg: '#f5f3ef', fog1: '#e0d6c8', fog2: '#e8e2d8', fog3: '#f0ebe0', path: '#c8b8a8', light: '#f0e8dc', lightCore: '#f5efe8', particle: '#d0c6b8', text: '#8f7a64' }, // 迷雾晨曦
        { bg: '#f3f1f5', fog1: '#dbd5e0', fog2: '#e5dfeb', fog3: '#ece8f2', path: '#bbaec2', light: '#ebe2f0', lightCore: '#f2ecf5', particle: '#c2b8cc', text: '#83748f' }  // 幻紫迷离
    ],
    longing: [
        { bg: '#faf8f2', moon: '#f5efe8', moonCore: '#f0ebe2', birds: '#b8a080', curves: '#d4a88c', curves2: '#d8b094', ripples: '#c8b090', glow: '#c8a880', text: '#b28b6e' }, // 月明飞雁
        { bg: '#f0f2f5', moon: '#e1e5eb', moonCore: '#d2d9e3', birds: '#7d8c9c', curves: '#9faec4', curves2: '#adbccf', ripples: '#a2b1c4', glow: '#cca880', text: '#5c6f85' }  // 浩瀚星河
    ]
};

export function generateMoodSVG(mood) {
    const width = 600, height = 400;
    let svgStr = "";

    switch (mood) {
        case "tired": {
            // 倦: 柔和山峦、静止落日/月亮、水波微漾
            const p = PALETTES.tired[rndInt(0, PALETTES.tired.length)];
            
            // 随机山脉起伏与位置
            const isPeakLeft = Math.random() > 0.5;
            const mount1Y = rnd(260, 285);
            const mount2Y = rnd(295, 315);
            
            const mount1Path = isPeakLeft
                ? `M0,320 Q150,${mount1Y} 300,325 Q450,310 600,330 L600,400 L0,400 Z`
                : `M0,320 Q150,310 300,325 Q450,${mount1Y} 600,330 L600,400 L0,400 Z`;
                
            const mount2Path = isPeakLeft
                ? `M0,340 Q200,${mount2Y} 400,335 Q500,340 600,350 L600,400 L0,400 Z`
                : `M0,340 Q200,340 400,335 Q500,${mount2Y} 600,350 L600,400 L0,400 Z`;

            // 随机静止月亮左右位置
            const isMoonLeft = Math.random() > 0.5;
            const moonX = isMoonLeft ? rnd(80, 160) : rnd(440, 520);
            const moonY = rnd(70, 100);
            const moonR = rnd(20, 27);
            
            const rippleOffset1 = rnd(-8, 8);
            const rippleOffset2 = rnd(-8, 8);
            
            // 随机分布的空气尘埃
            let dots = "";
            const dotCount = rndInt(4, 9);
            for (let i = 0; i < dotCount; i++) {
                dots += `<circle cx='${rnd(80, 520)}' cy='${rnd(100, 290)}' r='${rnd(0.8, 2.3)}' fill='${p.text}' opacity='${rnd(0.18, 0.45)}'/>`;
            }

            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <defs>
                    <linearGradient id='bgGrad' x1='0%' y1='0%' x2='0%' y2='100%'>
                        <stop offset='0%' style='stop-color:${p.bgStart};stop-opacity:1' />
                        <stop offset='100%' style='stop-color:${p.bgEnd};stop-opacity:1' />
                    </linearGradient>
                </defs>
                <rect width='${width}' height='${height}' fill='url(#bgGrad)'/>
                <!-- 柔和山脉剪影 -->
                <path d='${mount1Path}' fill='${p.mount}' opacity='0.5'/>
                <path d='${mount2Path}' fill='${p.mount2}' opacity='0.45'/>
                <!-- 微漾水波纹 -->
                <path d='M80,350 Q200,${345 + rippleOffset1} 320,350 T520,350' stroke='${p.text}' fill='none' stroke-width='1' stroke-opacity='0.25'/>
                <path d='M100,362 Q220,${357 + rippleOffset2} 340,362 T500,362' stroke='${p.text}' fill='none' stroke-width='0.8' stroke-opacity='0.18'/>
                <!-- 月亮 -->
                <circle cx='${moonX}' cy='${moonY}' r='${moonR}' fill='${p.moon}' opacity='0.6'/>
                <circle cx='${moonX - (isMoonLeft ? -4 : 4)}' cy='${moonY - 4}' r='${moonR - 4}' fill='${p.moonGlow}' opacity='0.55'/>
                <!-- 浮尘点点 -->
                ${dots}
                <text x='300' y='380' text-anchor='middle' fill='${p.text}' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 倦 ·</text>
            </svg>`;
            break;
        }

        case "lonely": {
            // 独: 孤舟、远岸、波纹、朦胧月影
            const p = PALETTES.lonely[rndInt(0, PALETTES.lonely.length)];
            
            // 随机近岸坡度方向
            const isLeftHigh = Math.random() > 0.5;
            const shoreY = rnd(260, 275);
            const shorePath = isLeftHigh
                ? `M0,${shoreY} Q300,${shoreY + 15} 600,${shoreY + 30} L600,400 L0,400 Z`
                : `M0,${shoreY + 30} Q300,${shoreY + 15} 600,${shoreY} L600,400 L0,400 Z`;

            // 随机小舟位置和朝向
            const boatX = rnd(210, 390);
            const boatY = rnd(280, 310);
            const boatScaleX = Math.random() > 0.5 ? 1 : -1; // 随机面向左侧或右侧
            const mastAngle = rnd(-7, 7);

            // 随机月亮大小与位置
            const isMoonLeft = Math.random() > 0.5;
            const moonX = isMoonLeft ? rnd(90, 170) : rnd(430, 510);
            const moonY = rnd(75, 110);
            const moonR = rnd(30, 42);

            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <defs>
                    <linearGradient id='mistGrad' x1='0%' y1='0%' x2='0%' y2='100%'>
                        <stop offset='0%' style='stop-color:${p.bg};stop-opacity:0' />
                        <stop offset='100%' style='stop-color:${p.shore};stop-opacity:0.5' />
                    </linearGradient>
                </defs>
                <rect width='${width}' height='${height}' fill='${p.bg}'/>
                <!-- 远山/岸线 -->
                <path d='${shorePath}' fill='${p.shore}' opacity='0.35'/>
                <!-- 水面微澜 -->
                <path d='M50,325 Q200,${322 + rnd(-2,2)} 350,325 T550,325' stroke='${p.waves}' fill='none' stroke-width='0.8' opacity='0.4'/>
                <path d='M40,340 Q190,${337 + rnd(-2,2)} 340,340 T560,340' stroke='${p.waves}' fill='none' stroke-width='0.6' opacity='0.3'/>
                <path d='M60,355 Q210,${352 + rnd(-2,2)} 360,355 T540,355' stroke='${p.waves}' fill='none' stroke-width='0.5' opacity='0.2'/>
                <!-- 镜像镜像孤舟 -->
                <g transform='translate(${boatX}, ${boatY}) scale(${boatScaleX}, 1)'>
                    <path d='M-20,0 Q0,-8 20,0 L15,8 L-15,8 Z' fill='${p.boat}' opacity='0.75'/>
                    <line x1='0' y1='8' x2='0' y2='-28' stroke='${p.mast}' stroke-width='1.5' opacity='0.65' transform='rotate(${mastAngle} 0 8)'/>
                    <path d='M0,-28 Q16,-23 0,-13 Q-16,-23 0,-28' fill='${p.sail}' opacity='0.55' transform='rotate(${mastAngle} 0 8)'/>
                </g>
                <!-- 烟雨朦胧罩层 -->
                <rect width='${width}' height='${height}' fill='url(#mistGrad)' opacity='0.6'/>
                <!-- 月晕与淡月 -->
                <circle cx='${moonX}' cy='${moonY}' r='${moonR}' fill='${p.moon}' opacity='0.22'/>
                <circle cx='${moonX}' cy='${moonY}' r='${moonR - 12}' fill='${p.moonGlow}' opacity='0.45'/>
                <text x='300' y='380' text-anchor='middle' fill='${p.text}' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 独 ·</text>
            </svg>`;
            break;
        }

        case "nostalgic": {
            // 忆: 飘零落叶、风之线、夕阳红晕
            const p = PALETTES.nostalgic[rndInt(0, PALETTES.nostalgic.length)];
            
            const sunR = rnd(28, 40);
            const isSunLeft = Math.random() > 0.5;
            const sunX = isSunLeft ? rnd(80, 160) : rnd(440, 520);
            
            const windDirectionLeft = Math.random() > 0.5;
            const windY1 = rnd(130, 160);
            const windY2 = rnd(170, 200);

            // 随机斜坡
            const isLeftHigh = Math.random() > 0.5;
            const groundPath = isLeftHigh
                ? `M0,290 Q200,280 400,265 Q500,270 600,285 L600,400 L0,400 Z`
                : `M0,285 Q100,270 200,265 Q400,280 600,290 L600,400 L0,400 Z`;

            // 随机生成飞落叶 (增至 6-11 片，方向随机，更具动态感)
            let leaves = "";
            const leafCount = rndInt(6, 11);
            for (let i = 0; i < leafCount; i++) {
                const lx = rnd(60, 540);
                const ly = rnd(100, 310);
                const rx = rnd(5, 9);
                const ry = rnd(2.2, 4.5);
                const rot = rnd(-75, 75);
                const color = p.leafColors[rndInt(0, p.leafColors.length)];
                const opacity = rnd(0.55, 0.9);
                // 50% 概率画树叶叶脉的极简线，让其生动
                const drawVein = Math.random() > 0.4 ? `<line x1='${lx - rx}' y1='${ly}' x2='${lx + rx}' y2='${ly}' stroke='#faf8f2' stroke-width='0.5' transform='rotate(${rot} ${lx} ${ly})' opacity='0.5'/>` : '';
                leaves += `
                <ellipse cx='${lx}' cy='${ly}' rx='${rx}' ry='${ry}' fill='${color}' transform='rotate(${rot} ${lx} ${ly})' opacity='${opacity}'/>
                ${drawVein}`;
            }

            // 风吹线条路径
            const windPath1 = windDirectionLeft
                ? `M550,${windY1} Q400,${windY1 - 8} 250,${windY1 + 5} Q100,${windY1 - 5} 50,${windY1 + 10}`
                : `M50,${windY1} Q200,${windY1 - 8} 350,${windY1 + 5} Q500,${windY1 - 5} 550,${windY1 + 10}`;
            const windPath2 = windDirectionLeft
                ? `M520,${windY2} Q370,${windY2 + 5} 220,${windY2 - 5} Q70,${windY2 + 8} 30,${windY2 - 2}`
                : `M30,${windY2} Q180,${windY2 + 5} 330,${windY2 - 5} Q480,${windY2 + 8} 520,${windY2 - 2}`;

            svgStr = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='${p.bg}'/>
                <!-- 余晖光晕 -->
                <circle cx='${sunX}' cy='90' r='${sunR}' fill='${p.sun}' opacity='0.28'/>
                <!-- 大地剪影 -->
                <path d='${groundPath}' fill='${p.ground}' opacity='0.33'/>
                <!-- 风的流动线迹 -->
                <path d='${windPath1}' stroke='${p.wind}' fill='none' stroke-width='1.5' opacity='0.35' stroke-dasharray='7 5'/>
                <path d='${windPath2}' stroke='${p.wind2}' fill='none' stroke-width='1' opacity='0.25' stroke-dasharray='5 4'/>
                <!-- 风中落叶 -->
                ${leaves}
                <text x='300' y='380' text-anchor='middle' fill='${p.text}' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 忆 ·</text>
            </svg>`;
            break;
        }

        case "anxious": {
            // 澜: 翠竹、溪水、晨雾、微风中轻轻颤动的竹叶
            const p = PALETTES.anxious[rndInt(0, PALETTES.anxious.length)];
            
            // 随机分配两组竹子排列布局结构以打乱固有样式
            const layoutType = Math.random() > 0.5 ? 'leftHeavy' : 'rightHeavy';
            
            const stalk1Curve = rnd(72, 85);
            const stalk2Curve = rnd(142, 155);
            const stalk3Curve = rnd(495, 510);
            
            let stalks = "";
            if (layoutType === 'leftHeavy') {
                stalks = `
                <path d='M80,400 Q75,300 ${stalk1Curve},200 Q78,100 85,50' stroke='${p.bamboo}' fill='none' stroke-width='3' stroke-linecap='round' opacity='0.5'/>
                <path d='M150,400 Q145,320 ${stalk2Curve},240 Q148,160 155,80' stroke='${p.bamboo2}' fill='none' stroke-width='2.5' stroke-linecap='round' opacity='0.4'/>
                <path d='M500,400 Q505,300 ${stalk3Curve},220 Q502,140 495,60' stroke='${p.bamboo3}' fill='none' stroke-width='2.2' stroke-linecap='round' opacity='0.45'/>
                `;
            } else {
                stalks = `
                <path d='M100,400 Q95,300 105,200 Q100,100 110,50' stroke='${p.bamboo}' fill='none' stroke-width='2.5' stroke-linecap='round' opacity='0.45'/>
                <path d='M440,400 Q445,320 435,240 Q440,160 448,80' stroke='${p.bamboo2}' fill='none' stroke-width='2.8' stroke-linecap='round' opacity='0.42'/>
                <path d='M520,400 Q515,300 525,220 Q518,140 510,60' stroke='${p.bamboo3}' fill='none' stroke-width='2.2' stroke-linecap='round' opacity='0.5'/>
                `;
            }

            // 动态生成大量随机竹叶，分布在竹枝附近
            let leaves = "";
            const leafNodesCount = rndInt(8, 14);
            const anchorPoints = layoutType === 'leftHeavy' 
                ? [ {x:80, y:120}, {x:90, y:220}, {x:145, y:150}, {x:160, y:260}, {x:490, y:140}, {x:500, y:240} ]
                : [ {x:100, y:130}, {x:105, y:240}, {x:440, y:120}, {x:435, y:220}, {x:515, y:150}, {x:520, y:250} ];

            for (let i = 0; i < leafNodesCount; i++) {
                const anchor = anchorPoints[i % anchorPoints.length];
                const cx = anchor.x + rnd(-35, 35);
                const cy = anchor.y + rnd(-35, 35);
                const rx = rnd(14, 23);
                const ry = rnd(4, 6.5);
                const rot = rnd(-40, 40);
                leaves += `<ellipse cx='${cx}' cy='${cy}' rx='${rx}' ry='${ry}' fill='${p.leaf}' transform='rotate(${rot} ${cx} ${cy})' opacity='${rnd(0.28, 0.45)}'/>`;
            }

            // 50% 概率触发极简斜丝细雨效果，意喻洗去尘埃焦虑
            let rain = "";
            if (Math.random() > 0.5) {
                const rainLinesCount = rndInt(12, 22);
                for (let i = 0; i < rainLinesCount; i++) {
                    const rx = rnd(30, 570);
                    const ry = rnd(40, 310);
                    const rlen = rnd(12, 28);
                    const rSlope = rnd(2, 4); // 细雨微倾斜
                    rain += `<line x1='${rx}' y1='${ry}' x2='${rx - rSlope}' y2='${ry + rlen}' stroke='${p.stream}' stroke-width='0.6' opacity='${rnd(0.12, 0.33)}'/>`;
                }
            }

            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <defs>
                    <linearGradient id='calmFade' x1='0%' y1='0%' x2='0%' y2='100%'>
                        <stop offset='0%' style='stop-color:${p.bgStart};stop-opacity:1' />
                        <stop offset='100%' style='stop-color:${p.bgEnd};stop-opacity:1' />
                    </linearGradient>
                </defs>
                <rect width='${width}' height='${height}' fill='url(#calmFade)'/>
                
                <!-- 竹林修影 -->
                ${stalks}
                <!-- 婆娑竹叶 -->
                ${leaves}
                <!-- 溪水微波 -->
                <path d='M200,350 Q300,${344 + rnd(-5,5)} 400,350 Q480,348 550,355' stroke='${p.stream}' fill='none' stroke-width='2' stroke-linecap='round' opacity='0.33'/>
                <path d='M150,365 Q280,${360 + rnd(-4,4)} 410,365 Q490,363 560,370' stroke='${p.stream2}' fill='none' stroke-width='1.5' stroke-linecap='round' opacity='0.25'/>
                
                <!-- 涤尘微雨 -->
                ${rain}
                
                <!-- 缓缓浮云 -->
                <ellipse cx='${380 + rnd(-30,30)}' cy='${270 + rnd(-15,15)}' rx='${85 + rnd(-10,10)}' ry='18' fill='${p.mist}' opacity='0.16'/>
                <ellipse cx='${180 + rnd(-25,25)}' cy='${290 + rnd(-15,15)}' rx='${65 + rnd(-10,10)}' ry='14' fill='${p.mist}' opacity='0.13'/>
                <text x='300' y='380' text-anchor='middle' fill='${p.text}' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 澜 ·</text>
            </svg>`;
            break;
        }

        case "lost": {
            // 迷: 晨雾重叠、斑驳光晕、隐约小路、浮尘
            const p = PALETTES.lost[rndInt(0, PALETTES.lost.length)];
            
            // 随机指引明灯的水平位置 (左、中、右随机)
            const lightPosSeed = Math.random();
            let lightX = rnd(270, 330); // 居中默认
            if (lightPosSeed < 0.33) lightX = rnd(90, 180); // 左侧
            else if (lightPosSeed > 0.66) lightX = rnd(420, 510); // 右侧
            
            const lightY = rnd(120, 160);
            const fog1Rx = rnd(310, 390);
            const fog2Rx = rnd(260, 330);
            
            // 明灯处发出的多条虚线道路，朝明灯方向交汇缩聚
            const path1X = 220 + rnd(-20, 20);
            const path2X = 380 + rnd(-20, 20);
            const pathD1 = `M${path1X},400 Q260,340 280,290 T${lightX - 10},${lightY + 60}`;
            const pathD2 = `M${path2X},400 Q340,340 320,290 T${lightX + 10},${lightY + 60}`;

            // 空中星星点点的闪耀粒子
            let particles = "";
            const partCount = rndInt(5, 9);
            for (let i = 0; i < partCount; i++) {
                particles += `<circle cx='${rnd(80, 520)}' cy='${rnd(160, 360)}' r='${rnd(1.2, 2.8)}' fill='${p.particle}' opacity='${rnd(0.2, 0.5)}'/>`;
            }

            svgStr = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='${p.bg}'/>
                <!-- 层层笼雾 -->
                <ellipse cx='300' cy='350' rx='${fog1Rx}' ry='65' fill='${p.fog1}' opacity='0.22'/>
                <ellipse cx='260' cy='280' rx='${fog2Rx}' ry='55' fill='${p.fog2}' opacity='0.16'/>
                <ellipse cx='340' cy='220' rx='260' ry='42' fill='${p.fog3}' opacity='0.12'/>
                <!-- 迷离虚道 -->
                <path d='${pathD1}' stroke='${p.path}' fill='none' stroke-width='1.2' opacity='0.18' stroke-dasharray='4 7'/>
                <path d='${pathD2}' stroke='${p.path}' fill='none' stroke-width='1' opacity='0.13' stroke-dasharray='4 7'/>
                <!-- 远处指引暖灯 -->
                <circle cx='${lightX}' cy='${lightY}' r='34' fill='${p.light}' opacity='0.35'/>
                <circle cx='${lightX}' cy='${lightY}' r='16' fill='${p.lightCore}' opacity='0.65'/>
                <circle cx='${lightX}' cy='${lightY}' r='6' fill='#ffffff' opacity='0.85'/>
                <!-- 空灵粒子 -->
                ${particles}
                <text x='300' y='380' text-anchor='middle' fill='${p.text}' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 迷 ·</text>
            </svg>`;
            break;
        }

        case "longing": {
            // 望: 满月、飞鸟、水波、徐徐升起的心愿光点
            const p = PALETTES.longing[rndInt(0, PALETTES.longing.length)];
            
            // 随机满月位置
            const isMoonLeft = Math.random() > 0.5;
            const moonX = isMoonLeft ? rnd(110, 200) : rnd(400, 490);
            const moonY = rnd(90, 130);
            const moonR = rnd(40, 52);

            // 飞雁阵列（随机朝左或朝右飞，振翅高度变化）
            let birds = "";
            const isFlightLeft = Math.random() > 0.5;
            const birdCount = rndInt(3, 6);
            for (let i = 0; i < birdCount; i++) {
                const bx = rnd(150, 450);
                const by = rnd(120, 230);
                const scale = rnd(0.7, 1.25);
                const wingSplay = rnd(7, 14);
                const op = rnd(0.33, 0.65);
                birds += `
                <g transform='translate(${bx}, ${by}) scale(${scale * (isFlightLeft ? -1 : 1)}, ${scale})' opacity='${op}'>
                    <path d='M0,0 Q12,-${wingSplay} 22,-2 Q32,-${wingSplay - 2} 36,3' stroke='${p.birds}' fill='none' stroke-width='1.5' stroke-linecap='round'/>
                </g>`;
            }

            // 增添寄托希望的“祈福孔明灯”动态点缀，使画面更为暖意洋洋、生动
            let lanterns = "";
            const lanternCount = rndInt(3, 6);
            for (let i = 0; i < lanternCount; i++) {
                const lx = rnd(120, 480);
                const ly = rnd(130, 270);
                const lSize = rnd(4.5, 9);
                const lOp = rnd(0.45, 0.85);
                // 极简孔明灯形状：发光晕环 + 橘色梯形外壳 + 极亮内核
                lanterns += `
                <g transform='translate(${lx}, ${ly})' opacity='${lOp}'>
                    <circle cx='0' cy='0' r='${lSize * 1.6}' fill='#e5a230' opacity='0.25'/>
                    <path d='M-${lSize * 0.6},-${lSize} L${lSize * 0.6},-${lSize} L${lSize * 0.8},${lSize} L-${lSize * 0.8},${lSize} Z' fill='#d8761a'/>
                    <rect x='-${lSize * 0.4}' y='-${lSize}' width='${lSize * 0.8}' height='${lSize * 1.5}' fill='#ebc56a' opacity='0.9'/>
                    <circle cx='0' cy='${lSize * 0.25}' r='${lSize * 0.3}' fill='#ffffff' opacity='0.95'/>
                </g>`;
            }

            svgStr = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='${p.bg}'/>
                
                <!-- 满月明辉 -->
                <circle cx='${moonX}' cy='${moonY}' r='${moonR}' fill='${p.moon}' opacity='0.28'/>
                <circle cx='${moonX}' cy='${moonY}' r='${moonR - 22}' fill='${p.moonCore}' opacity='0.72'/>
                
                <!-- 流光溢彩波动弧线 -->
                <path d='M80,315 Q190,${295 + rnd(-12,12)} 300,315 Q410,${305 + rnd(-12,12)} 520,325' stroke='${p.curves}' fill='none' stroke-width='1.2' opacity='0.28' stroke-dasharray='7 4'/>
                <path d='M60,335 Q180,${320 + rnd(-10,10)} 300,335 Q420,${325 + rnd(-10,10)} 540,345' stroke='${p.curves2}' fill='none' stroke-width='0.9' opacity='0.22' stroke-dasharray='5 3'/>
                
                <!-- 湖面水镜晕圈 -->
                <ellipse cx='300' cy='280' rx='${65 + rnd(-12,12)}' ry='22' stroke='${p.ripples}' fill='none' stroke-width='0.6' opacity='0.18'/>
                <ellipse cx='300' cy='280' rx='${85 + rnd(-15,15)}' ry='28' stroke='${p.ripples}' fill='none' stroke-width='0.5' opacity='0.12'/>
                
                <!-- 飞雁大雁群 -->
                ${birds}
                
                <!-- 祈愿升华孔明灯 -->
                ${lanterns}
                <text x='300' y='380' text-anchor='middle' fill='${p.text}' font-size='14' font-family='Georgia,serif' opacity='0.6'>· 望 ·</text>
            </svg>`;
            break;
        }

        default: {
            svgStr = `
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>
                <rect width='${width}' height='${height}' fill='#faf8f2'/>
                <circle cx='300' cy='200' r='50' stroke='#c0b0a0' fill='none' stroke-width='1' opacity='0.5'/>
                <circle cx='300' cy='200' r='35' stroke='#d0c0b0' fill='none' stroke-width='0.8' opacity='0.4'/>
                <text x='300' y='380' text-anchor='middle' fill='#a09080' font-size='14' font-family='Georgia,serif'>· 心 ·</text>
            </svg>`;
        }
    }

    return `data:image/svg+xml,${encodeURIComponent(svgStr)}`;
}
