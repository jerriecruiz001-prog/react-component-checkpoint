import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
// import 'bootstrap/dist/css/bootstrap.min.css';
import Name from "./component/Name.jsx";
import Price from "./component/Price.jsx";
import Description from "./component/Description.jsx";
import Image from "./component/Image.jsx";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';

function ProductCard() {
  return (
    <Card style={{ width: '18rem', margin: '30px auto', boxShadow: "0 4px 12px rgba(0,0,0,0.1)", borderRadius: "10px", overflow: "hidden" }}>
      <Image />
      <Card.Body>
        <Card.Title><Name /></Card.Title>
        <Card.Text>
          <Description />
        </Card.Text>
        <Card.Text>
          <strong><Price /></strong>
        </Card.Text>
        <Button variant="primary" style={{ width: "100%" }}>
          Buy Now
        </Button>
      </Card.Body>
      <Card.Footer style={{ textAlign: "center" }}>
        <small className="text-muted">Exclusive Product</small>
      </Card.Footer>
    </Card>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const firstName = "John";
  return (
    <>
      <ProductCard />

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Hello {firstName ? firstName : "there"}
      </h2>

      {firstName && (
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <img
            src={heroImg}
            alt="profile"
            style={{
              width: "120px",
              borderRadius: "50%",
              border: "3px solid #0d6efd",
              padding: "3px"
            }}
          />
        </div>
      )}
    </>
  );
}

export default App;
