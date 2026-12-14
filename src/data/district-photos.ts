/**
 * City/district photography.
 *
 * Same rule as campus photography: published only where the licence was read
 * on the hosting page and a copy archived locally. Every entry below is a
 * Wikimedia Commons file whose licence box was checked directly; `credit` is
 * rendered over the image wherever the licence requires attribution.
 */
export interface DistrictPhoto {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
  licence: string;
}

export const DISTRICT_PHOTOS: Record<string, DistrictPhoto> = {
  dehradun: {
    src: "/images/districts/dehradun.jpg",
    alt: "Dehradun city skyline with the Mussoorie ridge behind",
    credit: "ArmouredCyborg / CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Dehradun_Cantt_Skyline_01.jpg",
    licence: "CC BY-SA 4.0",
  },
  haridwar: {
    src: "/images/districts/haridwar.jpg",
    alt: "Panoramic view of Haridwar city and the Ganga from Mansa Devi temple",
    credit: "Rahultalreja11 / CC BY 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Panoramic_View_of_Haridwar_City_from_Mansa_Devi_Temple.jpg",
    licence: "CC BY 4.0",
  },
  nainital: {
    src: "/images/districts/nainital.jpg",
    alt: "Panorama of Nainital town and Naini lake",
    credit: "Harshit SR / CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:A_Panorama_of_Nainital.jpg",
    licence: "CC BY-SA 4.0",
  },
  "udham-singh-nagar": {
    src: "/images/districts/udham-singh-nagar.jpg",
    alt: "Baigul dam lake in Udham Singh Nagar district",
    credit: "ArmouredCyborg / CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baigul_Dam_Lake_01.jpg",
    licence: "CC BY-SA 4.0",
  },
};

export const districtPhoto = (slug: string): DistrictPhoto | undefined => DISTRICT_PHOTOS[slug];
