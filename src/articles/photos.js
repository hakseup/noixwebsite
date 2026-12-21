// 长文实拍图。数据在 photos.json，由 scripts/photo.py 下载图片并写入作者与出处。
import DATA from './photos.json' with {type:'json'};
export const PHOTOS=DATA;
