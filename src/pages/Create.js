import { useState } from "react";
import { ethers } from "ethers";



function Create({ marketplace, nft, marketplaceAddress }) {

//function Create({ marketplace, nft, account, marketplaceAddress }) {

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("");

  const chooseFile = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const createNFT = async (e) => {
    e.preventDefault();

    try {
      if (!marketplace || !nft) {
        setStatus("Contracts not loaded.");
        return;
      }

      if (!file || !name || !description || !price) {
        setStatus("Please complete all fields.");
        return;
      }

      setStatus("Uploading image to Pinata...");

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("name", file.name);

      const url = "http://ec2-34-215-15-117.us-west-2.compute.amazonaws.com:3001/api/upload";

      const res = await fetch(url, { method: "POST", body: fd });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      const data = await res.json();
      //setResult(data);
      setStatus("Uploaded!");
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }







	    //      const imageUpload = await uploadFileToPinata(file);

//      const imageUrl = imageUpload.gatewayUrl || imageUpload.ipfsUri;

//      const metadata = {
//        name,
//        description,
//        image: imageUrl,
//      };

//      setStatus("Uploading metadata to Pinata...");
//      const metadataUpload = await uploadMetadataToPinata(metadata);

//      const tokenURI = metadataUpload.gatewayUrl || metadataUpload.ipfsUri;

      setStatus("Minting NFT...");
      //dummy
      const tokenURI  = "http://test"
      //
      const mintTx = await nft.mint(tokenURI);
      await mintTx.wait();

      const tokenId = await nft.tokenCount();

      setStatus("Approving marketplace...");
      const approveTx = await nft.approve(marketplaceAddress, tokenId);
      await approveTx.wait();

      const listingPrice = ethers.parseEther(price);

      setStatus("Listing NFT on marketplace...");
      const listTx = await marketplace.makeItem(
        await nft.getAddress(),
        tokenId,
        listingPrice
      );

      await listTx.wait();

      setStatus(`NFT created and listed. Token ID: ${tokenId.toString()}`);
    } catch (err) {
      console.error(err);
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <div>
      <h1>Create NFT</h1>


      <form onSubmit={createNFT}>
        <input
          placeholder="NFT name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />

        <textarea
          placeholder="NFT description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />

        <input
          placeholder="Price in ETH"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <br />

        <input type="file" accept="image/*" onChange={chooseFile} />

        <br />

        {preview && <img src={preview} alt="NFT preview" width="250" />}

        <br />

        <button type="submit">Create and List NFT</button>
      </form>

      <p>{status}</p>
    </div>
  );
}

export default Create;
