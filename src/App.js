import React, {useState, useEffect } from "react";
//import  { useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ethers } from "ethers";

//import NFT from "./abis/NFT.json";
//import Marketplace from "./abis/Marketplace.json";

import NFT from './contractsData/NFT.json'
import NFTAddress from './contractsData/NFT-address.json'
import Marketplace from './contractsData/Marketplace.json'
import MarketplaceAddress from './contractsData/Marketplace-address.json'



//import { nftAddress, marketplaceAddress } from "./config";

import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Create from "./pages/Create";
//import MyListedItems from "./pages/MyListedItems";
//import MyPurchases from "./pages/MyPurchases";

function  App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [details, setDetails] = useState({});
  const [nft, setNFT] = useState(null);
  const [marketplace, setMarketplace] = useState([]);
  const [form, setForm] = useState({ name: "", url: "", imageURL: "", description: "", beneficiary: "" });
    const [loading, setLoading] = useState(true);

	// i deleted the 'account' ... i may need to go back to this ...



  const loadBlockchainData = async () => {
     try {
       const web3Provider = new ethers.JsonRpcProvider("http://ec2-54-202-106-62.us-west-2.compute.amazonaws.com:8545");
       //const web3Provider = new BrowserProvider(window.ethereum);
       setProvider(web3Provider);
       const signer = await web3Provider.getSigner(0);

       const nftInstance = new ethers.Contract(NFTAddress, NFT, signer);
       const marketplaceContract = new ethers.Contract(MarketplaceAddress, Marketplace, signer);
       setSigner(signer);
       setNFT(nftInstance);
       setMarketplace(marketplaceContract);
      } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlockchainData();
  return () => {
    };
}, []);


    return (
      <BrowserRouter>
        <NavBar  />
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  marketplace={marketplace}
                  nft={nft}
                />
              }
            />

            <Route
              path="/create"
              element={
                <Create
                  marketplace={marketplace}
                  nft={nft}
                  marketplaceAddress={MarketplaceAddress}
                />
              }
            />

          </Routes>
        
      </BrowserRouter>
    );
  }

export default App;
