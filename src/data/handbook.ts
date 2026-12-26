/**
 * 生电机器基础手册
 * ------------------------------------------------------------
 * 内容来源：用户提供的《生电机器基础手册》PDF
 * （原 PDF 标题《服务器红石机器使用手册》，V1.0，维护人 ASwang2205）。
 * 原 PDF 标题为《服务器红石机器使用手册》，版本 V1.0，维护人 ASwang2205。
 *
 * 本文件对原文做了两点整理：
 * 1. 语言风格统一为清晰、克制的说明文，去掉原文中的口语化/调侃式表达；
 * 2. 所有插图只保留 figure 占位（没有 src），后续补高清图时给对应 figure 加 src 即可。
 *
 * 技术信息（坐标、建设者、指令、附魔、注意事项）均保留自原手册。
 */

export interface HandbookFigure {
  /** 图片说明；补图时同时填写 src 即可显示图片 */
  caption: string;
  /** 高清图路径，例如 /handbook/swamp-farm.jpg；留空时显示占位 */
  src?: string;
  /** 画框比例，默认 16 / 9 */
  aspect?: string;
}

export interface HandbookLink {
  label: string;
  href: string;
}

export interface HandbookCoordinate {
  dimension: string;
  value: string;
  note?: string;
}

export interface HandbookMachine {
  id: string;
  name: string;
  tags?: readonly string[];
  builder?: string;
  coordinates?: readonly HandbookCoordinate[];
  steps?: readonly string[];
  troubleshooting?: readonly string[];
  notes?: readonly string[];
  links?: readonly HandbookLink[];
  figures?: readonly HandbookFigure[];
}

export interface HandbookSection {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  introFigures?: readonly HandbookFigure[];
  machines: readonly HandbookMachine[];
}

