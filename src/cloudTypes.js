export const drives = [
  ['baidu', '百度网盘', '#2c70ff'],
  ['quark', '夸克网盘', '#6855ee'],
  ['aliyun', '阿里云盘', '#ff8638'],
  ['uc', 'UC 网盘', '#ff661c'],
  ['115', '115 网盘', '#329ef8'],
  ['xunlei', '迅雷网盘', '#3961de'],
  ['123', '123 网盘', '#00adc7'],
  ['tianyi', '天翼云盘', '#fd5656'],
  ['mobile', '移动云盘', '#19b99a'],
  ['pikpak', 'PikPak', '#eb5d96'],
  ['guangya', '光鸭云盘', '#f8b32b'],
  ['lanzou', '蓝奏云盘', '#3783d7']
]

export const protocols = [
  ['magnet', '磁力链接', '#866bdd'],
  ['torrent', '种子文件', '#5d9b4e'],
  ['thunder', '迅雷链接', '#4c62e6'],
  ['ed2k', 'ED2K 链接', '#69859d']
]

const byId = new Map([...drives, ...protocols].map(([id, name, color]) => [id, { name, color }]))
export const cloud = id => byId.get(id) || { name: id === 'others' ? '其他链接' : id, color: '#667fa6' }
