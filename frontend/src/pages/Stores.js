import { useEffect, useState } from "react";
import axios from "axios";

function Stores() {

  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/stores")
      .then((res) => {
        setStores(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const submitRating = async (storeId) => {

    const rating = prompt("Enter Rating (1-5)");

    if (!rating || rating < 1 || rating > 5) {
      alert("Please enter rating between 1 and 5");
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/api/rate",
        {
          user_id: 1,
          store_id: storeId,
          rating: rating
        }
      );

      alert("⭐ Rating Submitted Successfully");

      window.location.reload();

    } catch (error) {

      alert("Error Submitting Rating");

    }
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h1 className="text-center text-primary mb-4">
          🏪 Store Rating System
        </h1>

        <input
          type="text"
          className="form-control mb-4"
          placeholder="🔍 Search Store by Name or Address"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="table table-striped table-hover table-bordered">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Average Rating</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {stores
              .filter((store) =>
                store.name
                  .toLowerCase()
                  .includes(search.toLowerCase()) ||
                store.address
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((store) => (

                <tr key={store.id}>

                  <td>{store.name}</td>

                  <td>{store.email}</td>

                  <td>{store.address}</td>

                  <td>
                    {store.average_rating
                      ? Number(store.average_rating).toFixed(1)
                      : "No Rating"}
                  </td>

                  <td>
                    <button
                      className="btn btn-success"
                      onClick={() => submitRating(store.id)}
                    >
                      ⭐ Rate Store
                    </button>
                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default Stores;