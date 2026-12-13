import { getCollection } from 'astro:content';
import { dateKey, todayKey } from './site';

export async function getEvents() {
  const all = (await getCollection('events')).sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  const today = todayKey();
  return {
    upcoming: all.filter((e) => dateKey(e.data.date) >= today),
    past: all.filter((e) => dateKey(e.data.date) < today).reverse(),
  };
}

export async function getNews() {
  return (await getCollection('news')).sort(
    (a, b) => Number(b.data.pinned) - Number(a.data.pinned) || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
