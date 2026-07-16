import { useState, useEffect } from 'react'
import { ethers } from "ethers"
import { Row, Col, Card, Button } from 'react-bootstrap'


//function timeout(delay: number) {
//    return new Promise( res => setTimeout(res, delay) );
//}
const Home = ({ marketplace, nft }) => {
  const [loading, setLoading] = useState(true)
  const [items, setItems] = useState([])


  const loadMarketplaceItems = async () => {
    // Load all unsold items
  console.log("within the Home module")

  // cannot ref   marketplace.getItemCount() !????
  const itemCount = await marketplace.getItemCount()
  console.log("junk &&& itemCount = ", itemCount)

  let items = []
    for (let i = 1; i <= itemCount; i++) {
      const item = await marketplace.items(i)
      console.log("marketplace item = ",item)

    if (!item.sold) {
        // get uri url from nft contract
        const uri = await nft.tokenURI(item.tokenId)
        // use uri to fetch the nft metadata stored on ipfs
       console.log("uri->", uri);
       const response  = await fetch(uri);
        console.log('response', response);
        // get total price of item (item price + fee)
        const totalPrice = await marketplace.getTotalPrice(item.itemId)     
        console.log("totalPrice = >", totalPrice)
        console.log("totalPrice ->", totalPrice.toString())

        // Add item to items array
        items.push({
          totalPrice,
          itemId: item.itemId,
          seller: item.seller,
          url: uri,

	})
    }
    }
    setLoading(false)
    setItems(items)
  }


  useEffect(() => {
    console.log("useEffect: load in the loadMarketplace")
    loadMarketplaceItems()

  }, [])
  if (loading) return (
    <main style={{ padding: "1rem 0" }}>
      <h2>Loading...</h2>
    </main>
  )
  return (
    <div className="flex justify-center">
      {items.length > 0 ?
        <div className="px-5 container">
          <Row xs={1} md={2} lg={4} className="g-4 py-5">
            {items.map((item, idx) => (
            <Col key={idx} className="overflow-hidden">
                <Card>
                  <Card.Text>
		    {item.itemId}
	          </Card.Text>
                  <Card.Text>
                    {item.url}
                  </Card.Text>
                  <Card.Text>
                    {item.seller}
                  </Card.Text>
	          <Card.Text>
                    {item.totalPrice}
                  </Card.Text>
		    </Card>
              </Col>
            ))}
          </Row>
        </div>
        : (
          <main style={{ padding: "1rem 0" }}>
            <h2>No listed assets</h2>
          </main>
        )}
   </div>
  );
}
export default Home


