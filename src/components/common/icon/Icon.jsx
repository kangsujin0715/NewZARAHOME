import React from 'react';

const icon = {
  search: {
    name: 'search',
    src: '/images/icons/w-search.svg',
    alt: '검색하기',
    size: 24,
  },
  redHeart: {
    name: 'redHeart',
    src: '/images/icons/r-heart.svg',
    alt: '관심목록',
    size: 48,
  },
  redHeartFill: {
    name: 'redHeart',
    src: '/images/icons/r-heart-fill.svg',
    alt: '관심목록',
    size: 48,
  },
  whitePlus: {
    name: 'whitePlus',
    src: '/images/icons/w-plus.svg',
    alt: '더보기',
    size: 48,
  },
  close: {
    name: 'close',
    src: '/images/icons/b-close.svg',
    alt: '닫기',
    size: 24,
  },
  share: {
    name: 'share',
    src: '/images/icons/b-share.svg',
    alt: '공유',
    size: 48,
  },
  favorite: {
    name: 'favorite',
    src: '/images/icons/b-heart.svg',
    alt: '찜',
    size: 48,
  },
  basket: {
    name: 'basket',
    src: '/images/icons/b-basket.svg',
    alt: '장바구니',
    size: 48,
  },
  download: {
    name: 'download',
    src: '/images/icons/b-download.svg',
    alt: '다운로드',
    size: 48,
  },
  plus: {
    name: 'download',
    src: '/images/icons/b-plus.svg',
    alt: '추가',
    size: 16,
  },
  minus: {
    name: 'download',
    src: '/images/icons/g-minus.svg',
    alt: '삭제',
    size: 16,
  },
};

const Icons = ({ name, width, height, ...props }) => {
  const icons = icon[name];

  if (!icons) {
    return null; // 아이콘이 없으면 아무 것도 렌더링하지 않음
  }

  const { src, alt, size } = icons;
  const iconsWidth = width ?? size;
  const iconsHeight = height ?? size;

  return (
    <div className="inline-block">
      <img
        src={src}
        alt={alt}
        width={iconsWidth}
        height={iconsHeight}
        {...props}
      />
    </div>
  );
};

export default Icons;
