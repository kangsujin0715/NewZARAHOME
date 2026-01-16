const NewArrivalsListItems = [
  {
    id: 1,
    src: `/images/newArrivals01.jpg`,
    title: "보로실리케이트 글라스 프렌치프레스",
  },
  {
    id: 2,
    src: `/images/newArrivals02.jpg`,
    title: "블록 프린트 러그 블록 프린트 러그 블록 프린트 러그",
  },
  {
    id: 3,
    src: `/images/newArrivals03.jpg`,
    title: "애쉬우드 체어 타월 랙",
  },
];

export default NewArrivalsListItems;

NewArrivalsListItems.forEach((item) => {
  const startIndex = item.src.lastIndexOf("/");
  // src 문자열의 마지막 /
  const lastIndex = item.src.lastIndexOf(".");
  // src 문자열의 마지막 .
  item.href = item.src.slice(startIndex + 1, lastIndex);
});
