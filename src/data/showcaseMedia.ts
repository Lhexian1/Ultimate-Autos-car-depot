import heroSuvImg from '../assets/images/hero_suv_flagship_1797191271560.jpg';
import heroHybridImg from '../assets/images/hero_ev_hybrid_1797191272840.jpg';
import careBayImg from '../assets/images/care_warranty_bay_1797191271254.jpg';
import showroomExteriorImg from '../assets/images/showroom_lagos_exterior_1797191271124.jpg';
import bmwX5ProfileImg from '../assets/images/bmw_x5_profile_1797192463651.jpg';
import mercedesGleHeroImg from '../assets/images/mercedes_gle_hero_1797192465271.jpg';
import landCruiserProfileImg from '../assets/images/land_cruiser_profile_1797192464629.jpg';
import acuraMdxProfileImg from '../assets/images/acura_mdx_profile_1797192465008.jpg';
import bmwMercedesHeroImg from '../assets/images/bmw_mercedes_hero_1797192464325.jpg';
import mercedesC300ProfileImg from '../assets/images/mercedes_c300_profile_1797192464205.jpg';

const SHOWCASE_IMAGE_MAP: Record<string, string> = {
  mercedesGleHero: mercedesGleHeroImg,
  bmwMercedesHero: bmwMercedesHeroImg,
  bmwX5Profile: bmwX5ProfileImg,
  landCruiserProfile: landCruiserProfileImg,
  acuraMdxProfile: acuraMdxProfileImg,
  mercedesC300Profile: mercedesC300ProfileImg,
  heroSuv: heroSuvImg,
  heroHybrid: heroHybridImg,
  careBay: careBayImg,
  showroomExterior: showroomExteriorImg,
  darkSedan: '/assets/aistudio/image_1cde8045.png',
  sedanWhite: '/assets/aistudio/image_bce939bc.png',
  bluePerf: '/assets/aistudio/image_7981cc26.png',
  lexusRx: '/assets/aistudio/image_c692fe22.png',
  camrySilver: '/assets/aistudio/image_c00c1160.png',
  lexusIsWhite: '/assets/aistudio/image_12566a08.png',
  avalonChampagne: '/assets/aistudio/image_a83e8c02.png',
  lexusConvertible: '/assets/aistudio/image_06cab5ce.png',
  lexusOlive: '/assets/aistudio/image_e5cc6da8.png',
};

export function resolveShowcaseImage(imageKey: string): string {
  return SHOWCASE_IMAGE_MAP[imageKey] ?? '/assets/aistudio/image_c692fe22.png';
}
