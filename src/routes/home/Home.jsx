import React from 'react';
import Banner from '../../components/banner/Banner';
import New from "../../components/new/New";
import Best from "../../components/best/Best";
import Interior from "../../components/interior/Interior";
import NewArrivals from '../../components/newArrivals/NewArrivals';

const Home = () => {

  return (
    <div className={`pb-[270px]`}>
      <Banner />
      <New />
      <Best />
      <Interior />
      <NewArrivals />
    </div>
  );
};

export default Home;