export const handbook = {
  title: '生电机器基础手册',
  version: 'V1.0',
  date: '2026 年 7 月',
  maintainer: 'ASwang2205',

  purpose:
    '本手册收录 PotatOS 生存区所有公共红石机器的使用方法，帮助玩家安全、高效地使用设施，减少因误操作造成的机器损坏或服务器卡顿。',
  audience: ['服务器全体生存模式玩家', '新入服玩家（建议优先阅读“使用须知”）'],
  update: '机器改造后需在 3 日内更新本手册。',

  notices: [
    '人走关机：离开机器前请确认已关闭。',
    '需要假人权限的机器，请先确认已获得对应权限。',
    '标注“高性能开销”的机器，不可与其他高性能机器同时开启。',
    '标注“不抗卸载”的机器，请勿在运行期间卸载区块。',
    '机器出现异常或结构性损坏时，请上报管理员，不要自行拆修。',
  ],

  sections: [
    {
      id: 'main-world',
      kicker: 'OVERWORLD',
      title: '主世界',
      intro: '出生点：',
      introFigures: [{ caption: '主世界出生点' }],
      machines: [
        {
          id: 'swamp-farm',
          name: '沼泽刷怪塔',
          builder: 'ASwang2205',
          coordinates: [{ dimension: '主世界', value: 'X: 330 Z: -1986' }],
          steps: [
            '走到下方收集平台。',
            '先拉下拉杆（拉杆关闭即开机）。',
            '上到空中挂机平台。',
          ],
          troubleshooting: [
            '沼泽刷怪塔运行稳定，通常无需排查。',
            '如发现缺方块、村民数量异常等结构性损坏，请上报管理员，不要自行改动。',
          ],
          figures: [
            { caption: '沼泽刷怪塔拉杆位置' },
            { caption: '沼泽刷怪塔挂机平台' },
          ],
        },
        {
          id: 'iron-farm',
          name: '刷铁机',
          builder: 'ASwang2205',
          coordinates: [{ dimension: '主世界', value: 'X: 330 Z: -1986' }],
          steps: [
            '走到刷铁机收集平台。',
            '等到晚上每一个村民睡着。',
            '拉下右边拉杆（灯亮表示开机）。',
          ],
          troubleshooting: [
            '若掠夺者卡在某一层不动：先关机，挖掉图示侦测器所对的铁轨再放回，使掠夺者掉到最底层；活塞会卡住掠夺者，等晚上村民睡着后再开机。',
            '如发现缺方块、村民数量异常等结构性损坏，请上报管理员，不要自行改动。',
          ],
          figures: [
            { caption: '刷铁机收集平台' },
            { caption: '刷铁机侦测器与铁轨位置' },
          ],
        },
      ],
    },
    {
      id: 'dual-dimension',
      kicker: 'CROSS-DIMENSIONAL',
      title: '双维度',
      machines: [
        {
          id: 'sand-duper',
          name: '刷沙机',
          tags: ['需要假人权限'],
          builder: 'ASwang2205',
          coordinates: [{ dimension: '主世界', value: 'X: 330 Z: -1986' }],
          steps: [
            '拉下刷沙机中心拉杆开机（拉杆开启即开机）。',
            '开机后挂假人。',
            '进入末地。',
            '固化机有两种模式：刷沙 / 固化（栅栏门开为刷沙，关为固化）。',
            '右键红石粉切换模式，不可连点。',
          ],
          troubleshooting: [
            '如无法使用，请上报管理员，不要自行拆修；具备维修能力的玩家可自行处理。',
          ],
          figures: [
            { caption: '刷沙机中心拉杆' },
            { caption: '刷沙机固化机模式切换' },
          ],
        },
        {
          id: 'sea-tower',
          name: '海货塔',
          tags: ['需要假人权限', '高性能开销'],
          builder: 'ASwang2205',
          coordinates: [
            { dimension: '主世界', value: 'X: -1362 Y: 148 Z: 255' },
            { dimension: '地狱', value: 'X: -171 Y: 128 Z: 20' },
          ],
          steps: [
            '在主世界挂机点放置假人。',
            '在地狱挂机点放置假人。',
          ],
          troubleshooting: [
            '收集部分可能出现故障；如发现收集停滞，请上报管理员，不要自行拆修。',
          ],
          notes: ['属于高性能开销机器，不可与其他高性能机器同时开启。'],
          figures: [
            { caption: '海货塔主世界收集点' },
            { caption: '海货塔地狱挂机点' },
          ],
        },
        {
          id: 'pigman-farm',
          name: '猪人塔',
          tags: ['需要假人权限', '高性能开销'],
          builder: 'ASwang2205',
          coordinates: [
            { dimension: '地狱', value: 'X: -721 Y: 243 Z: 821', note: '挂机点' },
            { dimension: '主世界', value: 'X: -5776 Y: 155 Z: 6908' },
          ],
          steps: [
            '在地狱挂机点放置假人。',
            '在主世界砍怪位置放置假人。',
            '右键假人打开背包，给假人一把至少带有亡灵杀手 V、横扫之刃 III、经验修补的下界合金剑。',
            '输入 /fakeplayer select 选中刚放置的假人。',
            '输入 /fakeplayer attack interval 15。',
            '输入 /fakeplayer expme 转移假人身上的经验。',
          ],
          troubleshooting: [
            '收集部分可能出现故障；如发现收集产物异常，请上报管理员，不要自行拆修。',
          ],
          notes: ['属于高性能开销机器，不可与其他高性能机器同时开启。'],
          figures: [
            { caption: '猪人塔地狱挂机点' },
            { caption: '猪人塔主世界砍怪位置' },
          ],
        },
        {
          id: 'piglin-trading',
          name: '猪灵交易',
          builder: 'ASwang2205',
          coordinates: [{ dimension: '地狱', value: 'X: -803 Y: 130 Z: 826' }],
          steps: ['灯亮表示开机。', '可挂机，也可放置假人。'],
          notes: ['不可与猪人塔同时开启。'],
          figures: [{ caption: '猪灵交易开关' }],
        },
        {
          id: 'wither-skeleton-farm',
          name: '凋零骷髅农场',
          tags: ['需要假人权限'],
          builder: 'xsd2299',
          coordinates: [
            { dimension: '地狱', value: 'X: -1202 Y: 171 Z: 93', note: '挂机点' },
            { dimension: '主世界', value: 'X: -1936 Y: 113 Z: 909' },
          ],
          steps: [
            '在地狱挂机点放置假人。',
            '在挂机点下方找到拉杆并拉下（拉杆关闭即开机）。',
            '到主世界挂机点放置假人。',
            '右键假人打开背包，给假人一把至少带有锋利 V、横扫之刃 III、经验修补的下界合金剑。',
            '输入 /fakeplayer select 选中刚放置的假人。',
            '输入 /fakeplayer attack interval 15。',
            '输入 /fakeplayer expme 转移假人身上的经验。',
          ],
          troubleshooting: [
            '开机时检查传送带内是否有活塞未收回；如有，请上报管理员。',
          ],
          figures: [
            { caption: '凋零骷髅农场地狱挂机点' },
            { caption: '凋零骷髅农场主世界挂机点' },
          ],
        },
        {
          id: 'froglight-farm',
          name: '蛙明灯农场',
          builder: 'xsd2299',
          coordinates: [
            { dimension: '地狱', value: 'X: -1106 Y: 253 Z: 418', note: '挂机点' },
            { dimension: '主世界', value: 'X: -8851 Y: 79 Z: 3351' },
          ],
          steps: ['在地狱挂机点放置假人，或直接挂机。'],
          troubleshooting: ['该机器运行稳定，一般不会出现故障。'],
          figures: [
            { caption: '蛙明灯农场地狱挂机点' },
            { caption: '蛙明灯农场主世界挂机点' },
          ],
        },
      ],
    },
    {
      id: 'end',
      kicker: 'THE END',
      title: '末地',
      machines: [
        {
          id: 'enderman-farm',
          name: '小黑塔',
          steps: ['常规刷怪塔，按常规方式使用即可。'],
          figures: [{ caption: '小黑塔' }],
        },
        {
          id: 'moss-farm',
          name: '苔藓块机',
          tags: ['不抗卸载'],
          steps: ['灯亮时开机。'],
          notes: ['机器不抗卸载，请勿在运行期间卸载区块。'],
          figures: [{ caption: '苔藓块机' }],
        },
        {
          id: 'shulker-farm',
          name: '潜影贝农场',
          steps: ['按图示操作。'],
          figures: [{ caption: '潜影贝农场' }],
        },
        {
          id: 'sugar-cane-farm',
          name: '甘蔗机',
          tags: ['不抗卸载'],
          steps: ['找到对应拉杆打开。'],
          notes: ['机器不抗卸载，请勿在运行期间卸载区块。'],
          figures: [{ caption: '甘蔗机' }],
        },
        {
          id: 'rail-duper',
          name: '刷铁轨机',
          steps: ['需要刷哪种铁轨，就拉下对应拉杆。', '灯亮表示开机。'],
          figures: [{ caption: '刷铁轨机' }],
        },
        {
          id: 'basalt-farm',
          name: '玄武岩机',
          tags: ['不抗卸载'],
          steps: ['位于甘蔗机后方。', '按图示拉杆开关机。'],
          notes: ['机器不抗卸载，请勿在运行期间卸载区块。'],
          figures: [{ caption: '玄武岩机开关拉杆' }],
        },
        {
          id: 'furnace-array',
          name: '熔炉组',
          steps: ['左侧为输出，右侧为输入。', '从右侧投入物品后，按下按钮开机。'],
          notes: ['该机器存在吞货现象，吞掉的物品会在下次使用时归还。'],
          figures: [{ caption: '熔炉组输入与输出位置' }],
        },
        {
          id: 'cobblestone-generator',
          name: '刷石机',
          steps: ['站在压力板上即可开机。'],
          figures: [{ caption: '刷石机压力板' }],
        },
        {
          id: 'tree-farm',
          name: '生炸全树种',
          steps: ['操作演示见 Bilibili 视频（从第 4 分钟开始）。'],
          notes: ['其他树场结构较复杂，不建议使用；如发现产物不足，请上报管理员。'],
          links: [
            {
              label: 'Bilibili 视频演示',
              href: 'https://www.bilibili.com/video/BV1BPxiz2EmK',
            },
          ],
          figures: [{ caption: '生炸全树种' }, { caption: '其他树场' }],
        },
      ],
    },
    {
      id: 'nether',
      kicker: 'NETHER',
      title: '地狱',
      machines: [
        {
          id: 'pork-farm',
          name: '猪肉塔',
          builder: 'ASwang2205',
          coordinates: [
            { dimension: '地狱', value: 'X: -531 Y: 246 Z: 62', note: '挂机点' },
          ],
          steps: ['在下界挂机点放置假人，或直接挂机。'],
          troubleshooting: ['该机器运行稳定，一般不会出现故障。'],
          figures: [{ caption: '猪肉塔地狱挂机点' }],
        },
        {
          id: 'wither-farm',
          name: '杀凋机',
          builder: 'xsd2299',
          coordinates: [{ dimension: '地狱', value: 'X: -1320 Y: 122 Z: 938' }],
          steps: ['材料储备充足，目前无需开启。'],
          figures: [{ caption: '杀凋机' }],
        },
      ],
    },
  ] as readonly HandbookSection[],

  tips: {
    title: '小贴士',
    text: 'AS 集团设置了大量公共传送点，输入 /phome 可快速到达机器位置。',
    figures: [{ caption: '公共传送点 /phome' }],
  },
} as const;
