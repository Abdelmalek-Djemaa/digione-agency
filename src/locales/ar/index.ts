import type { Locale } from '../types';
import ui from './ui';
import legal from './legal';
import administrative from './services/administrative';
import visa from './services/visa';
import students from './services/students';
import career from './services/career';
import design from './services/design';
import digital from './services/digital';

const locale: Locale = {
  ui,
  legal,
  categories: { administrative, visa, students, career, design, digital },
};

export default locale;
