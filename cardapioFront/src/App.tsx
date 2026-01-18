import { useState } from "react";
import "./App.css";
import Card from "./components/card/card";

import { useFoodData } from "./hooks/use-food-data";
import CreateModal from "./components/create-modal/create-modal";

function App() {
  const { data } = useFoodData();
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => {
    setOpenModal((prev) => !prev);
  };

  return (
    <div className="container">
      <h1>Cardapio</h1>
      <div className="card-grid">
        {data?.map((foodData) => (
          <Card
            key={foodData.id}
            id={foodData.id ?? 0}
            price={foodData.price}
            title={foodData.title}
            image={foodData.image}
          />
        ))}
        {openModal && <CreateModal closeModal={() => setOpenModal(false)} />}
        <button onClick={handleOpenModal}>Cadastra novo alimento</button>
      </div>
    </div>
  );
}

export default App;
