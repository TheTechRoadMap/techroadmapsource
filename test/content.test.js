import assert from 'node:assert/strict';
import test from 'node:test';
import {
  certificationProviders,
  certificationVideos,
  certifications,
} from '../src/data/certifications.js';
import {
  filterCertifications,
  filterNews,
  getYouTubeVideoId,
  isSafeHttpsUrl,
  isSafeYouTubeUrl,
} from '../src/utils/contentUtils.js';
import {
  calculatePathRecommendations,
  findPathQuestions,
} from '../src/data/findPathData.js';
import { languages } from '../src/data/languages.js';
import { roadmaps } from '../src/data/roadmaps.js';
import { roadmapsData } from '../src/data/roadmapsData.js';
import { SAMPLE_TECH_NEWS } from '../src/data/techNews.js';
import {
  categorizeTechStory,
  loadTechNews,
  mapHackerNewsStory,
  mapSouthAfricanNewsItem,
} from '../src/data/techNews.js';
import { technologyConnections } from '../src/data/technologyConnections.js';
import {
  getRoadmapLearningPlan,
  roadmapPhaseTracks,
  stepProjectsByRoadmap,
} from '../src/data/roadmapLearningPlans.js';

test('certification catalog contains a broad set of unique entries', () => {
  assert.ok(certifications.length >= 55);
  assert.equal(new Set(certifications.map((item) => item.id)).size, certifications.length);
});

test('certification catalog includes complete organisation folders', () => {
  const requiredProviders = [
    'WeThinkCode_',
    'Codecademy',
    'Coursera',
    'Cisco Networking Academy',
    'freeCodeCamp',
    'Oracle University',
    'ISC2',
  ];

  requiredProviders.forEach((provider) => {
    assert.ok(certifications.some((item) => item.provider === provider), provider);
    assert.ok(certificationProviders[provider]?.description, provider);
    assert.equal(isSafeHttpsUrl(certificationProviders[provider]?.logoUrl), true, provider);
    assert.equal(isSafeHttpsUrl(certificationProviders[provider]?.website), true, provider);
  });

  new Set(certifications.map((item) => item.provider)).forEach((provider) => {
    assert.ok(certificationProviders[provider], provider);
    assert.equal(isSafeHttpsUrl(certificationProviders[provider]?.logoUrl), true, provider);
  });
});

test('certification entries include searchable metadata', () => {
  certifications.forEach((certification) => {
    assert.ok(certification.name?.trim(), certification.id);
    assert.ok(certification.provider?.trim(), certification.id);
    assert.ok(certification.category?.trim(), certification.id);
    assert.ok(certification.difficulty?.trim(), certification.id);
    assert.ok(certification.costType?.trim(), certification.id);
    assert.ok(Array.isArray(certification.skills) && certification.skills.length > 0, certification.id);
  });
});

test('certification search and filters return expected entries', () => {
  assert.ok(filterCertifications(certifications, { search: 'cybersecurity' }).length >= 2);
  assert.ok(
    filterCertifications(certifications, {
      provider: 'Microsoft',
      category: 'security',
      difficulty: 'Beginner',
      costType: 'Paid',
    }).some((item) => item.id === 'microsoft-security-compliance-identity-fundamentals'),
  );
  assert.equal(filterCertifications(certifications, { search: 'does-not-exist' }).length, 0);
});

test('all certification links are secure external URLs', () => {
  certifications.forEach((certification) => {
    assert.equal(isSafeHttpsUrl(certification.officialUrl), true, certification.officialUrl);
  });
});

test('valid videos connect to certifications and invalid videos are rejected', () => {
  const certificationIds = new Set(certifications.map((item) => item.id));
  const validVideos = certificationVideos.filter((video) => isSafeYouTubeUrl(video.youtubeUrl));

  assert.ok(validVideos.length >= 10);
  validVideos.forEach((video) => {
    assert.ok(certificationIds.has(video.certificationId));
    assert.ok(getYouTubeVideoId(video.youtubeUrl));
  });
  assert.equal(isSafeYouTubeUrl(''), false);
  assert.equal(isSafeYouTubeUrl('javascript:alert(1)'), false);
});

