import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyLikedIds,
  buildCategorySeoTitle,
  filterGroups,
  filterPhotos,
  toggleLikeOnList,
  validateNoteInput,
} from './galleryLogic';
import type { GalleryPhoto, WhatsAppGroup } from '../config/siteConfig';

const samplePhotos: GalleryPhoto[] = [
  {
    id: 'p1',
    imageUrl: 'https://example.com/a.jpg',
    title: 'Rose evening',
    caption: 'Soft light',
    category: 'Hobbies',
    dateLabel: 'Dec 1',
    likes: 10,
    likedByMe: false,
  },
  {
    id: 'p2',
    imageUrl: 'https://example.com/b.jpg',
    title: 'Pink style',
    caption: 'Classic charm',
    category: 'Romance',
    dateLabel: 'Dec 2',
    likes: 0,
    likedByMe: true,
  },
];

const sampleGroups: WhatsAppGroup[] = [
  {
    id: 'g1',
    name: 'Komal Auntie ka Group',
    category: 'Featured',
    url: 'https://example.com/g1',
    imageUrl: 'https://example.com/i1.jpg',
    description: 'Flagship poetry and chai community',
    regionLabel: 'Europe & Global · 18+',
    membersLabel: 'Active invite',
  },
  {
    id: 'g2',
    name: 'College Girls Group',
    category: 'College',
    url: 'https://example.com/g2',
    imageUrl: 'https://example.com/i2.jpg',
    description: 'Campus lifestyle chats',
    regionLabel: 'UK & EU · 18+',
    membersLabel: 'Active invite',
  },
];

test('filterPhotos returns all or matching category items', () => {
  assert.equal(filterPhotos(samplePhotos, 'All').length, 2);
  assert.deepEqual(
    filterPhotos(samplePhotos, 'Romance').map((p) => p.id),
    ['p2'],
  );
});

test('filterGroups filters by category and search query', () => {
  assert.equal(filterGroups(sampleGroups, 'All', '').length, 2);
  assert.deepEqual(
    filterGroups(sampleGroups, 'College', '').map((g) => g.id),
    ['g2'],
  );
  assert.deepEqual(
    filterGroups(sampleGroups, 'All', 'poetry').map((g) => g.id),
    ['g1'],
  );
  assert.equal(filterGroups(sampleGroups, 'Finance', '').length, 0);
});

test('toggleLikeOnList and applyLikedIds handle likes safely', () => {
  const liked = toggleLikeOnList(samplePhotos, 'p1');
  assert.equal(liked[0].likedByMe, true);
  assert.equal(liked[0].likes, 11);

  const unlikedZero = toggleLikeOnList(samplePhotos, 'p2');
  assert.equal(unlikedZero[1].likedByMe, false);
  assert.equal(unlikedZero[1].likes, 0);

  const hydrated = applyLikedIds(samplePhotos, ['p1']);
  assert.equal(hydrated[0].likedByMe, true);
  assert.equal(hydrated[0].likes, 11);
});

test('validateNoteInput checks name and message bounds', () => {
  assert.equal(validateNoteInput({ name: 'A', message: 'Lovely page!' }).valid, false);
  assert.equal(validateNoteInput({ name: 'Sara', message: 'Hi' }).valid, false);
  assert.equal(validateNoteInput({ name: 'Sara', message: 'So sweet and warm!' }).valid, true);
});

test('buildCategorySeoTitle updates page title per category', () => {
  assert.ok(buildCategorySeoTitle('All').includes('Komal Auntie WhatsApp Groups'));
  assert.equal(
    buildCategorySeoTitle('Finance'),
    'Finance – Komal Auntie WhatsApp Groups (18+)',
  );
});
