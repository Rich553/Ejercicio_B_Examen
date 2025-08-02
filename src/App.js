import { useEffect, useState } from "react";

function App() {
  const [producto, setProducto] = useState(null);
  const [favorito, setFavorito] = useState(false);

  useEffect(() => {
    const favoritoGuardado = localStorage.getItem("productoFavorito");
    if (favoritoGuardado) {
      setFavorito(true);
    }
  }, []);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=1")
      .then(res => res.json())
      .then(data => {
        setProducto(data[0]);
      })
      .catch(err => console.error("Error al cargar producto", err));
  }, []);

  const toggleFavorito = () => {
    if (favorito) {
      localStorage.removeItem("productoFavorito");
      setFavorito(false);
    } else {
      localStorage.setItem("productoFavorito", JSON.stringify(producto));
      setFavorito(true);
    }
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Producto Favorito</h1>

      {producto ? (
        <div className="card shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
          <div className="card-body text-center">
            <h5 className="card-title">{producto.title}</h5>
            <p className="card-text">
              <strong>Precio:</strong> ${producto.price}
            </p>
            <button
              className={`btn ${favorito ? "btn-danger" : "btn-primary"}`}
              onClick={toggleFavorito}
            >
              {favorito ? "Quitar de favoritos" : "Marcar como favorito"}
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center">Cargando producto...</p>
      )}
    </div>
  );
}

export default App;