test('news search, category filtering, sorting, and URLs are valid', () => {
  SAMPLE_TECH_NEWS.forEach((article) => assert.equal(isSafeHttpsUrl(article.articleUrl), true));
  assert.ok(SAMPLE_TECH_NEWS.some((article) => article.region === 'South Africa' && article.category === 'Cybersecurity'));
  const aiNews = filterNews(SAMPLE_TECH_NEWS, {
    category: 'Artificial Intelligence',
    sort: 'newest',
  });
  assert.ok(aiNews.length >= 1);
  assert.equal(filterNews(SAMPLE_TECH_NEWS, { search: 'prompt tuning' })[0].id, 'vscode-prompt-tuning');
  const oldestFirst = filterNews(SAMPLE_TECH_NEWS, { sort: 'oldest' });
  assert.ok(new Date(oldestFirst[0].publishedAt) <= new Date(oldestFirst.at(-1).publishedAt));
});

test('live Hacker News stories are safely normalized and categorized', () => {
  const article = mapHackerNewsStory({
    id: 123,
    type: 'story',
    by: 'tester',
    time: 1785100000,
    title: 'A new &amp; secure Kubernetes platform',
    url: 'https://example.com/cloud-platform',
    score: 42,
    descendants: 7,
  });

  assert.equal(article.title, 'A new & secure Kubernetes platform');
  assert.equal(article.category, 'Cloud Computing');
  assert.equal(article.source, 'example.com');
  assert.equal(isSafeHttpsUrl(article.articleUrl), true);
  assert.equal(mapHackerNewsStory({ id: 1, type: 'story', title: 'Unsafe', url: 'javascript:alert(1)', time: 1 }), null);
  assert.equal(categorizeTechStory('Critical ransomware vulnerability'), 'Cybersecurity');
});

test('South African RSS items are safely normalized and cybersecurity is categorized', () => {
  const feedItem = {
    title: 'Malware attack disrupts South African port operations',
    description: 'An incident affects port systems.<img src="https://images.example.com/incident.jpg">',
    link: 'https://techcentral.co.za/port-malware-incident/',
    pubDate: '2026-12-07 08:00:00',
    thumbnail: '',
  };
  const article = mapSouthAfricanNewsItem(feedItem, 'TechCentral');

  assert.equal(article.category, 'Cybersecurity');
  assert.equal(article.region, 'South Africa');
  assert.equal(article.source, 'TechCentral');
  assert.equal(
    article.imageUrl,
    new URL('../src/assets/Images/news/cybersecurity.jpg', import.meta.url).href,
  );
  assert.equal(isSafeHttpsUrl(article.articleUrl), true);
  assert.equal(mapSouthAfricanNewsItem({ ...feedItem, link: 'javascript:alert(1)' }, 'TechCentral'), null);
});

test('live news loader uses the API and falls back safely when it is unavailable', async () => {
  const stories = new Map([
    [11, { id: 11, type: 'story', time: 1785100000, title: 'Modern JavaScript runtimes', url: 'https://example.com/js', score: 20 }],
    [12, { id: 12, type: 'story', time: 1785100001, title: 'New database engine', url: 'https://example.org/data', score: 15 }],
  ]);
  const fetchImpl = async (url) => ({
    ok: true,
    json: async () =>
      url.endsWith('/topstories.json')
        ? [11, 12]
        : stories.get(Number(url.match(/\/item\/(\d+)\.json$/)?.[1])),
  });
  const live = await loadTechNews({
    fetchImpl,
    forceRefresh: true,
    now: 1785101000000,
    storage: null,
    storyLimit: 2,
  });
  assert.equal(live.mode, 'live');
  assert.equal(live.items.length, 2);

  const fallback = await loadTechNews({
    fetchImpl: async () => {
      throw new Error('offline');
    },
    forceRefresh: true,
    storage: null,
  });
  assert.equal(fallback.mode, 'fallback');
  assert.equal(fallback.items, SAMPLE_TECH_NEWS);
});

