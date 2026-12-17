
import { useState, useEffect } from "react";
import Cards from "../../Components/Cards";
import axios from "axios";

function CONTACT() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const query = `
        query {
          Media(search: "Hunter x Hunter", type: ANIME) {
            characters(sort: ROLE, perPage: 25) {
              edges {
                node {
                  id
                  name {
                    full
                  }
                  image {
                    large
                  }
                }
              }
            }
          }
        }
      `;

      const response = await axios.post(
        "https://graphql.anilist.co",
        { query }
      );

      const characters = response.data.data.Media.characters.edges.map(
        (item) => ({
          id: item.node.id,
          name: item.node.name.full,
          image: item.node.image.large
        })
      );

      setData(characters);
    } catch (error) {
      console.error("Hunter x Hunter API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
     <h1>HUNTER X HUNTER</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <Cards data={data} />
      )}
    </>
  );
}

export default CONTACT;
