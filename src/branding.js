// What the office can change without touching the screens. In the real app this comes from the admin panel.
import study from './assets/splash-study.svg';
import space from './assets/splash-space.svg';
import lab from './assets/splash-lab.svg';
import bannerLive from './assets/banner-live.svg';
import bannerExam from './assets/banner-exam.svg';
import bannerCourse from './assets/banner-course.svg';

export const APP_NAME = 'MS Learning App';
export const SPLASH_SECONDS = 2.5; // for each image
export const SPLASH_MESSAGE = 'Kerala SSLC, Plus Two, NEET and JEE';
export const SPLASH_IMAGES = [
  { id: 'study', name: 'Study', src: study },
  { id: 'space', name: 'Space', src: space },
  { id: 'lab', name: 'Lab', src: lab },
];
// opens: the screen a tap goes to. freeOnly: hidden once the student is premium.
export const BANNERS = [
  { id: 'live', src: bannerLive, title: 'Free live class this Sunday', text: '10:00 AM, open to everyone', opens: 'live' },
  { id: 'exam', src: bannerExam, title: 'Physics mock exam', text: 'Tomorrow, 10:00 AM', opens: 'plan' },
  { id: 'course', src: bannerCourse, title: 'Open the full course', text: 'All chapters and live classes', opens: 'access', freeOnly: true },
];

/** Sample HLS stream (public test video). Replace with the real .m3u8 address of each lesson. */
export const SAMPLE_HLS = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