test('live news loader combines South African coverage with Hacker News', async () => {
  const stories = new Map([
    [21, { id: 21, type: 'story', time: 1785100000, title: 'A new JavaScript runtime', url: 'https://example.com/js', score: 20 }],
    [22, { id: 22, type: 'story', time: 1785100001, title: 'Cloud security breach response', url: 'https://example.org/security', score: 15 }],
  ]);
  const fetchImpl = async (url) => {
    if (url.endsWith('/topstories.json')) {
      return { ok: true, json: async () => [21, 22] };
    }

    if (url.includes('/item/')) {
      return { ok: true, json: async () => stories.get(Number(url.match(/\/item\/(\d+)\.json$/)?.[1])) };
    }

    const feedUrl = new URL(url).searchParams.get('rss_url');
    return {
      ok: true,
      json: async () => ({
        status: 'ok',
        items: feedUrl.includes('techcentral.co.za')
          ? [{
              title: 'Malware disrupts South African port operations',
              description: 'An incident affects port systems.',
              link: 'https://techcentral.co.za/port-malware-incident/',
              pubDate: '2026-12-07 08:00:00',
            }]
          : [],
      }),
    };
  };
  const result = await loadTechNews({
    fetchImpl,
    forceRefresh: true,
    now: 1785101000000,
    storage: null,
    storyLimit: 3,
  });

  assert.equal(result.mode, 'live');
  assert.equal(result.items.length, 3);
  assert.equal(result.items[0].region, 'South Africa');
  assert.equal(result.items[0].category, 'Cybersecurity');
  assert.equal(result.items[1].category, 'Cybersecurity');
  assert.equal(result.items[2].id, 'hn-21');
});

test('quiz returns three ranked roadmap recommendations', () => {
  const answers = Object.fromEntries(
    findPathQuestions.map((question) => [question.id, question.options[0].id]),
  );
  const results = calculatePathRecommendations(answers, roadmaps);
  assert.equal(results.length, 3);
  assert.ok(results[0].matchScore >= results[1].matchScore);
});

test('technology connections point to real roadmap and technology records', () => {
  const roadmapIds = new Set(roadmaps.map((item) => item.id));
  const technologyIds = new Set(languages.map((item) => item.id));

  Object.entries(technologyConnections).forEach(([roadmapId, connections]) => {
    assert.ok(roadmapIds.has(roadmapId), roadmapId);
    connections.forEach((connection) => assert.ok(technologyIds.has(connection.id), connection.id));
  });
});

test('roadmap resources use direct book searches and available YouTube destinations', () => {
  const unavailableYouTubeIds = new Set(['m4-HM_HHiV4', 'TAGzxRMloyU', 'zJg13bQ5bvo']);

  roadmapsData.forEach((roadmap) => {
    roadmap.steps.forEach((step) => {
      step.resources.forEach((resource) => {
        assert.equal(isSafeHttpsUrl(resource.url), true, `${roadmap.id}: ${resource.title}`);
        assert.doesNotMatch(resource.url, /amazon\.com/i);

        if (resource.type === 'video') {
          const videoId = getYouTubeVideoId(resource.url);
          if (videoId) assert.equal(unavailableYouTubeIds.has(videoId), false, resource.url);
        }

        if (resource.type === 'book') {
          assert.match(resource.url, /^https:\/\/books\.google\.com\/books\?q=/);
        }
      });
    });
  });
});

test('every roadmap has four phases, checkpoint projects, and portfolio-ready work', () => {
  const phaseTitleSets = new Set();

  roadmaps.forEach((roadmap) => {
    const plan = getRoadmapLearningPlan(roadmap);

    assert.equal(plan.phases.length, 4, roadmap.id);
    assert.equal(plan.planTitle, `${roadmap.title} learning roadmap`);
    assert.match(plan.estimatedDuration, /^\d+–\d+ weeks$/);
    assert.equal(roadmapPhaseTracks[roadmap.id].length, 4, roadmap.id);
    assert.equal(stepProjectsByRoadmap[roadmap.id].length, 4, roadmap.id);
    phaseTitleSets.add(plan.phases.map((phase) => phase.title).join('|'));
    plan.phases.forEach((phase) => {
      assert.equal(phase.milestones.length, 3, `${roadmap.id} phase ${phase.number}`);
      assert.ok(phase.project[0]);
      assert.ok(phase.project[1]);
    });
    assert.ok(plan.portfolioProjects.length >= 3, roadmap.id);
    plan.portfolioProjects.forEach((project) => {
      assert.ok(project.title);
      assert.ok(project.description);
      assert.equal(project.deliverables.length, 3);
    });
  });

  assert.equal(phaseTitleSets.size, roadmaps.length);
});
