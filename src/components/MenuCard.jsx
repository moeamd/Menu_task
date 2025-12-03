import React from "react";
import { Card } from "react-bootstrap";

export const MenuCard = ({ menu }) => (
  <Card>
    <Card.Img variant="top" src={menu.image} />
    <Card.Body>
      <Card.Title>{menu.name}</Card.Title>
      <Card.Text>{menu.description}</Card.Text>
      <Card.Text>
        <strong>النوع:</strong> {menu.type} <br />
        <strong>السعر:</strong> {menu.price} جنيه
      </Card.Text>
    </Card.Body>
  </Card>
);
