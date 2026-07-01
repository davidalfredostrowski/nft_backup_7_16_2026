import React, {useState, useEffect } from "react";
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



  useEffect(() => {
     // Connect to Ethereum
    const initialize = async () => {
       const web3Provider = new ethers.JsonRpcProvider("http://ec2-18-237-123-200.us-west-2.compute.amazonaws.com:8545");
       //const web3Provider = new BrowserProvider(window.ethereum);
       setProvider(web3Provider);
       const signer = await web3Provider.getSigner(0);

       const nftInstance = new ethers.Contract(NFTAddress, NFT, signer);
       const marketplaceContract = new ethers.Contract(MarketplaceAddress, Marketplace, signer);
       setSigner(signer);
       setNFT(nftInstance);
       setMarketplace(marketplaceContract);
      }
    initialize();
  },  [NFT, NFTAddress, Marketplace, MarketplaceAddress]);

//	state = {
//    provider: null,
//    signer: null,
//    account: "",
//    balance: "0",
//    network: "",
//    contract: null,
//    Marketplacecontract: null,
//    loading: true,
//  };



    return (
      <BrowserRouter>
        <NavBar  />

        <div>
          <p>Account: </p>
          <p>Balance:  ETH</p>
          <p>Network: </p>
        </div>

        {this.state.loading ? (
          <h2>Loading blockchain data...</h2>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  marketplace={this.state.marketplace}
                  nft={this.state.nft}
                  account={this.state.account}
                />
              }
            />

            <Route
              path="/create"
              element={
                <Create
                  marketplace={this.state.marketplace}
                  nft={this.state.nft}
                  account={this.state.account}
                  marketplaceAddress={marketplaceAddress}
                />
              }
            />

          </Routes>
        )}
      </BrowserRouter>
    );
  }

export default App;
