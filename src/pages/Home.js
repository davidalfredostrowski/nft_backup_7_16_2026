function Home({ marketplace, nft, account }) {
  return (
    <div>
      <h1>NFT Marketplace</h1>

      <p>Account: {account}</p>
      <p>NFT contract loaded: {nft ? "Yes" : "No"}</p>
      <p>Marketplace loaded: {marketplace ? "Yes" : "No"}</p>
    </div>
  );
}

export default Home;
