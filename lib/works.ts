// 施工実績の正本。/works ページとトップの「施工実績」の両方がここを読む。
// 写真は public/works/ に置く（元の写真はデスクトップの案件フォルダ）。
// 1件足すとき：写真を public/works/{slug}-1.jpg, -2.jpg … で置き、下の配列の先頭に足す（新しい順）。

export type WorkSector = "官公庁" | "民間";

export type Work = {
  slug: string;
  /** 施工した年月（YYYY-MM） */
  date: string;
  title: string;
  /** 発注者・施設（社名を出さない約束のものは「某大手〜」） */
  client: string;
  sector: WorkSector;
  /** 工事の種類 */
  category: string;
  /** 都道府県・市（分かるものだけ） */
  location?: string;
  /** 写真の枚数（public/works/{slug}-1.jpg 〜 -n.jpg） */
  photoCount: number;
  /** 一覧で最初に見せる写真の番号（省略時は1） */
  cover?: number;
};

export const works: Work[] = [
  {
    slug: "2026-12-hotel-aircon",
    date: "2026-12",
    title: "ホテル パッケージエアコン更新工事",
    client: "ホテル",
    sector: "民間",
    category: "空調設備",
    photoCount: 4,
    cover: 2,
  },
  {
    slug: "2026-11-auto-retail-ev-2stores",
    date: "2026-11",
    title: "自動車用品小売チェーン 2店舗 EV充電設備工事",
    client: "某大手自動車用品小売チェーン",
    sector: "民間",
    category: "電気設備（EV）",
    photoCount: 1,
  },
  {
    slug: "2026-11-kanazawa-residence-interior",
    date: "2026-11",
    title: "金沢宿舎 内装改修",
    client: "国土交通省",
    sector: "官公庁",
    category: "内装",
    location: "徳島県",
    photoCount: 2,
  },
  {
    slug: "2026-11-hachinohe-line-pump",
    date: "2026-11",
    title: "八戸航空基地 ラインポンプ更新",
    client: "八戸航空基地",
    sector: "官公庁",
    category: "管工事",
    location: "青森県八戸市",
    photoCount: 2,
  },
  {
    slug: "2026-02-auto-retail-ev",
    date: "2026-02",
    title: "自動車用品小売チェーン EV充電設備工事",
    client: "某大手自動車用品小売チェーン",
    sector: "民間",
    category: "電気設備（EV）",
    photoCount: 7,
    cover: 5,
  },
  {
    slug: "2026-01-auto-factory-heat-shield",
    date: "2026-01",
    title: "自動車メーカー工場 遮熱工事",
    client: "某大手自動車メーカー",
    sector: "民間",
    category: "建築（遮熱）",
    photoCount: 7,
    cover: 7,
  },
  {
    slug: "2025-12-niigata-hangar-smoke-detector",
    date: "2025-12",
    title: "新潟救難隊 格納庫 煙感知器更新",
    client: "航空自衛隊",
    sector: "官公庁",
    category: "消防設備",
    location: "新潟県",
    photoCount: 1,
  },
  {
    slug: "2025-12-yokosuka-pool",
    date: "2025-12",
    title: "横須賀 プール改修",
    client: "海上自衛隊",
    sector: "官公庁",
    category: "建築（改修）",
    location: "神奈川県横須賀市",
    photoCount: 1,
  },
  {
    slug: "2025-11-sweets-shop-aircon",
    date: "2025-11",
    title: "スイーツ店 パッケージエアコン更新工事",
    client: "スイーツ店",
    sector: "民間",
    category: "空調設備",
    photoCount: 3,
    cover: 2,
  },
  {
    slug: "2025-11-antique-shop-aircon",
    date: "2025-11",
    title: "古道具店 パッケージエアコン新設工事",
    client: "古道具店",
    sector: "民間",
    category: "空調設備",
    photoCount: 3,
  },
  {
    slug: "2025-09-office-aircon-drain-pump",
    date: "2025-09",
    title: "建築事務所 パッケージエアコンメンテナンス・排水ポンプ交換",
    client: "建築事務所",
    sector: "民間",
    category: "空調設備",
    photoCount: 4,
    cover: 4,
  },
];

export function workPhotos(work: Work): string[] {
  return Array.from({ length: work.photoCount }, (_, i) => `/works/${work.slug}-${i + 1}.jpg`);
}

export function workCover(work: Work): string {
  return `/works/${work.slug}-${work.cover ?? 1}.jpg`;
}

/** 2026-11 → 2026年11月 */
export function formatWorkDate(date: string): string {
  const [y, m] = date.split("-");
  return `${y}年${Number(m)}月`;
}
