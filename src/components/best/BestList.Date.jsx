const BestListItems = [
  {
    id: 1,
    src: `/images/best01.svg`,
    title: "보로실리케이트 글라스 프렌치프레스",
    price: "359,000",
    sale: "10",
    newPrice: "45,000",
    num: "5153/121",
  },
  {
    id: 2,
    src: `/images/best02.svg`,
    best: "BEST",
    title: "블록 프린트 러그 블록 프린트 러그 블록 프린트 러그",
    price: "359,000",
    sale: "50",
    newPrice: "359,000",
    num: "9999/9999",
  },
  {
    id: 3,
    src: `/images/best03.svg`,
    new: "NEW",
    title: "애쉬우드 체어 타월 랙",
    price: "238,500",
    num: "1111/1111",
  },
  {
    id: 4,
    src: `/images/best04.svg`,
    new: "NEW",
    best: "BEST",
    title: "업홀스터리 부클레 암체어",
    price: "45,000",
    sale: "50",
    newPrice: "22,500",
    num: "7894/4565",
  },
  {
    id: 5,
    src: `/images/best05.svg`,
    best: "BEST",
    title: "실리콘 & 우드 조리도구 세트",
    price: "359,000",
    num: "1234/222",
  },
  {
    id: 6,
    src: `/images/best06.svg`,
    new: "NEW",
    title: "우드 디테일 메탈 메쉬 트레이",
    price: "238,500",
    num: "3333/222",
  },
  {
    id: 7,
    src: `/images/best02.svg`,
    best: "BEST",
    title: "블록 프린트 러그 블록 프린트 러그 블록 프린트 러그",
    price: "359,000",
    sale: "50",
    newPrice: "359,000",
    num: "9999/9999",
  },
];

export default BestListItems;

BestListItems.forEach((item) => {
  const startIndex = item.src.lastIndexOf("/");
  // src 문자열의 마지막 /
  const lastIndex = item.src.lastIndexOf(".");
  // src 문자열의 마지막 .
  item.href = item.src.slice(startIndex + 1, lastIndex);
});
